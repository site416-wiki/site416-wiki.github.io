import { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { DepartmentsDropdown } from '../components/DepartmentsDropdown';
import { SubfactionsMenu } from '../components/SubfactionsMenu';
import paStoreData from '../data/pa-store.json';

interface PublicRank {
  rank: string;
  note: string | null;
  price: number;
  itemId: string;
  displayName: string;
}

interface PublicTeam {
  code: string;
  name: string;
  ranks: PublicRank[];
}

interface StoreItem {
  name: string;
  price: number;
  itemId: string;
}

interface PaStore {
  teams: PublicTeam[];
  teamCoordinator: {
    rank: string;
    prefix: string;
    price: number;
    itemId: string;
    displayName: string;
  };
  items: StoreItem[];
}

const STORE = paStoreData as PaStore;

const RANK_PROGRESSION = [
  { num: 'Rank 0', req: '0 RC · Available to all registered public players' },
  { num: 'Rank 1', req: '4 RC' },
  { num: 'Rank 2', req: '10 RC' },
  { num: 'Rank 3', req: '20 RC' },
  { num: 'Rank 4', req: '50 RC' },
  { num: 'Rank 5', req: '80 RC + Specialist Accreditation from Training' },
  { num: 'Rank 6', req: '60 RC' },
  { num: 'Rank 7', req: '40 RC + Faction Vouch from Leading Personnel' },
];

const CREDIT_RULES = [
  {
    title: 'Earning Roleplay Credits',
    body: 'Create quality roleplay logs under the SITE-RECORDS section in Public Affairs to be rewarded with Roleplay Credits. Leading Personnel+ can also award credits for standout roleplay.',
  },
  {
    title: 'Cumulative Public Ranks',
    body: 'Public team ranks are strictly cumulative: you must purchase every previous rank before unlocking the next. Do not run /use on Ranks or Team Coordinator; keep them in your inventory.',
  },
  {
    title: 'Items & Morph Requests',
    body: 'Use /use for one-off in-game items (valid once per 24 hours, startergeared once). For any public rank above Rank 0, attach a full Discord screenshot showing your bot inventory with all previous ranks.',
  },
];

export default function PublicAffairsPage() {
  const { flipTo } = usePageFlip();
  const [selectedCode, setSelectedCode] = useState<string>(STORE.teams[0]?.code ?? 'Nu7');
  const [query, setQuery] = useState('');

  // Elastic stretch-and-retract ink bar (same physics as Rho-12)
  const teamTabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [inkBar, setInkBar] = useState<{ left: number; width: number }>({ left: 0, width: 0 });
  const inkTimerRef = useRef<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Public Teams & Roleplay Credits · Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/ec-official-seal.png';
  }, []);

  useEffect(() => {
    if (query.trim()) return;
    const syncBar = () => {
      const btn = teamTabRefs.current[selectedCode];
      if (btn) setInkBar({ left: btn.offsetLeft, width: btn.offsetWidth });
    };
    syncBar();
    window.addEventListener('resize', syncBar);
    return () => window.removeEventListener('resize', syncBar);
    // Only sync on mount, search-clear & resize so selectTeam controls the stretch-then-retract animation
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Boolean(query.trim())]);

  const selectTeam = (nextCode: string) => {
    if (nextCode === selectedCode) return;
    const prevBtn = teamTabRefs.current[selectedCode];
    const nextBtn = teamTabRefs.current[nextCode];
    if (prevBtn && nextBtn) {
      if (inkTimerRef.current) window.clearTimeout(inkTimerRef.current);
      const startLeft = Math.min(prevBtn.offsetLeft, nextBtn.offsetLeft);
      const endRight = Math.max(
        prevBtn.offsetLeft + prevBtn.offsetWidth,
        nextBtn.offsetLeft + nextBtn.offsetWidth
      );
      setInkBar({ left: startLeft, width: endRight - startLeft });
      setSelectedCode(nextCode);
      inkTimerRef.current = window.setTimeout(() => {
        setInkBar({ left: nextBtn.offsetLeft, width: nextBtn.offsetWidth });
      }, 210);
    } else {
      setSelectedCode(nextCode);
    }
  };

  const activeTeam = STORE.teams.find((t) => t.code === selectedCode) ?? STORE.teams[0];

  const searchHits = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    const rankHits: Array<{ team: string; code: string; rank: PublicRank }> = [];
    for (const t of STORE.teams) {
      for (const r of t.ranks) {
        if (
          t.name.toLowerCase().includes(q) ||
          t.code.toLowerCase().includes(q) ||
          r.rank.toLowerCase().includes(q) ||
          r.displayName.toLowerCase().includes(q) ||
          (r.note && r.note.toLowerCase().includes(q))
        ) {
          rankHits.push({ team: t.name, code: t.code, rank: r });
        }
      }
    }
    const itemHits = STORE.items.filter((it) => it.name.toLowerCase().includes(q));
    return { rankHits, itemHits };
  }, [query]);

  return (
    <div
      id="top"
      className="min-h-screen bg-[#08090c] text-white antialiased selection:bg-white/20 selection:text-white"
    >
      {/* Standard Mathematically Centered 3-Column Navbar */}
      <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
        <button
          type="button"
          onClick={() => flipTo('/')}
          className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
        >
          <img
            src="/images/ec-official-seal.png"
            alt="Site-416 Official Seal"
            width={34}
            height={34}
            className="h-8.5 w-8.5 object-contain"
          />
          <span className="text-[15px] font-bold tracking-tight text-white">Public Affairs</span>
        </button>

        <nav
          aria-label="Public Affairs Navigation"
          className="relative hidden items-center gap-7 rounded-full border border-white/15 bg-[#12141a]/75 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
        >
          <DepartmentsDropdown currentPath="/pa" />
          <SubfactionsMenu currentPath="/pa" />
          <a href="#pa-credits" className="transition-colors hover:text-white">
            Credits
          </a>
          <a href="#pa-store" className="transition-colors hover:text-white">
            Store &amp; Ranks
          </a>
        </nav>

        <div className="flex items-center justify-end gap-3">
          <a
            href="https://seen-khaan-cb4.notion.site/Roleplay-Credits-for-Players-3983e6467b0c80498e4ac5c313b6f6b4"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#12141a]/75 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15"
          >
            Notion Wiki
            <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => flipTo('/')}
            className="flex items-center gap-2 rounded-full border border-white/15 bg-[#12141a]/75 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15"
          >
            <img
              src="/images/ec-official-seal.png"
              alt="Site-416"
              width={26}
              height={26}
              className="h-6.5 w-6.5 rounded-full object-contain"
            />
            <span translate="no" className="text-[13px] font-bold tracking-tight text-white">
              Site-416
            </span>
          </button>
        </div>
      </header>

      {/* Editorial Header */}
      <section className="mx-auto max-w-[1280px] border-b border-white/10 px-6 pt-20 pb-16 sm:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-8">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Public Teams &amp; Roleplay Credits
            </h1>
            <p className="max-w-2xl text-[15px] leading-relaxed text-white/75">
              Public Affairs Roleplay Credit system for Site-416 public teams. Earn credits by
              publishing quality logs in SITE-RECORDS and redeem them for cumulative public team
              ranks, Team Coordinator access, or one-off in-game items.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <a
              href="https://docs.google.com/spreadsheets/d/1SN2Q1tQI7J6YMW-qqs-7SdOUDxhnqDuiinR8ilSdnqU/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              <span>Official Store Sheet</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Roleplay Credit System & Progression */}
      <section
        id="pa-credits"
        className="mx-auto max-w-[1280px] scroll-mt-20 border-b border-white/10 px-6 py-20 sm:px-12"
      >
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-14 md:grid-cols-3">
          {CREDIT_RULES.map((rule) => (
            <div key={rule.title} className="border-l-2 border-white/20 pl-5">
              <h2 className="text-base font-semibold text-white">{rule.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{rule.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="mb-5 text-xl font-semibold tracking-tight text-white">
              Cumulative Rank Progression
            </h2>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {RANK_PROGRESSION.map((row) => (
                <div
                  key={row.num}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                >
                  <span
                    className="font-semibold text-white"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {row.num}
                  </span>
                  <span className="text-white/70">{row.req}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="mb-5 text-xl font-semibold tracking-tight text-white">
              Team Coordinator (TC)
            </h2>
            <div className="space-y-3 border-l-2 border-white/25 pl-5 text-sm leading-relaxed text-white/70">
              <p>
                Team Coordinators coordinate action and roleplay on public teams. They do not hold
                additional moderation or command authority. Maximum of{' '}
                <strong className="text-white">2 Team Coordinators per team</strong>.
              </p>
              <p>
                <strong className="text-white">Team Coordinator:</strong>{' '}
                {STORE.teamCoordinator.price} RC (can also be assigned by faction members and
                staff).
              </p>
              <p>
                <strong className="text-white">Senior Team Coordinator:</strong> 60 RC per team,
                recognized via Discord role or database.
              </p>
              <p className="text-xs text-white/50">
                Keep Team Coordinator and Rank items in your inventory. Do not run /use on them.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Public Team Ranks & One-Off Store */}
      <section
        id="pa-store"
        className="mx-auto max-w-[1280px] scroll-mt-20 px-6 py-20 sm:px-12"
      >
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Public Team Ranks &amp; Store
            </h2>
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-white/45"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search teams, ranks, items..."
              className="w-full rounded-full border border-white/15 bg-[#101218] py-2 pr-4 pl-9 text-xs text-white placeholder:text-white/40 focus:border-white/40 focus:outline-none"
            />
          </div>
        </div>

        {searchHits ? (
          <div className="mt-8 space-y-10">
            {searchHits.rankHits.length === 0 && searchHits.itemHits.length === 0 ? (
              <p className="text-sm text-white/50">No ranks or items match “{query}”.</p>
            ) : null}

            {searchHits.rankHits.length > 0 ? (
              <div>
                <h3 className="mb-4 text-sm font-semibold text-white/75">
                  Matching Ranks ({searchHits.rankHits.length})
                </h3>
                <div className="divide-y divide-white/10 border-y border-white/10">
                  {searchHits.rankHits.map(({ team, rank }) => (
                    <div
                      key={rank.itemId}
                      className="grid grid-cols-1 items-center gap-2 py-3.5 sm:grid-cols-12"
                    >
                      <div className="text-sm font-semibold text-white sm:col-span-4">
                        {rank.displayName}
                      </div>
                      <div className="text-xs text-white/55 sm:col-span-5">
                        {team}
                        {rank.note ? ` · ${rank.note}` : ''}
                      </div>
                      <div
                        className="text-xs font-semibold text-white sm:col-span-3 sm:text-right"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {rank.price} RC
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {searchHits.itemHits.length > 0 ? (
              <div>
                <h3 className="mb-4 text-sm font-semibold text-white/75">
                  Matching One-Off Items ({searchHits.itemHits.length})
                </h3>
                <div className="divide-y divide-white/10 border-y border-white/10">
                  {searchHits.itemHits.map((it) => (
                    <div
                      key={it.itemId}
                      className="flex items-center justify-between py-3.5 text-sm"
                    >
                      <span className="font-semibold text-white">{it.name}</span>
                      <span
                        className="text-xs font-semibold text-white/80"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {it.price} RC
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        ) : (
          <div className="mt-8 space-y-12">
            {/* Team Selector Elastic Ink Bar */}
            <div className="relative flex gap-6 overflow-x-auto border-b border-white/10">
              {STORE.teams.map((t) => {
                const isActive = t.code === selectedCode;
                return (
                  <button
                    key={t.code}
                    ref={(el) => {
                      teamTabRefs.current[t.code] = el;
                    }}
                    type="button"
                    onClick={() => selectTeam(t.code)}
                    className={`shrink-0 pb-3 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                      isActive ? 'text-white' : 'text-white/45 hover:text-white/80'
                    }`}
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {t.code}
                  </button>
                );
              })}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 h-[2px] bg-white transition-all duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ left: inkBar.left, width: inkBar.width }}
              />
            </div>

            {/* Selected Team Ranks Table */}
            {activeTeam ? (
              <div>
                <h3 className="mb-5 text-xl font-semibold text-white">{activeTeam.name}</h3>
                <div className="divide-y divide-white/10 border-y border-white/10">
                  {activeTeam.ranks.map((r, idx) => (
                    <div
                      key={r.itemId}
                      className="grid grid-cols-1 items-center gap-2 py-4 sm:grid-cols-12"
                    >
                      <div className="sm:col-span-4">
                        <div className="text-[15px] font-semibold text-white">{r.rank}</div>
                        {r.note ? (
                          <div className="mt-0.5 text-xs text-white/50">{r.note}</div>
                        ) : null}
                      </div>
                      <div
                        className="text-xs text-white/65 sm:col-span-4"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {r.displayName}
                      </div>
                      <div className="text-xs text-white/45 sm:col-span-2">Rank {idx}</div>
                      <div
                        className="text-xs font-semibold text-white sm:col-span-2 sm:text-right"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {r.price} RC
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {/* One-Off In-Game Items */}
            <div className="border-t border-white/10 pt-12">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-semibold text-white">One-Off In-Game Items</h3>
                <span className="text-xs text-white/50">
                  Redeem via /use · Valid once per 24 hours · Startergeared once
                </span>
              </div>
              <div className="grid grid-cols-1 gap-x-10 divide-y divide-white/10 border-y border-white/10 sm:grid-cols-2">
                {STORE.items.map((item) => (
                  <div
                    key={item.itemId}
                    className="flex items-center justify-between py-3.5 text-sm"
                  >
                    <span className="font-semibold text-white">{item.name}</span>
                    <span
                      className="text-xs font-semibold text-white/80"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {item.price} RC
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      <footer className="border-t border-white/10 py-12">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-6 text-xs text-white/55 sm:flex-row sm:items-center sm:px-12">
          <span>Public Affairs · Roleplay Credits &amp; Public Team Store</span>
          <button
            type="button"
            onClick={() => flipTo('/')}
            className="text-white/75 transition hover:text-white"
          >
            Back to Site-416 Hub
          </button>
        </div>
      </footer>
    </div>
  );
}
