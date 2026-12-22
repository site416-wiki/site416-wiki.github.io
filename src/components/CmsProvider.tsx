import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useLocation } from 'react-router-dom';
import {
  OWNER_DISCORD_ID,
  createEmptyPageRecord,
  routeMatchesScope,
  type CmsPageRecord,
  type CmsPermission,
  type CmsRevision,
  type CmsUser,
} from '../types/cms';
import {
  fetchAllPages,
  fetchMyPermission,
  getCurrentUser,
  isSupabaseConfigured,
  rollbackPageToRevision,
  savePageWithRevision,
  signInLocalPreview,
  signInWithDiscord,
  signOutUser,
  supabase,
} from '../lib/cmsStore';

interface CmsContextValue {
  isSupabaseConfigured: boolean;
  loading: boolean;
  pagesReady: boolean;
  user: CmsUser | null;
  permission: CmsPermission | null;
  isOwner: boolean;
  isFmAdmin: boolean;
  canManageAccess: boolean;
  canEditRoute: (route: string) => boolean;
  localTestEditAsFm: boolean;
  setLocalTestEditAsFm: (v: boolean) => void;
  isFmEditSession: boolean;
  enterFmEditSession: (route?: string) => void;
  exitFmEditSession: () => void;
  editMode: boolean;
  setEditMode: (v: boolean) => void;
  pagesByRoute: Record<string, CmsPageRecord>;
  customPages: CmsPageRecord[];
  activeRoute: string;
  activePage: CmsPageRecord;
  draftPage: CmsPageRecord | null;
  isDirty: boolean;
  canUndo: boolean;
  canRedo: boolean;
  undo: () => void;
  redo: () => void;
  beginTransaction: () => void;
  endTransaction: () => void;
  updateDraft: (
    updater: (prev: CmsPageRecord) => CmsPageRecord,
    opts?: { recordHistory?: boolean }
  ) => void;
  discardDraft: () => void;
  publishDraft: (summary?: string, patch?: Partial<CmsPageRecord>) => Promise<CmsRevision>;
  rollbackToRevision: (rev: CmsRevision) => Promise<void>;
  refreshPages: () => Promise<void>;
  loginDiscord: () => Promise<void>;
  loginLocal: (discordId: string, username: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshAuth: () => Promise<void>;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms must be used within CmsProvider');
  }
  return ctx;
}

const CMS_PAGES_CACHE_KEY = 'site416_cms_pages_cache_v1';

function readCachedPages(): Record<string, CmsPageRecord> | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CMS_PAGES_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, CmsPageRecord>;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export function CmsProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const activeRoute = (location.pathname || '/').replace(/\/+$/, '') || '/';

  const [initialCache] = useState<Record<string, CmsPageRecord> | null>(() => readCachedPages());
  const [loading, setLoading] = useState(true);
  const [pagesReady, setPagesReady] = useState<boolean>(
    () => !isSupabaseConfigured || initialCache !== null
  );
  const [user, setUser] = useState<CmsUser | null>(null);
  const [permission, setPermission] = useState<CmsPermission | null>(null);
  const [pagesByRoute, setPagesByRoute] = useState<Record<string, CmsPageRecord>>(
    () => initialCache ?? {}
  );
  const [localTestEditAsFm, setLocalTestEditAsFm] = useState(false);
  const [isFmEditSession, setIsFmEditSession] = useState(false);
  const [editMode, setEditModeState] = useState(false);
  const [draftPage, setDraftPage] = useState<CmsPageRecord | null>(null);

  // Batched Undo/Redo History Stacks (1 entry per drag/resize gesture!)
  const [undoStack, setUndoStack] = useState<CmsPageRecord[]>([]);
  const [redoStack, setRedoStack] = useState<CmsPageRecord[]>([]);
  const txActiveRef = useRef(false);

  const refreshPages = useCallback(async () => {
    try {
      const list = await fetchAllPages();
      const map: Record<string, CmsPageRecord> = {};
      for (const p of list) {
        map[p.route] = p;
      }
      setPagesByRoute(map);
      try {
        window.localStorage.setItem(CMS_PAGES_CACHE_KEY, JSON.stringify(map));
      } catch {
        // ignore quota/private mode errors
      }
    } catch {
      // Silently ignore if backend not configured
    } finally {
      setPagesReady(true);
    }
  }, []);

  // Safety cap: on a cold visit with slow/offline network, never hold page reveal past 800ms
  useEffect(() => {
    if (pagesReady) return;
    const t = window.setTimeout(() => setPagesReady(true), 800);
    return () => window.clearTimeout(t);
  }, [pagesReady]);

  const refreshAuth = useCallback(async () => {
    try {
      const u = await getCurrentUser();
      if (!u) {
        setUser(null);
        setPermission(null);
        setEditModeState(false);
        return;
      }

      const isHardcodedOwner = u.discordId === OWNER_DISCORD_ID;
      const perm = isHardcodedOwner ? null : await fetchMyPermission(u.discordId);

      // STRICT SILENT KICK: If Discord ID is NOT Owner and NOT in cms_permissions, immediately sign them out!
      // They see zero FM UI, zero logout button, and get sent straight back to the plain wiki.
      if (!isHardcodedOwner && !perm) {
        await signOutUser();
        setUser(null);
        setPermission(null);
        setEditModeState(false);
        if (window.location.pathname.replace(/\/+$/, '') === '/admin') {
          window.location.replace('/');
        }
        return;
      }

      setUser(u);
      setPermission(perm);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshAuth();
    void refreshPages();

    if (supabase) {
      const { data: sub } = supabase.auth.onAuthStateChange(() => {
        void refreshAuth();
      });
      return () => sub.subscription.unsubscribe();
    }
  }, [refreshAuth, refreshPages]);

  // Reset unsaved draft & undo stacks when switching routes
  useEffect(() => {
    setDraftPage(null);
    setUndoStack([]);
    setRedoStack([]);
    txActiveRef.current = false;
  }, [activeRoute]);

  const isOwner = user?.discordId === OWNER_DISCORD_ID;
  const isFmAdmin = permission?.role === 'fm';
  const canManageAccess = isOwner || isFmAdmin;

  const isLocalhost =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  const canEditRoute = useCallback(
    (route: string) => {
      if (!user) return false;
      if (user.discordId === OWNER_DISCORD_ID) {
        return isLocalhost && localTestEditAsFm;
      }
      if (!permission) return false;
      if (permission.role === 'fm') return true;
      return routeMatchesScope(route, permission.allowed_routes);
    },
    [isLocalhost, localTestEditAsFm, permission, user]
  );

  useEffect(() => {
    if (editMode && !canEditRoute(activeRoute)) {
      setEditModeState(false);
    }
  }, [activeRoute, canEditRoute, editMode]);

  const enterFmEditSession = useCallback(() => {
    setIsFmEditSession(true);
  }, []);

  const exitFmEditSession = useCallback(() => {
    setIsFmEditSession(false);
    setEditModeState(false);
  }, []);

  const setEditMode = useCallback(
    (v: boolean) => {
      if (v && !canEditRoute(activeRoute)) return;
      setEditModeState(v);
      if (!v) {
        setDraftPage(null);
        setUndoStack([]);
        setRedoStack([]);
      }
    },
    [activeRoute, canEditRoute]
  );

  const savedActivePage = useMemo(
    () => pagesByRoute[activeRoute] ?? createEmptyPageRecord(activeRoute),
    [activeRoute, pagesByRoute]
  );

  const activePage = draftPage ?? savedActivePage;
  const isDirty = draftPage !== null;

  const beginTransaction = useCallback(() => {
    if (txActiveRef.current) return;
    txActiveRef.current = true;
    const snap = structuredClone(draftPage ?? savedActivePage);
    setUndoStack((prev) => [...prev.slice(-39), snap]);
    setRedoStack([]);
  }, [draftPage, savedActivePage]);

  const endTransaction = useCallback(() => {
    txActiveRef.current = false;
  }, []);

  const updateDraft = useCallback(
    (updater: (prev: CmsPageRecord) => CmsPageRecord, opts?: { recordHistory?: boolean }) => {
      const shouldRecord = opts?.recordHistory !== false && !txActiveRef.current;
      setDraftPage((prev) => {
        const base = prev ?? structuredClone(savedActivePage);
        if (shouldRecord) {
          setUndoStack((u) => [...u.slice(-39), structuredClone(base)]);
          setRedoStack([]);
        }
        return updater(base);
      });
    },
    [savedActivePage]
  );

  const undo = useCallback(() => {
    setUndoStack((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      const current = structuredClone(draftPage ?? savedActivePage);
      setRedoStack((r) => [...r.slice(-39), current]);
      setDraftPage(last);
      return prev.slice(0, -1);
    });
  }, [draftPage, savedActivePage]);

  const redo = useCallback(() => {
    setRedoStack((prev) => {
      if (prev.length === 0) return prev;
      const next = prev[prev.length - 1];
      const current = structuredClone(draftPage ?? savedActivePage);
      setUndoStack((u) => [...u.slice(-39), current]);
      setDraftPage(next);
      return prev.slice(0, -1);
    });
  }, [draftPage, savedActivePage]);

  // Global Ctrl+Z / Ctrl+Shift+Z shortcut while in Edit Mode
  useEffect(() => {
    if (!editMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      const mod = e.ctrlKey || e.metaKey;
      if (!mod) return;
      if (e.key.toLowerCase() === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
      } else if ((e.key.toLowerCase() === 'z' && e.shiftKey) || e.key.toLowerCase() === 'y') {
        e.preventDefault();
        redo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [editMode, redo, undo]);

  const discardDraft = useCallback(() => {
    setDraftPage(null);
    setUndoStack([]);
    setRedoStack([]);
  }, []);

  const publishDraft = useCallback(
    async (summary?: string, patch?: Partial<CmsPageRecord>) => {
      if (!user) throw new Error('Not signed in');
      const base = draftPage ?? savedActivePage;
      const target = patch ? { ...base, ...patch } : base;
      const { page, revision } = await savePageWithRevision(
        target,
        user,
        summary || 'Updated page content'
      );
      setPagesByRoute((prev) => {
        const next = { ...prev, [page.route]: page };
        try {
          window.localStorage.setItem(CMS_PAGES_CACHE_KEY, JSON.stringify(next));
        } catch {
          // ignore storage errors
        }
        return next;
      });
      setDraftPage(null);
      setUndoStack([]);
      setRedoStack([]);
      return revision;
    },
    [draftPage, savedActivePage, user]
  );

  // Clean Rollback: Restores rev.snapshot and prunes all newer revisions!
  const rollbackToRevision = useCallback(
    async (rev: CmsRevision) => {
      if (!user) throw new Error('Not signed in');
      const restored = await rollbackPageToRevision(rev, user);
      setPagesByRoute((prev) => {
        const next = { ...prev, [restored.route]: restored };
        try {
          window.localStorage.setItem(CMS_PAGES_CACHE_KEY, JSON.stringify(next));
        } catch {
          // ignore storage errors
        }
        return next;
      });
      setDraftPage(null);
      setUndoStack([]);
      setRedoStack([]);
    },
    [user]
  );

  const loginDiscord = useCallback(async () => {
    await signInWithDiscord();
  }, []);

  const loginLocal = useCallback(
    async (discordId: string, username: string) => {
      signInLocalPreview(discordId, username);
      await refreshAuth();
    },
    [refreshAuth]
  );

  const logout = useCallback(async () => {
    await signOutUser();
    setUser(null);
    setPermission(null);
    setEditModeState(false);
    setDraftPage(null);
    setUndoStack([]);
    setRedoStack([]);
  }, []);

  const customPages = useMemo(
    () => Object.values(pagesByRoute).filter((p) => p.is_custom_page),
    [pagesByRoute]
  );

  const value = useMemo<CmsContextValue>(
    () => ({
      isSupabaseConfigured,
      loading,
      pagesReady,
      user,
      permission,
      isOwner,
      isFmAdmin,
      canManageAccess,
      canEditRoute,
      localTestEditAsFm,
      setLocalTestEditAsFm,
      isFmEditSession,
      enterFmEditSession,
      exitFmEditSession,
      editMode,
      setEditMode,
      pagesByRoute,
      customPages,
      activeRoute,
      activePage,
      draftPage,
      isDirty,
      canUndo: undoStack.length > 0,
      canRedo: redoStack.length > 0,
      undo,
      redo,
      beginTransaction,
      endTransaction,
      updateDraft,
      discardDraft,
      publishDraft,
      rollbackToRevision,
      refreshPages,
      loginDiscord,
      loginLocal,
      logout,
      refreshAuth,
    }),
    [
      loading,
      pagesReady,
      user,
      permission,
      isOwner,
      isFmAdmin,
      canManageAccess,
      canEditRoute,
      localTestEditAsFm,
      setLocalTestEditAsFm,
      isFmEditSession,
      enterFmEditSession,
      exitFmEditSession,
      editMode,
      setEditMode,
      pagesByRoute,
      customPages,
      activeRoute,
      activePage,
      draftPage,
      isDirty,
      undoStack.length,
      redoStack.length,
      undo,
      redo,
      beginTransaction,
      endTransaction,
      updateDraft,
      discardDraft,
      publishDraft,
      rollbackToRevision,
      refreshPages,
      loginDiscord,
      loginLocal,
      logout,
      refreshAuth,
    ]
  );

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
}
