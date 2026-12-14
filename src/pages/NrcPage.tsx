import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, ExternalLink, Search } from 'lucide-react';
import nrcHandbookData from '../data/nrc-handbook.json';
import { usePageFlip } from '../components/DiagonalTransition';

function highlightMatch(text: string, query: string) {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="rounded bg-[#f6c86e]/30 px-0.5 text-[#fde8b8]">
        {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

interface HandbookSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

interface HandbookTab {
  id: string;
  title: string;
  docCode: string;
  sections: HandbookSection[];
}

const HANDBOOK_TABS = nrcHandbookData as HandbookTab[];

interface NrcDivision {
  code: string;
  name: string;
  summary: string;
  applicationUrl: string;
}

const NRC_DIVISIONS: NrcDivision[] = [
  {
    code: 'AEED',
    name: 'Anomalous Entity Engagement Division',
    summary:
      'Works directly with anomalies through observation and logging of anomalous behaviour, interviewing sapient anomalies, addressing containment matters, assessing containment classes, and handling free-roam authorisation.',
    applicationUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSfhTh35WU7HUYYFlyTl2F3ruW5U9tSqn7jBKlCQ0JMDwASYRA/viewform',
  },
  {
    code: 'FID',
    name: 'Financial Division',
    summary:
      'Manages and oversees the site’s finances, ensuring adequate departmental funding, distributing site funds, conducting and reviewing departmental audits and Foundation budgets, and tracking funds of external actors of interest.',
    applicationUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSfWws4mnr7aOiZ0B6pByUP8L472RaEkgyihZEAA6qjB6F_yFg/viewform',
  },
  {
    code: 'HRD',
    name: 'Human Resources Division',
    summary:
      'Ensures the standard of care and treatment of Foundation Personnel is met through protection programs, relations management, welfare checks, and help and guidance initiatives.',
    applicationUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSdcDYARbDV5Hht40r177TS70_RgsSlsAGtr4ITITU_tEQC3Tw/viewform',
  },
  {
    code: 'SOD',
    name: 'Sector Oversight Division',
    summary:
      'Oversees and manages the operational integrity and continuity of physical sectors through surveying, auditing on-site operations, reporting, advising or directing personnel where necessary, and exercising authority over the on-site control room.',
    applicationUrl:
      'https://docs.google.com/forms/d/1Pq_XCUDq44GzXnwG7kO7oEQtwddaQko85tIdfKNuvic/preview',
  },
];

const SIGNATORIES = [
  {
    name: 'TheGloriousMonarch',
    title: 'Regional Overseer',
    font: "'Great Vibes', cursive",
  },
  {
    name: 'Noma-TG',
    title: 'HC-5 · Regional Director',
    font: "'Dancing Script', cursive",
  },
  {
    name: 'ueedhef4',
    title: 'HC-4 · Deputy Regional Director',
    font: "'Caveat', cursive",
  },
  {
    name: 'OMG_MDRLOL',
    title: 'HC-1 · Board President',
    font: "'Dancing Script', cursive",
  },
  {
    name: 'Thy_Clandestine',
    title: 'HR-3 · Sector Chairwoman',
    font: "'Great Vibes', cursive",
  },
  {
    name: 'xqblde',
    title: 'SO MR-3 · Jr. Manager',
    font: "'Caveat', cursive",
  },
];

const COMMAND_TIERS = [
  {
    tier: 'Administrative Council',
    scope: 'Supersedes the Management Board; administers the Nordic Regional Command.',
  },
  {
    tier: 'Management Board (HC)',
    scope: 'Centralized High Command responsible for voting on regional policies.',
  },
  {
    tier: 'Regional Managers (HR)',
    scope: 'Divisional High-Rank leadership overseeing regional operations and policy.',
  },
  {
    tier: 'Site Managers (LR & MR)',
    scope: 'Low-Rank and Middle-Rank divisional officers handling day-to-day administration at Site-416.',
  },
];

export default function NrcPage() {
  const { flipTo } = usePageFlip();
  const [openMenu, setOpenMenu] = useState<'departments' | null>(null);
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right' | null>(null);
  const [query, setQuery] = useState('');
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pillStyle, setPillStyle] = useState({ left: 4, width: 120 });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Nordic Regional Command | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/nrc-logo.png';
  }, []);

  useEffect(() => {
    const el = tabRefs.current[activeTabIdx];
    if (el) {
      setPillStyle({ left: el.offsetLeft, width: el.offsetWidth });
    }
  }, [activeTabIdx, query]);

  const handleSelectTab = (idx: number) => {
    if (idx === activeTabIdx) return;
    setSwipeDir(idx > activeTabIdx ? 'left' : 'right');
    setActiveTabIdx(idx);
  };

  const trimmedQuery = query.trim().toLowerCase();

  const visibleSections = useMemo(() => {
    if (!trimmedQuery) {
      return HANDBOOK_TABS[activeTabIdx].sections.map((sec) => ({
        ...sec,
        tabTitle: HANDBOOK_TABS[activeTabIdx].title,
      }));
    }
    const matches: Array<HandbookSection & { tabTitle: string }> = [];
    for (const tab of HANDBOOK_TABS) {
      for (const sec of tab.sections) {
        const hay = `${sec.heading} ${sec.paragraphs.join(' ')}`.toLowerCase();
        if (hay.includes(trimmedQuery)) {
          matches.push({ ...sec, tabTitle: tab.title });
        }
      }
    }
    return matches;
  }, [activeTabIdx, trimmedQuery]);

  const toggleSection = (id: string) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[#080d0d] text-white antialiased selection:bg-[#3f8a7b]/35 selection:text-white"
    >
      {/* =================================================================
          HERO: FULL-BLEED EXECUTIVE BOARDROOM SHOWCASE
      ================================================================== */}
      <section className="relative h-screen min-h-[680px] w-full bg-[#080d0d]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/nrc-boardroom.jpg"
            alt="Nordic Regional Command Executive Boardroom Session"
            width={1024}
            height={924}
            className="h-full w-full object-cover object-[center_64%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,13,13,0.62) 0%, rgba(8,13,13,0.12) 28%, rgba(8,13,13,0.14) 72%, rgba(8,13,13,0.92) 100%)',
            }}
          />
        </div>

        {/* 3D Perspective-Warped NRC Wordmark Along the Long Axis at the Upper End of the Table */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden select-none"
        >
          <div
            className="absolute top-[44%] left-[59.5%] -translate-x-1/2 -translate-y-1/2"
            style={{ perspective: '760px' }}
          >
            <span
              className="block bg-gradient-to-b from-white/95 via-[#d7ebe6]/75 to-white/25 bg-clip-text text-[15vw] leading-none font-black tracking-[0.02em] text-transparent uppercase drop-shadow-[0_10px_24px_rgba(0,0,0,0.65)] sm:text-[12vw]"
              style={{
                transform: 'rotateX(34deg) rotateZ(-84deg)',
                transformStyle: 'preserve-3d',
              }}
            >
              NRC
            </span>
          </div>
        </div>

        {/* Standard Mathematically Centered 3-Column Navbar */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="/images/nrc-logo.png"
              alt="Nordic Regional Command Seal"
              width={34}
              height={34}
              className="h-8.5 w-8.5 rounded-full object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Nordic Regional Command
            </span>
          </a>

          <nav
            aria-label="Nordic Regional Command Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-[#58b8a4]/20 bg-[#0c1414]/70 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'departments' ? null : 'departments')}
              className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Departments
              <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </button>
            <a href="#nrc-mandate" className="transition-colors hover:text-white">
              Mandate
            </a>
            <a href="#nrc-divisions" className="transition-colors hover:text-white">
              Divisions
            </a>
            <a href="#nrc-handbook" className="transition-colors hover:text-white">
              Handbook
            </a>
            <a href="#nrc-signatories" className="transition-colors hover:text-white">
              Signatories
            </a>

            {openMenu === 'departments' ? (
              <div className="absolute top-full left-1/2 mt-2.5 grid w-[440px] -translate-x-1/2 grid-cols-2 gap-1 rounded-2xl border border-[#58b8a4]/20 bg-[#0b1212]/95 p-2 shadow-2xl backdrop-blur-xl">
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    flipTo('/ec');
                  }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-xs text-white/85 hover:bg-white/10 hover:text-white"
                >
                  Ethics Committee
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    flipTo('/ica');
                  }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-xs text-red-300 hover:bg-white/10 hover:text-red-200"
                >
                  Internal Compliance Authority
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    flipTo('/cdrp');
                  }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-xs text-amber-300 hover:bg-white/10 hover:text-amber-200"
                >
                  Class-D Reform Programme
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    flipTo('/dri');
                  }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-xs text-emerald-300 hover:bg-white/10 hover:text-emerald-200"
                >
                  Develon Research Institute
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    flipTo('/ami');
                  }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-xs text-violet-300 hover:bg-white/10 hover:text-violet-200"
                >
                  Archangel Medical Institute
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    flipTo('/raisa');
                  }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-xs text-[#e8e4d5] hover:bg-white/10 hover:text-white"
                >
                  RAISA
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    flipTo('/ipb');
                  }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-xs text-[#e85d42] hover:bg-white/10 hover:text-[#f3ece1]"
                >
                  Internal Press Bureau
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    flipTo('/ettra');
                  }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-xs text-orange-300 hover:bg-white/10 hover:text-orange-200"
                >
                  ETTRA
                </button>
                <button
                  type="button"
                  onClick={() => setOpenMenu(null)}
                  className="block w-full rounded-xl bg-[#3f8a7b]/25 px-3 py-2 text-left text-xs font-semibold text-[#8cd8c7]"
                >
                  Nordic Regional Command
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    flipTo('/oota');
                  }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-xs text-white/80 hover:bg-white/10 hover:text-white"
                >
                  Office of The Administrator
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    flipTo('/ssf');
                  }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-xs text-blue-300 hover:bg-white/10 hover:text-blue-200"
                >
                  Site Security Force
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    flipTo('/mtf/lambda-88');
                  }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-xs text-amber-300 hover:bg-white/10 hover:text-amber-200"
                >
                  λ-88 “The Bulwark”
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    flipTo('/mtf/zulu-9');
                  }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-xs text-[#d4c5a9] hover:bg-white/10 hover:text-white"
                >
                  Zulu-9 “Pax Praetoriana”
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    flipTo('/et');
                  }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-xs text-yellow-300 hover:bg-white/10 hover:text-yellow-200"
                >
                  Engineering &amp; Technical
                </button>
              </div>
            ) : null}
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/AFy8H6wUrw"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#58b8a4]/20 bg-[#0c1414]/70 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-[#58b8a4]/20 bg-[#0c1414]/70 px-3.5 py-1.5 text-[13px] font-medium text-white/90 backdrop-blur-md sm:flex transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none cursor-pointer"
            >
              <img
                src="/images/ec-official-seal.png"
                alt="Site-416 Seal"
                width={20}
                height={20}
                className="h-5 w-5 object-contain"
              />
              <span>Site-416</span>
            </button>
          </div>
        </header>

        {/* Subtle bottom-center subtitle only (keeps hero pure like AMI / RAISA) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-7 z-20 flex justify-center px-6">
          <p
            className="text-center text-sm tracking-wide text-white/75 italic sm:text-base"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Svalbard · Northern European Regional Administration
          </p>
        </div>
      </section>

      {/* =================================================================
          SECTION 1: EXECUTIVE MANDATE & CHAIRWOMAN PORTRAIT
      ================================================================== */}
      <section
        id="nrc-mandate"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-24 sm:px-12 md:py-28"
      >
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Nordic Regional Command
              </h1>
              <p className="mt-2 text-sm text-[#8cd8c7]">
                Primary Executive Administrative Body · Site-416
              </p>
            </div>

            <div className="space-y-4 text-[15px] leading-relaxed text-white/80">
              <p>
                The Nordic Regional Command, also known as The Nordic Command or the NRC, is an
                administrative body acting as the primary executive authority within Site-416 to
                address day-to-day operations.
              </p>
              <p>
                The Foundation maintains Regional Commands for each sub-region of Earth (such as the
                Southwest U.S. Regional Command) to manage their respective facilities and
                anomalies. The NRC oversees designated European regions, controlling all
                Foundation-owned or supervised points of interest and facilities.
              </p>
              <p className="border-l-2 border-[#f6c86e] pl-4 text-white/92">
                Svalbard, the island hosting Site-416, falls directly under the Nordic Regional
                Command’s jurisdiction.
              </p>
            </div>

            {/* Command Structure — Borderless Ruled Table */}
            <div className="pt-6">
              <div className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#8cd8c7] uppercase">
                Command Architecture
              </div>
              <dl className="divide-y divide-white/10 border-y border-white/10">
                {COMMAND_TIERS.map((item) => (
                  <div
                    key={item.tier}
                    className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="text-sm font-semibold text-[#f6c86e] sm:col-span-4">
                      {item.tier}
                    </dt>
                    <dd className="text-sm leading-relaxed text-white/75 sm:col-span-8">
                      {item.scope}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <figure className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-[#58b8a4]/20 bg-[#0d1515]">
              <img
                src="/images/nrc-chairwoman.jpg"
                alt="Chairwoman J. Winteride of Nordic Regional Command Sector Oversight"
                width={567}
                height={800}
                className="h-auto w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs text-white/55">
              Chairwoman J. Winteride (Sector Oversight, HR) on inspection duty outside the Briefing
              Area.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: FOUR EXECUTIVE DIVISIONS & APPLICATIONS
      ================================================================== */}
      <section
        id="nrc-divisions"
        className="border-t border-white/10 bg-[#0b1111] py-24 md:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-12">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Executive Divisions
            </h2>
            <p className="text-xs font-medium text-[#f6c86e]">
              Personnel may hold membership in up to 2 divisions simultaneously.
            </p>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {NRC_DIVISIONS.map((div) => (
              <div
                key={div.code}
                className="grid grid-cols-1 items-start gap-4 py-8 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-4">
                  <div className="font-mono text-xs font-semibold tracking-wider text-[#f6c86e]">
                    {div.code}
                  </div>
                  <h3 className="mt-1 text-xl font-semibold text-white">{div.name}</h3>
                </div>

                <div className="md:col-span-6">
                  <p className="text-[15px] leading-relaxed text-white/78">{div.summary}</p>
                </div>

                <div className="flex md:col-span-2 md:justify-end">
                  <a
                    href={div.applicationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#58b8a4]/35 bg-[#3f8a7b]/15 px-4 py-2 text-xs font-semibold text-[#9be4d3] transition hover:border-[#f6c86e]/60 hover:bg-[#3f8a7b]/30 hover:text-white"
                  >
                    <span>Apply</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 3: INTERACTIVE 5-TAB EMPLOYEE & DIVISIONAL HANDBOOK
      ================================================================== */}
      <section
        id="nrc-handbook"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-24 sm:px-12 md:py-28"
      >
        <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Employee &amp; Divisional Handbooks
            </h2>
            {!trimmedQuery && HANDBOOK_TABS[activeTabIdx].docCode ? (
              <p className="mt-2 font-mono text-xs text-[#8cd8c7]">
                {HANDBOOK_TABS[activeTabIdx].docCode} · Clearance Level II/NRC
              </p>
            ) : null}
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-white/45"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ranks, duties, protocols..."
              aria-label="Search NRC Handbook"
              className="w-full rounded-full border border-white/15 bg-white/5 py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-white/40 focus:border-[#58b8a4]/60 focus:outline-none"
            />
          </div>
        </div>

        {!trimmedQuery ? (
          <div className="mb-8 overflow-x-auto pb-2">
            <div
              role="tablist"
              aria-label="NRC Handbook Tabs"
              className="relative inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] p-1"
            >
              <div
                aria-hidden="true"
                style={{
                  transform: `translateX(${pillStyle.left - 4}px)`,
                  width: `${pillStyle.width}px`,
                }}
                className="pointer-events-none absolute top-1 bottom-1 left-1 rounded-full bg-[#f6c86e] transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              {HANDBOOK_TABS.map((tab, idx) => {
                const isSelected = idx === activeTabIdx;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectTab(idx)}
                    className={`relative z-10 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none ${
                      isSelected ? 'text-[#080d0d]' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {tab.title}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mb-6 text-xs text-white/60">
            Showing {visibleSections.length} matching section
            {visibleSections.length === 1 ? '' : 's'}
          </div>
        )}

        <div
          key={trimmedQuery ? `search-${trimmedQuery}` : HANDBOOK_TABS[activeTabIdx].id}
          className={`divide-y divide-white/10 border-y border-white/10 ${
            !trimmedQuery
              ? swipeDir === 'left'
                ? 'animate-swipe-left'
                : swipeDir === 'right'
                  ? 'animate-swipe-right'
                  : ''
              : ''
          }`}
        >
          {visibleSections.length === 0 ? (
            <div className="py-10 text-center text-sm text-white/50">
              No sections match “{query}”.
            </div>
          ) : (
            visibleSections.map((sec) => {
              const isOpen = trimmedQuery ? true : Boolean(openSections[sec.id]);
              return (
                <div key={sec.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => toggleSection(sec.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left focus-visible:ring-2 focus-visible:ring-[#f6c86e] focus-visible:outline-none"
                  >
                    <div className="flex items-center gap-3">
                      <ChevronRight
                        className={`h-4 w-4 shrink-0 text-[#58b8a4] transition-transform duration-200 ${
                          isOpen ? 'rotate-90' : ''
                        }`}
                        aria-hidden="true"
                      />
                      <span className="text-[15px] font-medium text-white">
                        {highlightMatch(sec.heading, query)}
                      </span>
                    </div>
                    {trimmedQuery ? (
                      <span className="shrink-0 text-[11px] text-[#8cd8c7]">{sec.tabTitle}</span>
                    ) : null}
                  </button>

                  {isOpen ? (
                    <div className="mt-4 space-y-3 pl-7 text-sm leading-relaxed text-white/75">
                      {sec.paragraphs.map((p, idx) => (
                        <p key={idx}>{highlightMatch(p, query)}</p>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* =================================================================
          SECTION 4: CALLIGRAPHIC SIGNATORIES
      ================================================================== */}
      <section
        id="nrc-signatories"
        className="border-t border-white/10 bg-[#0b1111] py-24 md:py-28"
      >
        <div className="mx-auto max-w-[1100px] px-6 sm:px-12">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Command Signatories
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-12 text-center sm:grid-cols-2 lg:grid-cols-3">
            {SIGNATORIES.map((sig) => (
              <div key={sig.name} className="border-b border-white/10 pb-6">
                <div
                  className="text-3xl text-[#f6c86e]/95 sm:text-4xl"
                  style={{ fontFamily: sig.font }}
                >
                  {sig.name}
                </div>
                <div className="mt-2 text-xs font-medium tracking-wide text-white/60">
                  {sig.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW TO JOIN FOOTER */}
      <footer
        id="nrc-join"
        className="mx-auto max-w-[1400px] border-t border-[#58b8a4]/15 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">How to Join</h2>
            <p className="mt-3 text-sm text-white/60">
              Join the official Nordic Regional Command Discord server for divisional applications,
              handbook updates, and Svalbard regional administration.
            </p>
            <a
              href="https://discord.gg/AFy8H6wUrw"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Join NRC Discord
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div className="border-l-2 border-[#f6c86e]/60 pl-5">
              <h3 className="text-sm font-bold text-white">Divisional Applications</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                Apply directly to AEED, FID, HRD, or SOD using the official application forms above
                or through the NRC Discord server.
              </p>
            </div>
            <div className="border-l-2 border-[#58b8a4]/60 pl-5">
              <h3 className="text-sm font-bold text-white">Dual-Division Membership</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                Personnel are permitted to hold active membership in up to 2 NRC divisions at once
                while advancing through Site Manager (LR/MR) and Regional Manager (HR) ranks.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
