import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronRight, ExternalLink, Search } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { DepartmentsDropdown } from '../components/DepartmentsDropdown';
import { SubfactionsMenu } from '../components/SubfactionsMenu';
import sidData from '../data/site-directorate.json';

interface BylawClause {
  num: string;
  text: string;
}

interface BylawSection {
  heading: string;
  clauses: BylawClause[];
}

interface BylawArticle {
  title: string;
  sections: BylawSection[];
}

interface GlossaryTerm {
  term: string;
  definition: string;
}

interface SidBylawsData {
  electionBylaws: BylawArticle[];
  directorateBylaws: BylawArticle[];
  glossary: GlossaryTerm[];
}

const DATA = sidData as SidBylawsData;

const CABINET_MEMBERS = [
  {
    title: 'Personnel Director',
    meta: '2nd in Line of Succession · §7',
    summary:
      'Presides over Foundation-aligned departments and subfactions outside Security and Research. May communicate with non-hostile GoIs without FAD approval and audits personnel placement and financial efficiency.',
  },
  {
    title: 'Security Director',
    meta: '3rd in Line of Succession · §8',
    summary:
      'Oversees all Foundation-aligned security departments and subfactions, keycard systems, and Veil preservation with ADC. Authorized to negotiate with hostile GoIs on Foundation grounds under maximum security.',
  },
  {
    title: 'Research Director',
    meta: '4th in Line of Succession · §9',
    summary:
      'Presides over scientific departments and research subfactions, coordinating projects and research contracting. Exempt from the Directorate SCP contact prohibition; requires FAD or SiD approval for non-Foundation contact.',
  },
];

const DIRECT_STAFF = [
  {
    title: 'Directorate Chief of Staff',
    meta: '5th in Line of Succession · §10.01(A)',
    summary:
      'Primary aide to the Site Director. Coordinates event scheduling, site policy completion, and cabinet communications, and may act on the Site Director’s behalf when absent.',
  },
  {
    title: 'Directorate Press Secretary',
    meta: 'Public Relations · §10.01(B)',
    summary:
      'Composes regular press releases informing Site-416 of Directorate initiatives and advises the Site Director on public standing and developing situations.',
  },
  {
    title: 'Directorate Attorney',
    meta: 'Legal Counsel · §10.01(C)',
    summary:
      'Drafts and verifies legal language across Directorate documentation, serves as personal counsel to the Site Director, and may represent other Directorate members.',
  },
];

const SUCCESSION_CHAIN = [
  { step: '01', role: 'Site Director' },
  { step: '02', role: 'Personnel Director' },
  { step: '03', role: 'Security Director' },
  { step: '04', role: 'Research Director' },
  { step: '05', role: 'Chief of Staff' },
  { step: '06', role: 'Emergency Election' },
];

const SIGNATORIES = [
  { name: '“Paragon”', title: 'Administrative Department Command' },
  { name: 'Corvin Greaves', title: 'Elections Committee Chairman [Author]' },
  { name: '“Adytum”', title: 'E5C-1 · Ethics Committee' },
  { name: 'bettieblack', title: 'Site-416 Owner' },
];

type SidTab = 'directorate' | 'election' | 'glossary';

const DISPLAY_FONT = "'Cinzel', Georgia, serif";
const BODY_FONT = "'Lora', Georgia, serif";
const MONO_FONT = "'JetBrains Mono', monospace";

function highlightMatch(text: string, query: string) {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="rounded bg-[#d4be8d]/30 px-0.5 text-[#f7ebd0]">
        {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

export default function SiteDirectoratePage() {
  const { flipTo } = usePageFlip();
  const [activeTab, setActiveTab] = useState<SidTab>('directorate');
  const [activeArtIdx, setActiveArtIdx] = useState(0);
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  // Elastic stretch-and-retract ink bar (same physics as Rho-12)
  const tabRefs = useRef<Record<SidTab, HTMLButtonElement | null>>({
    directorate: null,
    election: null,
    glossary: null,
  });
  const [inkBar, setInkBar] = useState<{ left: number; width: number }>({ left: 0, width: 0 });
  const inkTimerRef = useRef<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Site Directorate (SiD) · Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/ec-official-seal.png';
  }, []);

  useEffect(() => {
    const syncBar = () => {
      const btn = tabRefs.current[activeTab];
      if (btn) setInkBar({ left: btn.offsetLeft, width: btn.offsetWidth });
    };
    syncBar();
    window.addEventListener('resize', syncBar);
    return () => window.removeEventListener('resize', syncBar);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentArticles =
    activeTab === 'election' ? DATA.electionBylaws : DATA.directorateBylaws;

  const activeArticle = currentArticles[activeArtIdx] ?? currentArticles[0];

  const handleSwitchTab = (next: SidTab) => {
    if (next === activeTab) return;
    const prevBtn = tabRefs.current[activeTab];
    const nextBtn = tabRefs.current[next];
    setActiveArtIdx(0);
    setQuery('');
    setExpanded({});
    if (prevBtn && nextBtn) {
      if (inkTimerRef.current) window.clearTimeout(inkTimerRef.current);
      const startLeft = Math.min(prevBtn.offsetLeft, nextBtn.offsetLeft);
      const endRight = Math.max(
        prevBtn.offsetLeft + prevBtn.offsetWidth,
        nextBtn.offsetLeft + nextBtn.offsetWidth
      );
      setInkBar({ left: startLeft, width: endRight - startLeft });
      setActiveTab(next);
      inkTimerRef.current = window.setTimeout(() => {
        setInkBar({ left: nextBtn.offsetLeft, width: nextBtn.offsetWidth });
      }, 210);
    } else {
      setActiveTab(next);
    }
  };

  const toggleSection = (key: string) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || activeTab === 'glossary') return null;
    const hits: Array<{ articleTitle: string; section: BylawSection }> = [];
    for (const art of currentArticles) {
      for (const sec of art.sections) {
        const matchHeading = sec.heading.toLowerCase().includes(q);
        const matchClause = sec.clauses.some(
          (c) => c.num.toLowerCase().includes(q) || c.text.toLowerCase().includes(q)
        );
        if (matchHeading || matchClause) {
          hits.push({ articleTitle: art.title, section: sec });
        }
      }
    }
    return hits;
  }, [query, activeTab, currentArticles]);

  const filteredGlossary = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DATA.glossary;
    return DATA.glossary.filter(
      (g) => g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div
      id="top"
      className="min-h-screen bg-[#08090c] text-white antialiased selection:bg-[#d4be8d]/30 selection:text-white"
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
          <span className="text-[15px] font-bold tracking-tight text-white">Site Directorate</span>
        </button>

        <nav
          aria-label="Site Directorate Navigation"
          className="relative hidden items-center gap-7 rounded-full border border-white/15 bg-[#12141a]/75 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
        >
          <DepartmentsDropdown currentPath="/sid" />
          <SubfactionsMenu currentPath="/sid" />
          <a href="#sid-structure" className="transition-colors hover:text-white">
            Cabinet
          </a>
          <a href="#sid-bylaws" className="transition-colors hover:text-white">
            Bylaws
          </a>
          <a href="#sid-signatories" className="transition-colors hover:text-white">
            Signatories
          </a>
        </nav>

        <div className="flex items-center justify-end gap-3">
          <a
            href="https://docs.google.com/document/d/1FzMhAwK134mLnw3x83di1Z_JbDdO57gs1ZA34Wc33pY/edit?tab=t.0"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#12141a]/75 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15"
          >
            Official Doc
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
            <h1
              className="text-4xl font-semibold tracking-[0.04em] text-white sm:text-6xl"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              Site Directorate <span className="text-[#d4be8d]">(SiD)</span>
            </h1>
            <p
              className="max-w-2xl text-[15.5px] leading-relaxed text-white/75"
              style={{ fontFamily: BODY_FONT }}
            >
              The elected executive office of Site-416, comprising the Site Director, three
              autonomous Cabinet Directors, and Direct Staff. Governed by the Elections Committee
              and Administrative Department Command, and protected in-roleplay by MTF Zulu-9
              “Pax Praetoriana”.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <button
              type="button"
              onClick={() => flipTo('/mtf/zulu-9')}
              className="group relative inline-flex items-center gap-3 border border-[#d4be8d]/30 bg-[#101218] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#f3e3bd] uppercase transition-all duration-200 hover:border-[#d4be8d]/80 hover:bg-[#161922] focus-visible:ring-2 focus-visible:ring-[#d4be8d] focus-visible:outline-none"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -left-px h-2 w-2 border-t border-l border-[#d4be8d] transition-all duration-200 group-hover:h-2.5 group-hover:w-2.5"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-px -bottom-px h-2 w-2 border-r border-b border-[#d4be8d] transition-all duration-200 group-hover:h-2.5 group-hover:w-2.5"
              />
              <span>MTF Zulu-9 Detail</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#d4be8d] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Key Statutory Figures */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 md:grid-cols-4">
          <div className="border-l-2 border-[#d4be8d]/55 pl-4">
            <div className="text-xl font-semibold text-white" style={{ fontFamily: DISPLAY_FONT }}>
              4 Months
            </div>
            <div className="mt-0.5 text-xs text-white/55">Site Director Term (§4.01)</div>
          </div>
          <div className="border-l-2 border-white/20 pl-4">
            <div className="text-xl font-semibold text-white" style={{ fontFamily: DISPLAY_FONT }}>
              600 Messages
            </div>
            <div className="mt-0.5 text-xs text-white/55">Candidacy Minimum · Max 1 Warn</div>
          </div>
          <div className="border-l-2 border-white/20 pl-4">
            <div className="text-xl font-semibold text-white" style={{ fontFamily: DISPLAY_FONT }}>
              3 Cabinet · 3 Staff
            </div>
            <div className="mt-0.5 text-xs text-white/55">300+ Messages Required (§5.05)</div>
          </div>
          <div className="border-l-2 border-white/20 pl-4">
            <div className="text-xl font-semibold text-white" style={{ fontFamily: DISPLAY_FONT }}>
              70% Majority
            </div>
            <div className="mt-0.5 text-xs text-white/55">10-Member Impeachment Panel</div>
          </div>
        </div>
      </section>

      {/* Executive Structure: Cabinet, Direct Staff & Line of Succession */}
      <section
        id="sid-structure"
        className="mx-auto max-w-[1280px] scroll-mt-20 border-b border-white/10 px-6 py-20 sm:px-12"
      >
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
          <div>
            <h2
              className="mb-6 text-2xl font-semibold tracking-[0.04em] text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              Cabinet Members
            </h2>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {CABINET_MEMBERS.map((member) => (
                <div key={member.title} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3
                      className="text-base font-semibold text-white"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {member.title}
                    </h3>
                    <span
                      className="text-xs font-medium text-[#d4be8d]"
                      style={{ fontFamily: MONO_FONT }}
                    >
                      {member.meta}
                    </span>
                  </div>
                  <p
                    className="mt-2 text-[15px] leading-relaxed text-white/70"
                    style={{ fontFamily: BODY_FONT }}
                  >
                    {member.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2
              className="mb-6 text-2xl font-semibold tracking-[0.04em] text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              Direct Staff
            </h2>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {DIRECT_STAFF.map((staff) => (
                <div key={staff.title} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3
                      className="text-base font-semibold text-white"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {staff.title}
                    </h3>
                    <span
                      className="text-xs font-medium text-white/50"
                      style={{ fontFamily: MONO_FONT }}
                    >
                      {staff.meta}
                    </span>
                  </div>
                  <p
                    className="mt-2 text-[15px] leading-relaxed text-white/70"
                    style={{ fontFamily: BODY_FONT }}
                  >
                    {staff.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Line of Succession */}
        <div className="mt-16">
          <h3
            className="mb-5 text-lg font-semibold tracking-[0.04em] text-white"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            Line of Succession
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {SUCCESSION_CHAIN.map((item) => (
              <div
                key={item.step}
                className="border-l-2 border-[#d4be8d]/50 bg-white/[0.02] px-3.5 py-3"
              >
                <div
                  className="text-[11px] font-semibold text-[#d4be8d]"
                  style={{ fontFamily: MONO_FONT }}
                >
                  {item.step}
                </div>
                <div
                  className="mt-1 text-sm font-semibold text-white"
                  style={{ fontFamily: BODY_FONT }}
                >
                  {item.role}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 3-Volume Bylaws & Glossary Reader */}
      <section
        id="sid-bylaws"
        className="mx-auto max-w-[1280px] scroll-mt-20 border-b border-white/10 px-6 py-20 sm:px-12"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2
            className="text-3xl font-semibold tracking-[0.04em] text-white sm:text-4xl"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            {activeTab === 'directorate'
              ? 'Site Directorate Bylaws'
              : activeTab === 'election'
                ? 'Election Bylaws'
                : 'Bylaws Glossary'}
          </h2>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-white/45"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                activeTab === 'glossary' ? 'Filter glossary terms...' : 'Search articles & clauses...'
              }
              className="w-full rounded-full border border-white/15 bg-[#101218] py-2 pr-4 pl-9 text-xs text-white placeholder:text-white/40 focus:border-[#d4be8d]/60 focus:outline-none"
            />
          </div>
        </div>

        {/* Elastic Stretch-and-Retract Ink Bar Tabs */}
        <div className="relative mt-8 flex gap-8 overflow-x-auto border-b border-white/10">
          {(
            [
              { id: 'directorate', label: 'Site Directorate Bylaws' },
              { id: 'election', label: 'Election Bylaws' },
              { id: 'glossary', label: 'Glossary (21)' },
            ] as { id: SidTab; label: string }[]
          ).map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                type="button"
                onClick={() => handleSwitchTab(tab.id)}
                className={`shrink-0 pb-3.5 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                  isActive ? 'text-[#f3e3bd]' : 'text-white/50 hover:text-white/85'
                }`}
                style={{ fontFamily: DISPLAY_FONT }}
              >
                {tab.label}
              </button>
            );
          })}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 h-[2px] bg-[#d4be8d] transition-all duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ left: inkBar.left, width: inkBar.width }}
          />
        </div>

        {activeTab === 'glossary' ? (
          <div className="mt-8 divide-y divide-white/10 border-b border-white/10">
            {filteredGlossary.map((g) => (
              <div key={g.term} className="grid gap-2 py-4 md:grid-cols-12">
                <div
                  className="text-sm font-semibold text-white md:col-span-4"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  {highlightMatch(g.term, query)}
                </div>
                <p
                  className="text-[15px] leading-relaxed text-white/75 md:col-span-8"
                  style={{ fontFamily: BODY_FONT }}
                >
                  {highlightMatch(g.definition, query)}
                </p>
              </div>
            ))}
          </div>
        ) : searchResults ? (
          <div className="mt-8 space-y-6">
            <div className="text-xs text-white/55" style={{ fontFamily: MONO_FONT }}>
              {searchResults.length} matching section{searchResults.length === 1 ? '' : 's'}
            </div>
            {searchResults.length === 0 ? (
              <p className="text-sm text-white/50" style={{ fontFamily: BODY_FONT }}>
                No clauses match “{query}”.
              </p>
            ) : (
              <div className="divide-y divide-white/10 border-y border-white/10">
                {searchResults.map(({ articleTitle, section }) => (
                  <div key={`${articleTitle}-${section.heading}`} className="py-5">
                    <div
                      className="text-xs font-medium text-[#d4be8d]"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {articleTitle}
                    </div>
                    <h3
                      className="mt-1 text-base font-semibold text-white"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {highlightMatch(section.heading, query)}
                    </h3>
                    <div
                      className="mt-3 space-y-3 border-l-2 border-white/15 pl-4 text-[15px] leading-relaxed text-white/75"
                      style={{ fontFamily: BODY_FONT }}
                    >
                      {section.clauses.map((c, idx) => (
                        <div key={idx}>
                          {c.num ? (
                            <span
                              className="mr-2 text-xs font-semibold text-white"
                              style={{ fontFamily: MONO_FONT }}
                            >
                              {highlightMatch(c.num, query)}
                            </span>
                          ) : null}
                          <span className="whitespace-pre-line">{highlightMatch(c.text, query)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="mt-8">
            {/* Structured Executive Article Index Grid */}
            <div className="mb-10 grid grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
              {currentArticles.map((art, idx) => {
                const isActive = idx === activeArtIdx;
                const [numPart, ...rest] = art.title.split(' - ');
                const titlePart = rest.join(' - ') || art.title;
                return (
                  <button
                    key={art.title}
                    type="button"
                    onClick={() => {
                      setActiveArtIdx(idx);
                      setExpanded({});
                    }}
                    className={`group relative flex flex-col items-start justify-between px-4 py-3.5 text-left transition-colors ${
                      isActive
                        ? 'bg-[#14161e] text-white'
                        : 'bg-[#08090c] text-white/60 hover:bg-[#0e1016] hover:text-white'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-[2px] transition-colors ${
                        isActive ? 'bg-[#d4be8d]' : 'bg-transparent group-hover:bg-white/25'
                      }`}
                    />
                    <span
                      className={`text-[10px] font-semibold tracking-[0.18em] uppercase ${
                        isActive ? 'text-[#d4be8d]' : 'text-white/40 group-hover:text-white/60'
                      }`}
                      style={{ fontFamily: MONO_FONT }}
                    >
                      {numPart} · {art.sections.length} §
                    </span>
                    <span
                      className="mt-1 text-[13px] font-semibold leading-snug"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {titlePart}
                    </span>
                  </button>
                );
              })}
            </div>

            {activeArticle ? (
              <div className="divide-y divide-white/10 border-y border-white/10">
                {activeArticle.sections.map((sec) => {
                  const key = `${activeArticle.title}::${sec.heading}`;
                  const isOpen = expanded[key] ?? true;
                  return (
                    <div key={key}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleSection(key)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-white"
                      >
                        <span
                          className="text-base font-semibold text-white"
                          style={{ fontFamily: DISPLAY_FONT }}
                        >
                          {sec.heading}
                        </span>
                        <ChevronRight
                          className={`h-4 w-4 shrink-0 text-white/50 transition-transform duration-200 ${
                            isOpen ? 'rotate-90 text-[#d4be8d]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen ? (
                        <div
                          className="space-y-4 border-l-2 border-[#d4be8d]/35 pb-6 pl-5 text-[15px] leading-relaxed text-white/75"
                          style={{ fontFamily: BODY_FONT }}
                        >
                          {sec.clauses.map((c, idx) => (
                            <div key={idx}>
                              {c.num ? (
                                <span
                                  className="mr-2 text-xs font-semibold text-[#f3e3bd]"
                                  style={{ fontFamily: MONO_FONT }}
                                >
                                  {c.num}
                                </span>
                              ) : null}
                              <span className="whitespace-pre-line">{c.text}</span>
                            </div>
                          ))}
                          {sec.heading.includes('§18') ? (
                            <div className="pt-2">
                              <a
                                href="https://docs.google.com/document/d/1fl7lYkR06b3F2W2DkxTjC2Iq8Q8Y35_gnA0p7OLJ7XU/edit?usp=sharing"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative inline-flex items-center gap-2.5 border border-red-400/35 bg-[#160b0d] px-4 py-2 text-xs font-semibold tracking-[0.06em] text-red-200 transition-all duration-200 hover:border-red-400/80 hover:bg-[#1f0e11]"
                                style={{ fontFamily: MONO_FONT }}
                              >
                                <span
                                  aria-hidden="true"
                                  className="pointer-events-none absolute -top-px -left-px h-1.5 w-1.5 border-t border-l border-red-400"
                                />
                                <span
                                  aria-hidden="true"
                                  className="pointer-events-none absolute -right-px -bottom-px h-1.5 w-1.5 border-r border-b border-red-400"
                                />
                                <span>Site-416 Nuclear Protocols (Level 5 Restricted)</span>
                                <ExternalLink className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                              </a>
                            </div>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>
        )}
      </section>

      {/* Signatories & Publication */}
      <section
        id="sid-signatories"
        className="mx-auto max-w-[1280px] scroll-mt-20 px-6 py-20 sm:px-12"
      >
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h2
            className="text-2xl font-semibold tracking-[0.04em] text-white"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            Signatories of Authorization
          </h2>
          <span className="text-xs text-white/50" style={{ fontFamily: MONO_FONT }}>
            Author: Phantom_Deps · Revised 10/26/2026
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 border-y border-white/10 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {SIGNATORIES.map((sig) => (
            <div key={sig.name}>
              <div
                data-cms-orig-font="true"
                className="text-2xl text-[#f3e3bd]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: 'italic' }}
              >
                {sig.name}
              </div>
              <div className="mt-2 border-t border-white/15 pt-2 text-xs text-white/60">
                {sig.title}
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 py-12">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-6 text-xs text-white/55 sm:flex-row sm:items-center sm:px-12">
          <span>Site Directorate (SiD) · Elections Committee Bylaws</span>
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
