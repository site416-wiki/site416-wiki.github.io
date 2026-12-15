import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import {
  OWNER_DISCORD_ID,
  type CmsPageRecord,
  type CmsPermission,
  type CmsRevision,
  type CmsUniversalBackup,
  type CmsUser,
} from '../types/cms';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

// ============================================================================
// Local Preview Storage Keys (Used when running locally before Supabase setup)
// ============================================================================
const LS_USER = 's416_cms_local_user';
const LS_PERMS = 's416_cms_local_perms';
const LS_PAGES = 's416_cms_local_pages';
const LS_REVS = 's416_cms_local_revisions';
const LS_UNIVERSAL = 's416_cms_local_universal_backups';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, val: T): void {
  localStorage.setItem(key, JSON.stringify(val));
}

// ============================================================================
// Auth Helpers
// ============================================================================
export async function getCurrentUser(): Promise<CmsUser | null> {
  if (supabase) {
    const { data } = await supabase.auth.getUser();
    const u = data.user;
    if (!u) return null;
    const meta = (u.user_metadata ?? {}) as Record<string, string | undefined>;
    return {
      discordId: meta.provider_id || meta.sub || u.id,
      username: meta.full_name || meta.custom_claims || meta.name || meta.user_name || 'Discord User',
      avatarUrl: meta.avatar_url || '/images/ec-official-seal.png',
      isLocalPreview: false,
    };
  }
  return readJson<CmsUser | null>(LS_USER, null);
}

export async function signInWithDiscord(): Promise<void> {
  if (!supabase) {
    throw new Error('Supabase is not configured yet. Use Local Preview Sign-In below.');
  }
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'discord',
    options: {
      redirectTo: `${window.location.origin}/admin`,
      scopes: 'identify',
    },
  });
  if (error) throw error;
}

export function signInLocalPreview(discordId: string, username: string): CmsUser {
  const cleanId = discordId.trim() || OWNER_DISCORD_ID;
  const cleanName =
    username.trim() || (cleanId === OWNER_DISCORD_ID ? 'Site-416 Owner' : 'FM Local Editor');
  const user: CmsUser = {
    discordId: cleanId,
    username: cleanName,
    avatarUrl: '/images/ec-official-seal.png',
    isLocalPreview: true,
  };
  writeJson(LS_USER, user);

  // If signing in as a non-owner in local sandbox and no FM exists yet, seed them as FM so you can test Edit Mode right away
  if (cleanId !== OWNER_DISCORD_ID) {
    const perms = readJson<CmsPermission[]>(LS_PERMS, []);
    if (!perms.some((p) => p.discord_id === cleanId)) {
      perms.push({
        discord_id: cleanId,
        role: 'fm',
        allowed_routes: ['*'],
        display_label: `${cleanName} (Local FM)`,
        updated_by: OWNER_DISCORD_ID,
        updated_at: new Date().toISOString(),
      });
      writeJson(LS_PERMS, perms);
    }
  }
  return user;
}

export async function signOutUser(): Promise<void> {
  if (supabase) {
    await supabase.auth.signOut();
  }
  localStorage.removeItem(LS_USER);
}

// ============================================================================
// Permissions CRUD
// ============================================================================
export async function fetchAllPermissions(): Promise<CmsPermission[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('cms_permissions')
      .select('*')
      .order('updated_at', { ascending: false });
    if (error) throw error;
    return (data ?? []) as CmsPermission[];
  }
  return readJson<CmsPermission[]>(LS_PERMS, []);
}

export async function fetchMyPermission(discordId: string): Promise<CmsPermission | null> {
  if (supabase) {
    const { data } = await supabase
      .from('cms_permissions')
      .select('*')
      .eq('discord_id', discordId)
      .maybeSingle();
    return (data as CmsPermission | null) ?? null;
  }
  const perms = readJson<CmsPermission[]>(LS_PERMS, []);
  return perms.find((p) => p.discord_id === discordId) ?? null;
}

export async function upsertPermission(perm: CmsPermission, actorId: string): Promise<void> {
  const record: CmsPermission = {
    ...perm,
    discord_id: perm.discord_id.trim(),
    updated_by: actorId,
    updated_at: new Date().toISOString(),
  };
  if (supabase) {
    const { error } = await supabase.from('cms_permissions').upsert(record, {
      onConflict: 'discord_id',
    });
    if (error) throw error;
    return;
  }
  const perms = readJson<CmsPermission[]>(LS_PERMS, []);
  const idx = perms.findIndex((p) => p.discord_id === record.discord_id);
  if (idx >= 0) perms[idx] = record;
  else perms.unshift(record);
  writeJson(LS_PERMS, perms);
}

export async function deletePermission(discordId: string): Promise<void> {
  if (supabase) {
    const { error } = await supabase
      .from('cms_permissions')
      .delete()
      .eq('discord_id', discordId);
    if (error) throw error;
    return;
  }
  const perms = readJson<CmsPermission[]>(LS_PERMS, []).filter(
    (p) => p.discord_id !== discordId
  );
  writeJson(LS_PERMS, perms);
}

// ============================================================================
// Pages & Immutable Revisions (1-Click Rollback)
// ============================================================================
export async function fetchAllPages(): Promise<CmsPageRecord[]> {
  const normalize = (p: CmsPageRecord): CmsPageRecord => ({
    ...p,
    canvas_elements: p.canvas_elements ?? [],
    custom_sections: p.custom_sections ?? [],
    hidden_sections: p.hidden_sections ?? [],
    section_order: p.section_order ?? [],
    section_styles: p.section_styles ?? {},
    hidden_items: p.hidden_items ?? [],
    cloned_items: p.cloned_items ?? [],
    text_overrides: p.text_overrides ?? {},
    image_overrides: p.image_overrides ?? {},
  });

  if (supabase) {
    const { data, error } = await supabase.from('cms_pages').select('*');
    if (error) throw error;
    return ((data ?? []) as CmsPageRecord[]).map(normalize);
  }
  const map = readJson<Record<string, CmsPageRecord>>(LS_PAGES, {});
  return Object.values(map).map(normalize);
}

export async function savePageWithRevision(
  page: CmsPageRecord,
  user: CmsUser,
  changeSummary: string
): Promise<{ page: CmsPageRecord; revision: CmsRevision }> {
  const now = new Date().toISOString();
  const nextPage: CmsPageRecord = {
    ...page,
    updated_by_discord_id: user.discordId,
    updated_by_name: user.username,
    updated_at: now,
  };

  if (supabase) {
    const { error: pageErr } = await supabase
      .from('cms_pages')
      .upsert(nextPage, { onConflict: 'route' });
    if (pageErr) throw pageErr;

    const { data: latestRev } = await supabase
      .from('cms_revisions')
      .select('version_num')
      .eq('route', nextPage.route)
      .order('version_num', { ascending: false })
      .limit(1)
      .maybeSingle();

    const nextVer = ((latestRev?.version_num as number | undefined) ?? 0) + 1;
    const revPayload = {
      route: nextPage.route,
      version_num: nextVer,
      snapshot: nextPage,
      change_summary: changeSummary.trim() || 'Page update',
      editor_discord_id: user.discordId,
      editor_name: user.username,
      editor_avatar: user.avatarUrl,
    };

    const { data: insertedRev, error: revErr } = await supabase
      .from('cms_revisions')
      .insert(revPayload)
      .select('*')
      .single();
    if (revErr) throw revErr;

    return { page: nextPage, revision: insertedRev as CmsRevision };
  }

  // Local preview mode
  const map = readJson<Record<string, CmsPageRecord>>(LS_PAGES, {});
  map[nextPage.route] = nextPage;
  writeJson(LS_PAGES, map);

  const revs = readJson<CmsRevision[]>(LS_REVS, []);
  const routeRevs = revs.filter((r) => r.route === nextPage.route);
  const nextVer = routeRevs.reduce((max, r) => Math.max(max, r.version_num), 0) + 1;
  const revision: CmsRevision = {
    id: crypto.randomUUID ? crypto.randomUUID() : `rev-${Date.now()}`,
    route: nextPage.route,
    version_num: nextVer,
    snapshot: structuredClone(nextPage),
    change_summary: changeSummary.trim() || 'Page update',
    editor_discord_id: user.discordId,
    editor_name: user.username,
    editor_avatar: user.avatarUrl,
    created_at: now,
  };
  revs.unshift(revision);
  // Automatically retain only the 10 most recent versions per route (deleting older ones)
  const perRouteCount = new Map<string, number>();
  const prunedRevs = revs.filter((r) => {
    const count = (perRouteCount.get(r.route) ?? 0) + 1;
    perRouteCount.set(r.route, count);
    return count <= 10;
  });
  writeJson(LS_REVS, prunedRevs);

  return { page: nextPage, revision };
}

export async function rollbackPageToRevision(
  rev: CmsRevision,
  user: CmsUser
): Promise<CmsPageRecord> {
  const restored: CmsPageRecord = {
    ...rev.snapshot,
    updated_by_discord_id: user.discordId,
    updated_by_name: user.username,
    updated_at: new Date().toISOString(),
  };

  if (supabase) {
    const { error: pageErr } = await supabase
      .from('cms_pages')
      .upsert(restored, { onConflict: 'route' });
    if (pageErr) throw pageErr;

    // Cleanly prune all revisions newer than the restored version (no extra "Rolled back" revision!)
    const { error: delErr } = await supabase
      .from('cms_revisions')
      .delete()
      .eq('route', rev.route)
      .gt('version_num', rev.version_num);
    if (delErr) throw delErr;
    return restored;
  }

  // Local Sandbox mode: restore snapshot + delete revisions newer than rev.version_num
  const map = readJson<Record<string, CmsPageRecord>>(LS_PAGES, {});
  map[rev.route] = restored;
  writeJson(LS_PAGES, map);

  const revs = readJson<CmsRevision[]>(LS_REVS, []).filter(
    (r) => !(r.route === rev.route && r.version_num > rev.version_num)
  );
  writeJson(LS_REVS, revs);
  return restored;
}

export async function deleteCustomPage(route: string): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('cms_pages').delete().eq('route', route);
    if (error) throw error;
    return;
  }
  const map = readJson<Record<string, CmsPageRecord>>(LS_PAGES, {});
  delete map[route];
  writeJson(LS_PAGES, map);
}

export async function fetchRevisions(route?: string): Promise<CmsRevision[]> {
  if (supabase) {
    let q = supabase
      .from('cms_revisions')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100);
    if (route) q = q.eq('route', route);
    const { data, error } = await q;
    if (error) throw error;
    return (data ?? []) as CmsRevision[];
  }
  const revs = readJson<CmsRevision[]>(LS_REVS, []);
  return route ? revs.filter((r) => r.route === route) : revs;
}

// ============================================================================
// Media Upload (Supabase Storage `cms-media` or compressed Data URL in Local Mode)
// ============================================================================
export async function uploadCmsImage(file: File, routeSlug: string): Promise<string> {
  if (supabase) {
    const ext = file.name.split('.').pop()?.toLowerCase() || 'png';
    const safeSlug = routeSlug.replace(/[^a-z0-9-]/gi, '_').replace(/^_+|_+$/g, '') || 'site';
    const path = `${safeSlug}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await supabase.storage.from('cms-media').upload(path, file, {
      cacheControl: '31536000',
      upsert: false,
    });
    if (error) throw error;
    const { data } = supabase.storage.from('cms-media').getPublicUrl(path);
    return data.publicUrl;
  }

  // Local preview mode: compress to webp/jpeg data URL so localStorage stays light
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 1400;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const out = canvas.toDataURL(file.type === 'image/png' ? 'image/png' : 'image/jpeg', 0.86);
        resolve(out);
      };
      img.onerror = () => resolve(reader.result as string);
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

// ============================================================================
// Owner Universal Site Backups (Full Pages + Permissions Disaster Recovery)
// ============================================================================
export async function fetchUniversalBackups(): Promise<CmsUniversalBackup[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('cms_universal_backups')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(40);
    if (error) throw error;
    return (data ?? []) as CmsUniversalBackup[];
  }
  return readJson<CmsUniversalBackup[]>(LS_UNIVERSAL, []);
}

export async function createUniversalBackup(
  user: CmsUser,
  label: string
): Promise<CmsUniversalBackup> {
  const [pages, permissions] = await Promise.all([fetchAllPages(), fetchAllPermissions()]);
  const now = new Date().toISOString();
  const payload = {
    label: label.trim() || `Universal Snapshot (${new Date().toLocaleDateString()})`,
    pages,
    permissions,
    created_by_discord_id: user.discordId,
    created_by_name: user.username,
  };

  if (supabase) {
    const { data, error } = await supabase
      .from('cms_universal_backups')
      .insert(payload)
      .select('*')
      .single();
    if (error) throw error;
    return data as CmsUniversalBackup;
  }

  const list = readJson<CmsUniversalBackup[]>(LS_UNIVERSAL, []);
  const item: CmsUniversalBackup = {
    id: crypto.randomUUID ? crypto.randomUUID() : `univ-${Date.now()}`,
    ...payload,
    created_at: now,
  };
  list.unshift(item);
  writeJson(LS_UNIVERSAL, list.slice(0, 50));
  return item;
}

export async function restoreUniversalBackup(
  backup: CmsUniversalBackup,
  actor: CmsUser
): Promise<void> {
  if (supabase) {
    // Upsert all backed-up pages & remove pages not in snapshot
    const currentPages = await fetchAllPages();
    const keepRoutes = new Set(backup.pages.map((p) => p.route));
    for (const p of currentPages) {
      if (!keepRoutes.has(p.route)) {
        await supabase.from('cms_pages').delete().eq('route', p.route);
      }
    }
    if (backup.pages.length > 0) {
      const { error } = await supabase
        .from('cms_pages')
        .upsert(backup.pages, { onConflict: 'route' });
      if (error) throw error;
    }

    // Restore permissions table
    const currentPerms = await fetchAllPermissions();
    const keepIds = new Set(backup.permissions.map((p) => p.discord_id));
    for (const perm of currentPerms) {
      if (!keepIds.has(perm.discord_id)) {
        await supabase.from('cms_permissions').delete().eq('discord_id', perm.discord_id);
      }
    }
    if (backup.permissions.length > 0) {
      const { error } = await supabase
        .from('cms_permissions')
        .upsert(backup.permissions, { onConflict: 'discord_id' });
      if (error) throw error;
    }
    return;
  }

  // Local Sandbox restore
  const map: Record<string, CmsPageRecord> = {};
  for (const p of backup.pages) {
    map[p.route] = {
      ...p,
      updated_by_discord_id: actor.discordId,
      updated_by_name: `${actor.username} (Universal Restore)`,
      updated_at: new Date().toISOString(),
    };
  }
  writeJson(LS_PAGES, map);
  writeJson(LS_PERMS, backup.permissions);
}

// ============================================================================
// Auto-Mirror Pasted External Image URLs into Supabase Storage (prevents link rot / Discord CDN expiry)
// ============================================================================
export async function mirrorExternalImageUrl(url: string, routeSlug: string): Promise<{
  url: string;
  mirrored: boolean;
}> {
  const trimmed = url.trim();
  if (!trimmed || !/^https?:\/\//i.test(trimmed)) {
    return { url: trimmed, mirrored: false };
  }
  // Already stored in our Supabase Storage or on our own wiki origin
  if (
    (SUPABASE_URL && trimmed.startsWith(SUPABASE_URL)) ||
    trimmed.startsWith(window.location.origin)
  ) {
    return { url: trimmed, mirrored: false };
  }

  try {
    const res = await fetch(trimmed, { mode: 'cors' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const blob = await res.blob();
    if (!blob.type.startsWith('image/')) {
      return { url: trimmed, mirrored: false };
    }
    const extMap: Record<string, string> = {
      'image/png': 'png',
      'image/jpeg': 'jpg',
      'image/webp': 'webp',
      'image/gif': 'gif',
    };
    const ext = extMap[blob.type] || 'png';
    const file = new File([blob], `mirrored-${Date.now()}.${ext}`, { type: blob.type });
    const storedUrl = await uploadCmsImage(file, routeSlug);
    return { url: storedUrl, mirrored: true };
  } catch {
    // Graceful fallback if remote host blocks browser CORS
    return { url: trimmed, mirrored: false };
  }
}
