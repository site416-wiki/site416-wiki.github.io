import { useCallback, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  History,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Shield,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import { useCms } from '../components/CmsProvider';
import { usePageFlip } from '../components/DiagonalTransition';
import { DepartmentsDropdown } from '../components/DepartmentsDropdown';
import { SubfactionsMenu } from '../components/SubfactionsMenu';
import { MonotoneSelect } from '../components/MonotoneSelect';
import {
  ALL_WIKI_ROUTES,
  ASSIGNABLE_PARENT_ROUTES,
  OWNER_DISCORD_ID,
  createEmptyPageRecord,
  routeMatchesScope,
  type CmsPageRecord,
  type CmsPermission,
  type CmsRevision,
  type CmsRole,
  type CmsUniversalBackup,
} from '../types/cms';
import {
  createUniversalBackup,
  deleteCustomPage,
  deletePermission,
  fetchAllPermissions,
  fetchRevisions,
  fetchUniversalBackups,
  restoreUniversalBackup,
  savePageWithRevision,
  uploadCmsImage,
  upsertPermission,
} from '../lib/cmsStore';

export default function AdminPage() {
  const { flipTo } = usePageFlip();
  const {
    isSupabaseConfigured,
    user,
    permission,
    isOwner,
    isFmAdmin,
    canManageAccess,
    localTestEditAsFm,
    setLocalTestEditAsFm,
    enterFmEditSession,
    exitFmEditSession,
    customPages,
    loginDiscord,
    loginLocal,
    logout,
    rollbackToRevision,
    refreshPages,
    refreshAuth,
  } = useCms();

  const [activeTab, setActiveTab] = useState<'pages' | 'access' | 'backups' | 'create'>('pages');

  // Local preview login fields
  const [localDiscordId, setLocalDiscordId] = useState(OWNER_DISCORD_ID);
  const [localUsername, setLocalUsername] = useState('Site-416 Owner');

  // Access Control state
  const [perms, setPerms] = useState<CmsPermission[]>([]);
  const [newDiscordId, setNewDiscordId] = useState('');
  const [newLabel, setNewLabel] = useState('');
  const [newRole, setNewRole] = useState<CmsRole>('fm');
  const [selectedRoutes, setSelectedRoutes] = useState<string[]>([]);

  // Site-wide backups state
  const [revisions, setRevisions] = useState<CmsRevision[]>([]);
  const [revPage, setRevPage] = useState(1);
  const REVS_PER_PAGE = 5;
  const [universalBackups, setUniversalBackups] = useState<CmsUniversalBackup[]>([]);
  const [universalLabel, setUniversalLabel] = useState('');
  const [ownerTab, setOwnerTab] = useState<'access' | 'universal'>('access');

  const totalRevPages = Math.max(1, Math.ceil(revisions.length / REVS_PER_PAGE));
  const safeRevPage = Math.min(revPage, totalRevPages);
  const pagedRevisions = revisions.slice(
    (safeRevPage - 1) * REVS_PER_PAGE,
    safeRevPage * REVS_PER_PAGE
  );

  // New Page Creator state
  const [pageTitle, setPageTitle] = useState('');
  const [pageSlug, setPageSlug] = useState('');
  const [pageCategory, setPageCategory] = useState<'subfaction' | 'department' | 'custom'>('subfaction');
  const [pageTheme, setPageTheme] = useState<CmsPageRecord['theme_preset']>('obsidian');
  const [pageSubtitle, setPageSubtitle] = useState('');
  const [pageLogo, setPageLogo] = useState('');
  const [pageHero, setPageHero] = useState('');
  const [uploading, setUploading] = useState(false);

  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Access Portal · Site-416 Wiki';
  }, []);

  // Permanent Owner tier (822804221425614903) defaults strictly to Access Control
  useEffect(() => {
    if (isOwner) {
      setActiveTab('access');
    }
  }, [isOwner]);

  const loadAdminData = useCallback(async () => {
    if (!user) return;
    try {
      if (canManageAccess) {
        const pList = await fetchAllPermissions();
        setPerms(pList);
      }
      const rList = await fetchRevisions();
      setRevisions(rList);
      if (isOwner) {
        const uList = await fetchUniversalBackups();
        setUniversalBackups(uList);
      }
    } catch {
      // ignore
    }
  }, [canManageAccess, isOwner, user]);

  useEffect(() => {
    void loadAdminData();
  }, [loadAdminData]);

  const notify = (msg: string) => {
    setStatusMsg(msg);
    window.setTimeout(() => setStatusMsg(null), 3500);
  };

  const toggleRoute = (route: string) => {
    setSelectedRoutes((prev) =>
      prev.includes(route) ? prev.filter((r) => r !== route) : [...prev, route]
    );
  };

  const handleSavePermission = async () => {
    if (!user || !newDiscordId.trim()) return;
    const targetId = newDiscordId.trim();
    if (targetId === OWNER_DISCORD_ID) {
      notify('Owner tier (822804221425614903) is permanently hardcoded.');
      return;
    }
    const routes = newRole === 'editor' ? selectedRoutes : ['*'];
    await upsertPermission(
      {
        discord_id: targetId,
        role: newRole === 'owner' ? 'fm' : newRole,
        allowed_routes: routes,
        display_label: newLabel.trim(),
      },
      user.discordId
    );
    setNewDiscordId('');
    setNewLabel('');
    await loadAdminData();
    await refreshAuth();
    notify('Access updated');
  };

  const handleCreatePage = async () => {
    if (!user || !pageTitle.trim() || !pageSlug.trim()) return;
    const cleanSlug = pageSlug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
    const route =
      pageCategory === 'subfaction'
        ? `/subfactions/${cleanSlug}`
        : pageCategory === 'department'
          ? `/${cleanSlug}`
          : `/custom/${cleanSlug}`;

    const record: CmsPageRecord = {
      ...createEmptyPageRecord(route),
      title: pageTitle.trim(),
      category: pageCategory,
      is_custom_page: true,
      logo_url: pageLogo || '/images/ec-official-seal.png',
      hero_image_url: pageHero || '/images/site416-hero.jpg',
      hero_subtitle: pageSubtitle.trim(),
      theme_preset: pageTheme,
    };

    await savePageWithRevision(record, user, `Created new ${pageCategory} page: ${record.title}`);
    await refreshPages();
    await loadAdminData();
    setPageTitle('');
    setPageSlug('');
    setPageSubtitle('');
    notify(`Created ${route}`);
    enterFmEditSession(route);
    window.setTimeout(() => flipTo(route), 500);
  };

  const editableRoutes = ALL_WIKI_ROUTES.filter((r) => {
    if (isOwner || !permission) return false;
    if (permission.role === 'fm') return true;
    return routeMatchesScope(r.route, permission.allowed_routes);
  });

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-[#f2f2f3]">
      {/* Standard Top Navbar (Frosted matte backdrop so scrolled content never overlaps) */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#0a0a0b]/85 px-5 py-3.5 backdrop-blur-xl sm:px-8">
        <div className="mx-auto grid max-w-[1400px] grid-cols-[1fr_auto] items-center gap-3 md:grid-cols-[1fr_auto_1fr]">
          <button
            type="button"
            onClick={() => flipTo('/')}
            className="flex items-center gap-2.5 justify-self-start text-left"
          >
            <img
              src="/images/ec-official-seal.png"
              alt="Site-416 Seal"
              width={28}
              height={28}
              className="h-7 w-7 object-contain"
            />
            <span className="hidden text-sm font-semibold tracking-tight text-white sm:inline">
              Site-416 · Access Portal
            </span>
          </button>

          <nav className="flex items-center gap-5 rounded-full border border-white/10 bg-[#141417]/90 px-5 py-2 text-xs font-medium text-white/75 shadow-xl">
            <DepartmentsDropdown />
            <SubfactionsMenu />
            <button
              type="button"
              onClick={() => {
                exitFmEditSession();
                flipTo('/');
              }}
              className="hover:text-white"
            >
              Home
            </button>
          </nav>

          <div className="hidden justify-self-end md:flex">
            {!isSupabaseConfigured ? (
              <button
                type="button"
                onClick={() => {
                  localStorage.removeItem('s416_cms_local_user');
                  localStorage.removeItem('s416_cms_local_perms');
                  localStorage.removeItem('s416_cms_local_pages');
                  localStorage.removeItem('s416_cms_local_revisions');
                  localStorage.removeItem('s416_cms_local_universal_backups');
                  window.location.reload();
                }}
                className="rounded-full border border-white/10 bg-[#151518] px-3.5 py-1.5 text-[11px] font-medium text-white/55 transition hover:bg-white/10 hover:text-white"
              >
                Reset Local Sandbox
              </button>
            ) : null}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 pt-28 pb-24 sm:px-10">
        {statusMsg ? (
          <div className="mb-6 rounded-2xl border border-white/15 bg-[#161619] px-4 py-3 text-xs font-medium text-white">
            {statusMsg}
          </div>
        ) : null}

        {!user ? (
          <div className="mx-auto mt-10 max-w-md rounded-3xl border border-white/[0.08] bg-[#121214] p-7 shadow-2xl">
            <h1 className="text-xl font-semibold tracking-tight text-white">Account Access</h1>
            <p className="mt-1.5 text-sm text-[#8a8a93]">
              Authenticate with Discord to manage Site-416 pages or access control.
            </p>

            {isSupabaseConfigured ? (
              <button
                type="button"
                onClick={() => void loginDiscord()}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#efefef] px-6 py-3 text-sm font-semibold text-[#0b0b0c] transition hover:bg-white"
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                Continue with Discord
              </button>
            ) : (
              <div className="mt-6 space-y-4">
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="text-xs font-medium text-white/90">Discord User ID</label>
                    <button
                      type="button"
                      onClick={() => {
                        if (localDiscordId === OWNER_DISCORD_ID) {
                          setLocalDiscordId('999000111222333444');
                          setLocalUsername('FM Test Editor');
                        } else {
                          setLocalDiscordId(OWNER_DISCORD_ID);
                          setLocalUsername('Site-416 Owner');
                        }
                      }}
                      className="text-[11px] font-medium tracking-wider text-[#8a8a93] uppercase hover:text-white"
                    >
                      {localDiscordId === OWNER_DISCORD_ID ? 'Switch to FM Test' : 'Switch to Owner'}
                    </button>
                  </div>
                  <input
                    type="text"
                    value={localDiscordId}
                    onChange={(e) => setLocalDiscordId(e.target.value)}
                    className="w-full rounded-full border border-white/[0.06] bg-[#1e1e22] px-4 py-2.5 font-mono text-sm text-white outline-none focus:border-white/25"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => void loginLocal(localDiscordId, localUsername)}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#efefef] px-6 py-3 text-sm font-semibold text-[#0b0b0c] transition hover:bg-white"
                >
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  Sign In (Local Sandbox)
                </button>

                <p className="text-center text-[11px] text-[#75757d]">
                  Owner ID <span className="font-mono text-white/75">{OWNER_DISCORD_ID}</span> is
                  scoped strictly to assigning &amp; unassigning FM access. Use{' '}
                  <strong className="text-white/75">Switch to FM Test</strong> to test live page
                  editing.
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            {/* Monotone Identity Card */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/[0.08] bg-[#121214] px-6 py-5">
              <div className="flex items-center gap-3.5">
                <img
                  src={user.avatarUrl}
                  alt=""
                  width={42}
                  height={42}
                  className="h-10 w-10 rounded-full border border-white/10 object-cover"
                />
                <div>
                  <h1 className="text-lg font-semibold text-white">{user.username}</h1>
                  <p className="mt-0.5 font-mono text-xs text-[#7f7f88]">{user.discordId}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => void logout()}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#1c1c1f] px-4 py-2 text-xs font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Sign Out
              </button>
            </div>

            {/* Owner Tier: Strictly Access Assignment + Universal Backups */}
            {isOwner ? (
              <div className="space-y-6">
                <div className="flex flex-wrap gap-2 text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => setOwnerTab('access')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 transition ${
                      ownerTab === 'access'
                        ? 'bg-[#efefef] font-semibold text-[#0b0b0c]'
                        : 'border border-white/10 bg-[#121214] text-white/70 hover:text-white'
                    }`}
                  >
                    <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                    Access Control ({perms.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setOwnerTab('universal')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 transition ${
                      ownerTab === 'universal'
                        ? 'bg-[#efefef] font-semibold text-[#0b0b0c]'
                        : 'border border-white/10 bg-[#121214] text-white/70 hover:text-white'
                    }`}
                  >
                    <History className="h-3.5 w-3.5" aria-hidden="true" />
                    Universal Backups ({universalBackups.length})
                  </button>
                  {typeof window !== 'undefined' &&
                  (window.location.hostname === 'localhost' ||
                    window.location.hostname === '127.0.0.1') ? (
                    <button
                      type="button"
                      onClick={() => {
                        const next = !localTestEditAsFm;
                        setLocalTestEditAsFm(next);
                        if (next) {
                          enterFmEditSession('/ami');
                          notify('Localhost FM Edit Test enabled: opening /ami');
                          window.setTimeout(() => flipTo('/ami'), 350);
                        } else {
                          exitFmEditSession();
                          notify('Localhost FM Edit Test disabled');
                        }
                      }}
                      className={`ml-auto inline-flex items-center gap-1.5 rounded-full px-4 py-2 transition ${
                        localTestEditAsFm
                          ? 'bg-[#efefef] font-semibold text-[#0b0b0c]'
                          : 'border border-white/15 bg-[#1a1a1d] text-white/85 hover:bg-white/10'
                      }`}
                    >
                      {localTestEditAsFm ? 'Local FM Test: ON' : 'Test Edit Mode (Localhost Only)'}
                    </button>
                  ) : null}
                </div>

                {ownerTab === 'universal' ? (
                  <div className="space-y-6">
                    <div className="rounded-3xl border border-white/[0.08] bg-[#121214] p-7">
                      <h2 className="text-base font-semibold text-white">
                        Universal Site Snapshot
                      </h2>
                      <p className="mt-1 text-xs text-[#8a8a93]">
                        Captures every CMS page, custom subpage, canvas layer, and Discord ID
                        permission rule across the entire Site-416 Wiki into one restorable backup.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2.5">
                        <input
                          type="text"
                          value={universalLabel}
                          onChange={(e) => setUniversalLabel(e.target.value)}
                          placeholder="Snapshot label (e.g. Pre-Hostiles Full Backup)"
                          className="min-w-[240px] flex-1 rounded-full border border-white/[0.06] bg-[#1e1e22] px-4 py-2.5 text-xs text-white outline-none focus:border-white/25"
                        />
                        <button
                          type="button"
                          onClick={async () => {
                            await createUniversalBackup(user, universalLabel);
                            setUniversalLabel('');
                            await loadAdminData();
                            notify('Created universal site backup snapshot');
                          }}
                          className="rounded-full bg-[#efefef] px-6 py-2.5 text-xs font-semibold text-[#0b0b0c] hover:bg-white"
                        >
                          Create Universal Backup
                        </button>
                      </div>

                      <div className="mt-6 space-y-2.5">
                        {universalBackups.length === 0 ? (
                          <p className="text-xs text-[#75757d]">
                            No universal snapshots created yet.
                          </p>
                        ) : (
                          universalBackups.map((b) => (
                            <div
                              key={b.id}
                              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-[#18181b] px-4 py-3.5 text-xs"
                            >
                              <div>
                                <div className="font-semibold text-white">{b.label}</div>
                                <div className="mt-0.5 font-mono text-[11px] text-[#75757d]">
                                  {b.pages.length} pages · {b.permissions.length} Discord IDs ·{' '}
                                  {new Date(b.created_at).toLocaleString()}
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={async () => {
                                  await restoreUniversalBackup(b, user);
                                  await refreshPages();
                                  await loadAdminData();
                                  notify(`Restored entire wiki to "${b.label}"`);
                                }}
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#efefef] px-4 py-1.5 text-xs font-semibold text-[#0b0b0c] hover:bg-white"
                              >
                                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                                Restore Everything
                              </button>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    <div className="rounded-3xl border border-white/[0.08] bg-[#121214] p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="text-base font-semibold text-white">
                          All Individual Page Revisions ({revisions.length})
                        </h2>
                        <span className="font-mono text-[11px] text-[#75757d]">
                          Auto-keeps last 10 versions per page
                        </span>
                      </div>
                      {revisions.length === 0 ? (
                        <p className="mt-3 text-xs text-[#75757d]">No page revisions yet.</p>
                      ) : (
                        <>
                          <div className="mt-4 divide-y divide-white/[0.07]">
                            {pagedRevisions.map((rev) => (
                              <div
                                key={rev.id}
                                className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs"
                              >
                                <div>
                                  <span className="font-mono font-semibold text-white">
                                    v{rev.version_num}
                                  </span>{' '}
                                  <span className="font-mono text-[#8a8a93]">{rev.route}</span> ·{' '}
                                  <span className="text-white/85">{rev.change_summary}</span>
                                  <div className="mt-0.5 font-mono text-[11px] text-[#75757d]">
                                    {rev.editor_name} ({rev.editor_discord_id}) ·{' '}
                                    {new Date(rev.created_at).toLocaleString()}
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={async () => {
                                    await rollbackToRevision(rev);
                                    await loadAdminData();
                                    notify(`Restored ${rev.route} to v${rev.version_num}`);
                                  }}
                                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#1e1e22] px-3.5 py-1.5 font-medium text-white hover:bg-white/15"
                                >
                                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                                  Restore Page
                                </button>
                              </div>
                            ))}
                          </div>
                          {totalRevPages > 1 ? (
                            <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs">
                              <span className="font-mono text-[#75757d]">
                                Page {safeRevPage} of {totalRevPages}
                              </span>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  disabled={safeRevPage <= 1}
                                  onClick={() => setRevPage((p) => Math.max(1, p - 1))}
                                  className="rounded-full border border-white/10 bg-[#1c1c1f] px-3.5 py-1.5 font-medium text-white/80 hover:bg-white/10 disabled:opacity-35"
                                >
                                  Previous
                                </button>
                                <button
                                  type="button"
                                  disabled={safeRevPage >= totalRevPages}
                                  onClick={() => setRevPage((p) => Math.min(totalRevPages, p + 1))}
                                  className="rounded-full border border-white/10 bg-[#1c1c1f] px-3.5 py-1.5 font-medium text-white/80 hover:bg-white/10 disabled:opacity-35"
                                >
                                  Next
                                </button>
                              </div>
                            </div>
                          ) : null}
                        </>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-3xl border border-white/[0.08] bg-[#121214] p-7">
                <div className="border-b border-white/[0.08] pb-5">
                  <div className="flex items-center gap-2 text-base font-semibold text-white">
                    <Shield className="h-4 w-4 text-white/80" aria-hidden="true" />
                    Owner Access Control
                  </div>
                  <p className="mt-1 text-xs text-[#8a8a93]">
                    Assign or unassign Faction Management and page editors by Discord User ID.
                  </p>
                </div>

                <div className="mt-6 grid gap-8 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-5">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-white/85">
                        Discord User ID
                      </label>
                      <input
                        type="text"
                        value={newDiscordId}
                        onChange={(e) => setNewDiscordId(e.target.value)}
                        placeholder="e.g. 284910293847561920"
                        className="w-full rounded-full border border-white/[0.06] bg-[#1e1e22] px-4 py-2.5 font-mono text-xs text-white outline-none focus:border-white/25"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-white/85">
                        Label / Note
                      </label>
                      <input
                        type="text"
                        value={newLabel}
                        onChange={(e) => setNewLabel(e.target.value)}
                        placeholder="e.g. FM Lead or SoTA Editor"
                        className="w-full rounded-full border border-white/[0.06] bg-[#1e1e22] px-4 py-2.5 text-xs text-white outline-none focus:border-white/25"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-white/85">
                        Access Tier
                      </label>
                      <MonotoneSelect
                        value={newRole}
                        onChange={(v) => setNewRole(v as CmsRole)}
                        options={[
                          { value: 'fm', label: 'Faction Management (Full Site)' },
                          { value: 'editor', label: 'Scoped Editor (Selected Pages)' },
                        ]}
                      />
                    </div>

                    {newRole === 'editor' ? (
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-white/85">
                          Allowed Pages ({selectedRoutes.length} selected · includes subpages)
                        </label>
                        <div className="max-h-52 space-y-1 overflow-y-auto rounded-2xl border border-white/[0.06] bg-[#18181b] p-2.5 text-xs">
                          {ASSIGNABLE_PARENT_ROUTES.map((r) => (
                            <label
                              key={r.route}
                              className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-white/5"
                            >
                              <input
                                type="checkbox"
                                checked={selectedRoutes.includes(r.route)}
                                onChange={() => toggleRoute(r.route)}
                              />
                              <div className="min-w-0 flex-1">
                                <div className="truncate text-white/85">{r.label}</div>
                                {r.subpagesNote ? (
                                  <div className="text-[10px] text-[#75757d]">{r.subpagesNote}</div>
                                ) : null}
                              </div>
                              <span className="shrink-0 font-mono text-[10px] text-[#75757d]">
                                {r.route}
                              </span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => void handleSavePermission()}
                      className="w-full rounded-full bg-[#efefef] py-2.5 text-xs font-semibold text-[#0b0b0c] transition hover:bg-white"
                    >
                      Assign Access
                    </button>
                  </div>

                  <div className="space-y-3 lg:col-span-7">
                    <div className="text-xs font-medium text-[#8a8a93]">
                      Assigned Discord IDs ({perms.length})
                    </div>
                    {perms.length === 0 ? (
                      <p className="rounded-2xl border border-white/[0.06] bg-[#18181b] p-5 text-xs text-[#75757d]">
                        No FM or editor Discord IDs assigned yet.
                      </p>
                    ) : (
                      <div className="divide-y divide-white/[0.07] rounded-2xl border border-white/[0.06] bg-[#18181b] px-4">
                        {perms.map((p) => (
                          <div
                            key={p.discord_id}
                            className="flex items-start justify-between gap-4 py-3.5 text-xs"
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono font-semibold text-white">
                                  {p.discord_id}
                                </span>
                                <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] uppercase text-white/80">
                                  {p.role}
                                </span>
                              </div>
                              {p.display_label ? (
                                <div className="mt-1 text-white/75">{p.display_label}</div>
                              ) : null}
                              <div className="mt-1 font-mono text-[11px] text-[#75757d]">
                                {p.allowed_routes.join(', ')}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={async () => {
                                await deletePermission(p.discord_id);
                                await loadAdminData();
                                notify(`Unassigned ${p.discord_id}`);
                              }}
                              title="Unassign access"
                              className="rounded-full p-1.5 text-white/45 transition hover:bg-white/10 hover:text-white"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
                )}
              </div>
            ) : !permission ? (
              <div className="rounded-3xl border border-white/[0.08] bg-[#121214] p-7 text-sm text-[#8a8a93]">
                Your Discord ID (<code className="text-white">{user.discordId}</code>) does not have
                edit permissions yet. Ask the Wiki Owner or Faction Management to assign your ID.
              </div>
            ) : (
              <>
                {/* FM / Editor Monotone Navigation Pills */}
                <div className="flex flex-wrap gap-2 text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => setActiveTab('pages')}
                    className={`rounded-full px-4 py-2 transition ${
                      activeTab === 'pages'
                        ? 'bg-[#efefef] font-semibold text-[#0b0b0c]'
                        : 'border border-white/10 bg-[#121214] text-white/70 hover:text-white'
                    }`}
                  >
                    Editable Pages ({editableRoutes.length + customPages.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('backups')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 transition ${
                      activeTab === 'backups'
                        ? 'bg-[#efefef] font-semibold text-[#0b0b0c]'
                        : 'border border-white/10 bg-[#121214] text-white/70 hover:text-white'
                    }`}
                  >
                    <History className="h-3.5 w-3.5" aria-hidden="true" />
                    Backups ({revisions.length})
                  </button>
                  {isFmAdmin ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setActiveTab('access')}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 transition ${
                          activeTab === 'access'
                            ? 'bg-[#efefef] font-semibold text-[#0b0b0c]'
                            : 'border border-white/10 bg-[#121214] text-white/70 hover:text-white'
                        }`}
                      >
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        Access ({perms.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('create')}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 transition ${
                          activeTab === 'create'
                            ? 'bg-[#efefef] font-semibold text-[#0b0b0c]'
                            : 'border border-white/10 bg-[#121214] text-white/70 hover:text-white'
                        }`}
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        New Page
                      </button>
                    </>
                  ) : null}
                </div>

                {/* Tab: Editable Pages */}
                {activeTab === 'pages' ? (
                  <div className="space-y-6 rounded-3xl border border-white/[0.08] bg-[#121214] p-7">
                    {customPages.length > 0 ? (
                      <div>
                        <h2 className="text-xs font-semibold tracking-wider text-[#8a8a93] uppercase">
                          Dynamic Pages
                        </h2>
                        <div className="mt-3 divide-y divide-white/[0.07]">
                          {customPages.map((cp) => (
                            <div
                              key={cp.route}
                              className="flex items-center justify-between py-3 text-sm"
                            >
                              <div className="flex items-center gap-3">
                                <img
                                  src={cp.logo_url || '/images/ec-official-seal.png'}
                                  alt=""
                                  width={20}
                                  height={20}
                                  className="h-5 w-5 object-contain"
                                />
                                <span className="font-medium text-white">{cp.title}</span>
                                <span className="font-mono text-xs text-[#75757d]">{cp.route}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    enterFmEditSession(cp.route);
                                    flipTo(cp.route);
                                  }}
                                  className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#1c1c1f] px-3.5 py-1.5 text-xs text-white/85 hover:bg-white/15"
                                >
                                  Open
                                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                                {isFmAdmin ? (
                                  <button
                                    type="button"
                                    onClick={async () => {
                                      await deleteCustomPage(cp.route);
                                      await refreshPages();
                                      notify(`Deleted ${cp.route}`);
                                    }}
                                    className="rounded-full p-1.5 text-white/45 hover:bg-white/10 hover:text-white"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  </button>
                                ) : null}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    <div>
                      <h2 className="text-sm font-semibold text-white">Pages You Can Edit</h2>
                      <p className="mt-1 text-xs text-[#8a8a93]">
                        Open any page and click <strong>Edit Page</strong> in the bottom-right dock
                        to edit text directly on-canvas, swap images, or add sections.
                      </p>
                      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                        {editableRoutes.map((item) => (
                          <button
                            key={item.route}
                            type="button"
                            onClick={() => {
                              enterFmEditSession(item.route);
                              flipTo(item.route);
                            }}
                            className="flex items-center justify-between rounded-2xl border border-white/[0.06] bg-[#18181b] px-4 py-3 text-left transition hover:border-white/20 hover:bg-[#202024]"
                          >
                            <div>
                              <div className="text-sm font-medium text-white">{item.label}</div>
                              <div className="font-mono text-[11px] text-[#75757d]">{item.route}</div>
                            </div>
                            <ArrowUpRight className="h-4 w-4 text-white/40" aria-hidden="true" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : null}

                {/* Tab: Backups */}
                {activeTab === 'backups' ? (
                  <div className="rounded-3xl border border-white/[0.08] bg-[#121214] p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h2 className="text-sm font-semibold text-white">
                          Version Backups &amp; Rollback
                        </h2>
                        <p className="mt-1 text-xs text-[#8a8a93]">
                          Every published edit saves a snapshot (up to 10 versions per page, oldest
                          auto-deleted). Restore any version in one click.
                        </p>
                      </div>
                      <span className="font-mono text-[11px] text-[#75757d]">
                        {revisions.length} stored
                      </span>
                    </div>
                    {revisions.length === 0 ? (
                      <p className="mt-5 text-xs text-[#75757d]">No backup snapshots yet.</p>
                    ) : (
                      <>
                        <div className="mt-5 divide-y divide-white/[0.07]">
                          {pagedRevisions.map((rev) => (
                            <div
                              key={rev.id}
                              className="flex flex-wrap items-center justify-between gap-4 py-4 text-sm"
                            >
                              <div className="space-y-1">
                                <div className="flex items-center gap-2.5">
                                  <span className="font-mono text-xs font-semibold text-white">
                                    v{rev.version_num}
                                  </span>
                                  <span className="font-mono text-xs text-[#8a8a93]">{rev.route}</span>
                                  <span className="text-xs text-[#66666e]">
                                    {new Date(rev.created_at).toLocaleString()}
                                  </span>
                                </div>
                                <div className="text-white/90">{rev.change_summary}</div>
                                <div className="font-mono text-[11px] text-[#75757d]">
                                  {rev.editor_name} ({rev.editor_discord_id})
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={async () => {
                                  await rollbackToRevision(rev);
                                  await loadAdminData();
                                  notify(`Restored ${rev.route} to v${rev.version_num}`);
                                }}
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#efefef] px-4 py-1.5 text-xs font-semibold text-[#0b0b0c] hover:bg-white"
                              >
                                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                                Restore
                              </button>
                            </div>
                          ))}
                        </div>
                        {totalRevPages > 1 ? (
                          <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs">
                            <span className="font-mono text-[#75757d]">
                              Page {safeRevPage} of {totalRevPages}
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                disabled={safeRevPage <= 1}
                                onClick={() => setRevPage((p) => Math.max(1, p - 1))}
                                className="rounded-full border border-white/10 bg-[#1c1c1f] px-3.5 py-1.5 font-medium text-white/80 hover:bg-white/10 disabled:opacity-35"
                              >
                                Previous
                              </button>
                              <button
                                type="button"
                                disabled={safeRevPage >= totalRevPages}
                                onClick={() => setRevPage((p) => Math.min(totalRevPages, p + 1))}
                                className="rounded-full border border-white/10 bg-[#1c1c1f] px-3.5 py-1.5 font-medium text-white/80 hover:bg-white/10 disabled:opacity-35"
                              >
                                Next
                              </button>
                            </div>
                          </div>
                        ) : null}
                      </>
                    )}
                  </div>
                ) : null}

                {/* Tab: FM Access Control */}
                {activeTab === 'access' && isFmAdmin ? (
                  <div className="rounded-3xl border border-white/[0.08] bg-[#121214] p-7">
                    <div className="grid gap-8 lg:grid-cols-12">
                      <div className="space-y-4 lg:col-span-5">
                        <h2 className="text-sm font-semibold text-white">Assign Editor Access</h2>
                        <input
                          type="text"
                          value={newDiscordId}
                          onChange={(e) => setNewDiscordId(e.target.value)}
                          placeholder="Discord User ID"
                          className="w-full rounded-full border border-white/[0.06] bg-[#1e1e22] px-4 py-2.5 font-mono text-xs text-white outline-none"
                        />
                        <input
                          type="text"
                          value={newLabel}
                          onChange={(e) => setNewLabel(e.target.value)}
                          placeholder="Label / Note"
                          className="w-full rounded-full border border-white/[0.06] bg-[#1e1e22] px-4 py-2.5 text-xs text-white outline-none"
                        />
                        <MonotoneSelect
                          value={newRole}
                          onChange={(v) => setNewRole(v as CmsRole)}
                          options={[
                            { value: 'editor', label: 'Scoped Editor (Selected Pages)' },
                            { value: 'fm', label: 'Faction Management (Full Site)' },
                          ]}
                        />
                        {newRole === 'editor' ? (
                          <div className="max-h-48 space-y-1 overflow-y-auto rounded-2xl border border-white/[0.06] bg-[#18181b] p-2.5 text-xs">
                            {ASSIGNABLE_PARENT_ROUTES.map((r) => (
                              <label
                                key={r.route}
                                className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1 hover:bg-white/5"
                              >
                                <input
                                  type="checkbox"
                                  checked={selectedRoutes.includes(r.route)}
                                  onChange={() => toggleRoute(r.route)}
                                />
                                <span className="text-white/85">{r.label}</span>
                              </label>
                            ))}
                          </div>
                        ) : null}
                        <button
                          type="button"
                          onClick={() => void handleSavePermission()}
                          className="w-full rounded-full bg-[#efefef] py-2.5 text-xs font-semibold text-[#0b0b0c] hover:bg-white"
                        >
                          Save Access
                        </button>
                      </div>
                      <div className="divide-y divide-white/[0.07] lg:col-span-7">
                        {perms.map((p) => (
                          <div
                            key={p.discord_id}
                            className="flex items-start justify-between gap-4 py-3 text-xs"
                          >
                            <div>
                              <span className="font-mono font-semibold text-white">
                                {p.discord_id}
                              </span>{' '}
                              <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] uppercase text-white/75">
                                {p.role}
                              </span>
                              <div className="mt-1 font-mono text-[11px] text-[#75757d]">
                                {p.allowed_routes.join(', ')}
                              </div>
                            </div>
                            {p.discord_id !== user.discordId ? (
                              <button
                                type="button"
                                onClick={async () => {
                                  await deletePermission(p.discord_id);
                                  await loadAdminData();
                                  notify(`Removed ${p.discord_id}`);
                                }}
                                className="rounded-full p-1.5 text-white/45 hover:bg-white/10 hover:text-white"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : null}

                {/* Tab: Create New Page */}
                {activeTab === 'create' && isFmAdmin ? (
                  <div className="max-w-xl space-y-4 rounded-3xl border border-white/[0.08] bg-[#121214] p-7 text-xs">
                    <h2 className="text-base font-semibold text-white">Create New Page</h2>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={pageTitle}
                        onChange={(e) => setPageTitle(e.target.value)}
                        placeholder="Page Title"
                        className="w-full rounded-full border border-white/[0.06] bg-[#1e1e22] px-4 py-2.5 text-white outline-none"
                      />
                      <input
                        type="text"
                        value={pageSlug}
                        onChange={(e) => setPageSlug(e.target.value)}
                        placeholder="url-slug"
                        className="w-full rounded-full border border-white/[0.06] bg-[#1e1e22] px-4 py-2.5 font-mono text-white outline-none"
                      />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <MonotoneSelect
                        value={pageCategory}
                        onChange={(v) =>
                          setPageCategory(v as 'subfaction' | 'department' | 'custom')
                        }
                        options={[
                          { value: 'subfaction', label: 'Subfaction (/subfactions/...)' },
                          { value: 'department', label: 'Department (/...)' },
                          { value: 'custom', label: 'Custom (/custom/...)' },
                        ]}
                      />
                      <MonotoneSelect
                        value={pageTheme}
                        onChange={(v) => setPageTheme(v)}
                        options={[
                          { value: 'obsidian', label: 'Obsidian' },
                          { value: 'crimson', label: 'Crimson' },
                          { value: 'amber', label: 'Amber' },
                          { value: 'emerald', label: 'Emerald' },
                          { value: 'violet', label: 'Violet' },
                          { value: 'blue', label: 'Blue' },
                          { value: 'nordic', label: 'Nordic' },
                          { value: 'ross', label: 'Legal Parchment' },
                          { value: 'ungoc', label: 'GOC Military' },
                        ]}
                      />
                    </div>
                    <input
                      type="text"
                      value={pageSubtitle}
                      onChange={(e) => setPageSubtitle(e.target.value)}
                      placeholder="Optional motto / subtitle"
                      className="w-full rounded-full border border-white/[0.06] bg-[#1e1e22] px-4 py-2.5 text-white outline-none"
                    />
                    <div className="flex flex-wrap gap-2.5">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/10 bg-[#1e1e22] px-4 py-2 text-white/85 hover:bg-white/10">
                        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                        {pageLogo ? 'Logo Ready' : 'Upload Logo'}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const f = e.target.files?.[0];
                            if (!f) return;
                            setUploading(true);
                            try {
                              setPageLogo(await uploadCmsImage(f, pageSlug || 'new-page'));
                            } finally {
                              setUploading(false);
                            }
                          }}
                        />
                      </label>
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/10 bg-[#1e1e22] px-4 py-2 text-white/85 hover:bg-white/10">
                        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                        {pageHero ? 'Hero Ready' : 'Upload Hero Banner'}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const f = e.target.files?.[0];
                            if (!f) return;
                            setUploading(true);
                            try {
                              setPageHero(await uploadCmsImage(f, pageSlug || 'new-page'));
                            } finally {
                              setUploading(false);
                            }
                          }}
                        />
                      </label>
                    </div>
                    <button
                      type="button"
                      disabled={uploading || !pageTitle.trim() || !pageSlug.trim()}
                      onClick={() => void handleCreatePage()}
                      className="rounded-full bg-[#efefef] px-6 py-2.5 font-semibold text-[#0b0b0c] hover:bg-white disabled:opacity-40"
                    >
                      Create Page
                    </button>
                  </div>
                ) : null}
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
