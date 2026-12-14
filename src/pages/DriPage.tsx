import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, ExternalLink, Search } from 'lucide-react';
import driData from '../data/dri-structured.json';
import { usePageFlip } from '../components/DiagonalTransition';

interface DriSubsection {
  id: string;
  heading: string;
  paragraphs: string[];
}

interface DriSection {
  id: string;
  title: string;
  shortTitle: string;
  subsections: DriSubsection[];
}

const SECTIONS = driData as DriSection[];

const DRI_DIVISIONS = [
  {
    num: '01',
    name: 'Develon Research Institute',
    subtitle: 'Primary Scientific Division',
    motto: '“Research is the spark that ignites progress.”',
    description:
      'Dedicated to the study, documentation, and controlled experimentation of anomalous objects, entities, and phenomena under Foundation custody, developing containment protocols grounded in empirical findings.',
  },
  {
    num: '02',
    name: 'Environmental & Infectious Research',
    subtitle: 'EIR · Biohazardous Division',
    motto: 'Anomalous Biological Containment & Analysis',
    description:
      'Specialized research unit focused on studying, analyzing, and safely isolating anomalous biological and infectious threats (maximum 2 Class-D subjects per biohazardous test).',
  },
  {
    num: '03',
    name: 'Develon Security Division',
    subtitle: 'DSD · Protective Force',
    motto: '“We prevent, We defend.”',
    description:
      'Want to be the wall and security for DRI while they pursue their journey of science on-site? Prove yourself and be the bastion of safety you are meant to be. Join Develon Security Division and become one of us, protecting researchers, enforcing containment protocols, and escorting testing operations.',
  },
];

const DRI_RANKS = [
  { rank: 'Overseer of Research', tier: 'Central Command', cap: '1', clearance: 'AC-5', req: 'Appointed' },
  { rank: 'Director of Operations', tier: 'Central Command', cap: '1', clearance: 'AC-5', req: 'Appointed' },
  { rank: 'Assistant Director', tier: 'Central Command', cap: '2', clearance: 'AC-5', req: 'Appointed' },
  { rank: 'Council of Research', tier: 'High Rank', cap: '4', clearance: 'AC-4', req: 'Handpick' },
  { rank: 'Research Executive', tier: 'High Rank', cap: '3', clearance: 'AC-4', req: 'Handpick' },
  { rank: 'Research Manager', tier: 'High Rank', cap: '4', clearance: 'AC-4', req: 'Handpick' },
  { rank: 'Head Researcher', tier: 'Medium Rank', cap: '10', clearance: 'AC-3', req: 'Handpick' },
  { rank: 'Chief Researcher', tier: 'Medium Rank', cap: '20', clearance: 'AC-3', req: '4 days deployed · 7 tests · 2 seminars · 1+ wk on server' },
  { rank: 'Lead Researcher', tier: 'Medium Rank', cap: 'INF', clearance: 'AC-3', req: '2 days deployed · L3/L4 supervised test · 1 seminar · 4 days on server' },
  { rank: 'Senior Researcher', tier: 'Medium Rank', cap: 'INF', clearance: 'AC-2', req: 'Pass the MR application' },
  { rank: 'Researcher', tier: 'Low Rank', cap: 'INF', clearance: 'AC-2', req: '12 hrs deployed · L2 anomaly test supervised by HLR+' },
  { rank: 'Apprentice Researcher', tier: 'Low Rank', cap: 'INF', clearance: 'AC-1', req: '6 hrs deployed · L1 anomaly test supervised by HLR+' },
  { rank: 'Junior Researcher', tier: 'Low Rank', cap: 'INF', clearance: 'AC-1', req: '2 hrs deployed · Watch or assist in a test' },
  { rank: 'Intern', tier: 'Low Rank', cap: 'INF', clearance: 'AC-1', req: 'Pass entry application (cannot self-deploy or test without Command)' },
];

const DRI_SIGNATORIES = [
  { sig: 'Dr. Codly Pollek', font: '"Great Vibes", cursive', role: 'Advisor, Co-Author', handle: 'Codylygaming' },
  { sig: 'Dr. Miya S. Lennox', font: '"Dancing Script", cursive', role: 'Overseer of Research', handle: 'SukizuFox (goober)' },
  { sig: 'LaMamaDeNaza', font: '"Great Vibes", cursive', role: 'Advisor, Author', handle: 'LaMamaDeNaza' },
  { sig: 'Dr. Daniella Song', font: '"Great Vibes", cursive', role: 'Advisor', handle: 'SaphiraAstral' },
  { sig: 'Redacted_wastaken', font: '"Dancing Script", cursive', role: 'Contractor of the DRI Handbook', handle: 'Redacted_wastaken' },
];

function highlightEmerald(text: string, query: string) {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="rounded bg-emerald-400/30 px-0.5 text-emerald-100">
        {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

export default function DriPage() {
  const { flipTo } = usePageFlip();
  const [openMenu, setOpenMenu] = useState<'departments' | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right'>('right');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSubs, setExpandedSubs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    document.title = 'Develon Research Institute | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = './images/dri-logo.png';
    window.scrollTo(0, 0);
  }, []);

  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  useEffect(() => {
    const updatePill = () => {
      const btn = tabRefs.current[activeIdx];
      if (btn && tabListRef.current) {
        setPillStyle({ left: btn.offsetLeft, width: btn.offsetWidth });
      }
    };
    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [activeIdx]);

  const handleSelectSection = (idx: number) => {
    if (idx === activeIdx) return;
    setSwipeDir(idx > activeIdx ? 'right' : 'left');
    setActiveIdx(idx);
  };

  const toggleSub = (key: string) => {
    setExpandedSubs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!trimmedQuery) return null;
    const matches: { section: DriSection; sub: DriSubsection }[] = [];
    for (const sec of SECTIONS) {
      for (const sub of sec.subsections) {
        if (
          sec.title.toLowerCase().includes(trimmedQuery) ||
          sub.heading.toLowerCase().includes(trimmedQuery) ||
          sub.paragraphs.some((p) => p.toLowerCase().includes(trimmedQuery))
        ) {
          matches.push({ section: sec, sub });
        }
      }
    }
    return matches;
  }, [trimmedQuery]);

  const activeSection = SECTIONS[activeIdx];

  return (
    <div id="top" className="min-h-screen bg-[#060c08] text-white">
      {/* FULL-BLEED CLINICAL SAGE-EMERALD HERO */}
      <section className="relative h-screen min-h-[700px] w-full overflow-hidden">
        <img
          src="./images/dri-hero-clean.jpg"
          alt="Develon Research Institute Containment Operations"
          width={1024}
          height={481}
          className="absolute inset-0 h-full w-full object-cover object-center [filter:brightness(0.56)_contrast(1.15)_saturate(0.95)]"
        />

        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(74,222,128,0.12),transparent_60%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#060c08]/85 via-transparent to-[#060c08]"
          aria-hidden="true"
        />

        {/* Monumental Display Title */}
        <div
          className="pointer-events-none absolute inset-x-0 top-[14%] z-10 flex flex-col items-center px-4 text-center select-none"
          aria-hidden="true"
        >
          <h1 className="font-sans text-[clamp(96px,20vw,285px)] font-extrabold leading-[0.84] tracking-[0.04em] bg-gradient-to-b from-emerald-100/90 via-emerald-300/45 to-emerald-600/10 bg-clip-text text-transparent">
            DRI
          </h1>
          <p
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
            className="mt-4 text-xl italic tracking-wide text-emerald-100/90 sm:text-2xl"
          >
            “Research is the spark that ignites progress.”
          </p>
        </div>

        {/* CENTERED FLOATING EMERALD-TINTED GLASS PILL NAVBAR */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="./images/dri-logo.png"
              alt="Develon Research Institute Official Logo"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Develon Research Institute
            </span>
          </a>

          <nav
            aria-label="DRI Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-emerald-200/15 bg-[#0e1f14]/65 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'departments' ? null : 'departments')}
              className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Departments
              <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </button>
            <a href="#dri-divisions" className="transition-colors hover:text-white">
              Divisions
            </a>
            <a href="#dri-ranks" className="transition-colors hover:text-white">
              Ranks
            </a>
            <a href="#dri-handbook" className="transition-colors hover:text-white">
              Handbook
            </a>
            <a href="#dri-signatories" className="transition-colors hover:text-white">
              Signatories
            </a>

            {openMenu === 'departments' ? (
              <div className="absolute top-full left-1/2 mt-2.5 grid w-[440px] -translate-x-1/2 grid-cols-2 gap-1 rounded-2xl border border-emerald-200/15 bg-[#09140d]/95 p-2 shadow-2xl backdrop-blur-xl">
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
                  onClick={() => setOpenMenu(null)}
                  className="block w-full rounded-xl bg-emerald-500/15 px-3 py-2 text-left text-xs font-semibold text-emerald-200"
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
                  onClick={() => {
                    setOpenMenu(null);
                    flipTo('/nrc');
                  }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-xs text-[#8cd8c7] hover:bg-white/10 hover:text-[#b2ece0]"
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
              href="https://discord.gg/RdqeHFAZTE"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/15 bg-[#0e1f14]/65 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="flex items-center gap-2 rounded-full border border-emerald-200/15 bg-[#0e1f14]/65 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              <img
                src="./images/ec-official-seal.png"
                alt="Site-416 Official Logo"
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
      </section>

      {/* OFFICIAL MISSION & TEAM SHOWCASE */}
      <section className="mx-auto max-w-[1400px] px-6 py-20 sm:px-12">
        <div className="grid gap-10 border-b border-emerald-200/10 pb-12 lg:grid-cols-[1fr_1.45fr] lg:items-start">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Transparency &amp; Innovation
            </h2>
            <p className="mt-3 text-xs text-emerald-300/80">
              Revised 09/21/2025 · Managed by DRI High Command
            </p>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-white/75">
            <p>
              At the <strong className="text-white">Develon Research Institute</strong>, we believe
              that development will thrive when wisdom is free from the grip of prejudice and
              rankings. Too many research institutions have been impaired by outdated social
              hierarchies that serve egos instead of humankind. We are different. Here, transparency
              and innovation come first.
            </p>
            <p>
              Our team is dedicated to the study, documentation, and understanding of anomalous
              objects, entities, and phenomena, working to unlock discoveries that can change the
              world. Join us, and be part of a movement that puts science and humanity above all
              else. <strong className="text-emerald-300">The future starts here. Let’s move forward, together.</strong>
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <article className="group">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b150e]">
              <img
                src="./images/dri-team-clean.jpg"
                alt="Develon Research Institute Personnel"
                width={1024}
                height={335}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-white">DRI Research Directorate</h3>
            <p className="mt-1 text-xs text-white/60">
              Researchers, Lead Investigators, and Develon Security personnel assembled on Site-416
            </p>
          </article>

          <article className="group">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b150e]">
              <img
                src="./images/dri-hero-clean.jpg"
                alt="Develon Security Division Containment Gate"
                width={1024}
                height={481}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-white">
              Develon Security Division (DSD)
            </h3>
            <p className="mt-1 text-xs text-white/60">
              “We prevent, We defend.” Protective detail securing testing chambers and containment gates
            </p>
          </article>
        </div>
      </section>

      {/* THREE DRI DIVISIONS */}
      <section id="dri-divisions" className="mx-auto max-w-[1400px] px-6 py-16 sm:px-12">
        <div className="border-b border-emerald-200/10 pb-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Divisions</h2>
        </div>

        <div className="divide-y divide-white/10">
          {DRI_DIVISIONS.map((div) => (
            <div
              key={div.num}
              className="grid gap-6 py-9 lg:grid-cols-[70px_280px_1fr] lg:items-start"
            >
              <span className="text-2xl font-extrabold text-emerald-400/70 tabular-nums">
                {div.num}
              </span>
              <div>
                <h3 className="text-xl font-bold text-white">{div.name}</h3>
                <p className="mt-1 text-xs font-medium text-emerald-300/75">{div.subtitle}</p>
                <p className="mt-1.5 text-xs italic text-white/50">{div.motto}</p>
              </div>
              <p className="text-sm leading-relaxed text-white/75">{div.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COMPLETE 14-RANK STRUCTURE & PROMOTION REQUIREMENTS */}
      <section id="dri-ranks" className="mx-auto max-w-[1400px] px-6 py-16 sm:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-emerald-200/10 pb-8 md:flex-row md:items-end">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Rank Structure &amp; Clearances
          </h2>
          <p className="text-xs text-white/55">
            Access Clearances AC-1 through AC-5 · One test per promotion
          </p>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="border-b border-white/10 text-[11px] text-white/45 uppercase">
              <tr>
                <th className="py-3.5 pr-4">Rank</th>
                <th className="py-3.5 pr-4">Tier</th>
                <th className="py-3.5 pr-4">Cap</th>
                <th className="py-3.5 pr-4">Clearance</th>
                <th className="py-3.5">Promotion Requirement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {DRI_RANKS.map((r) => (
                <tr key={r.rank} className="hover:bg-white/[0.02]">
                  <td className="py-3 pr-4 font-medium text-white">{r.rank}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={
                        r.tier === 'Central Command'
                          ? 'font-semibold text-emerald-300'
                          : r.tier === 'High Rank'
                            ? 'font-semibold text-teal-300'
                            : r.tier === 'Medium Rank'
                              ? 'text-sky-300'
                              : 'text-white/60'
                      }
                    >
                      {r.tier}
                    </span>
                  </td>
                  <td className="py-3 pr-4 tabular-nums text-white/75">{r.cap}</td>
                  <td className="py-3 pr-4 font-mono text-emerald-200">{r.clearance}</td>
                  <td className="py-3 text-white/65">{r.req}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* DRI HANDBOOK: SEARCHABLE + HIGHLIGHTED + SWIPEABLE + COLLAPSIBLE */}
      <section id="dri-handbook" className="mx-auto max-w-[1400px] border-t border-white/10 px-6 py-16 sm:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-emerald-200/10 pb-8 md:flex-row md:items-end">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            DRI Department Handbook
          </h2>

          <div className="relative w-full md:w-80">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-white/45"
              aria-hidden="true"
            />
            <label htmlFor="dri-search" className="sr-only">
              Search DRI Handbook sections and protocols
            </label>
            <input
              id="dri-search"
              type="search"
              autoComplete="off"
              spellCheck={false}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search testing, cross-testing, breach…"
              className="w-full rounded-full border border-emerald-200/15 bg-white/[0.04] py-2.5 pr-4 pl-10 text-xs text-white placeholder:text-white/40 focus:border-emerald-400/50 focus:outline-none"
            />
          </div>
        </div>

        {!trimmedQuery ? (
          <div className="mt-6 overflow-x-auto pb-2">
            <div
              ref={tabListRef}
              role="tablist"
              aria-label="DRI Handbook Sections"
              className="relative inline-flex items-center gap-1 rounded-full border border-emerald-200/10 bg-white/[0.03] p-1"
            >
              <span
                aria-hidden="true"
                style={{
                  transform: `translateX(${pillStyle.left - 4}px)`,
                  width: `${pillStyle.width}px`,
                }}
                className="pointer-events-none absolute top-1 bottom-1 left-1 rounded-full bg-emerald-400 transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />

              {SECTIONS.map((sec, idx) => {
                const selected = idx === activeIdx;
                return (
                  <button
                    key={sec.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSelectSection(idx)}
                    className={`relative z-10 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none ${
                      selected ? 'text-[#06120a]' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {sec.id}. {sec.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {searchResults ? (
          <div className="mt-8 space-y-4">
            <p className="text-xs text-white/55 tabular-nums">
              {searchResults.length} matching sections for “{searchQuery}”
            </p>
            {searchResults.length === 0 ? (
              <p className="py-10 text-sm text-white/50">No sections matched “{searchQuery}”.</p>
            ) : (
              <div className="divide-y divide-white/10">
                {searchResults.map(({ section, sub }) => (
                  <div key={`${section.id}-${sub.id}`} className="py-5 space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-[11px] font-semibold text-emerald-400 uppercase">
                        Section {section.id}
                      </span>
                      <h3 className="text-sm font-bold text-white">
                        {highlightEmerald(sub.heading, searchQuery)}
                      </h3>
                    </div>
                    {sub.paragraphs.map((p, i) => (
                      <p key={i} className="max-w-4xl text-sm leading-relaxed text-white/70">
                        {highlightEmerald(p, searchQuery)}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : activeSection ? (
          <div
            key={activeSection.id}
            className={`mt-8 overflow-hidden ${
              swipeDir === 'right' ? 'animate-swipe-right' : 'animate-swipe-left'
            }`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4">
              <h3 className="text-2xl font-bold text-white">{activeSection.title}</h3>
              <span className="text-xs text-white/45 tabular-nums">
                {activeSection.subsections.length} subsections
              </span>
            </div>

            <div className="divide-y divide-white/10">
              {activeSection.subsections.map((sub) => {
                const key = `${activeSection.id}-${sub.id}`;
                const isOpen = !!expandedSubs[key];
                return (
                  <div key={key}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleSub(key)}
                      className="flex w-full items-center gap-3 py-4 text-left transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                    >
                      <ChevronRight
                        className={`h-4 w-4 shrink-0 text-emerald-400/70 transition-transform duration-200 ${
                          isOpen ? 'rotate-90 text-emerald-300' : ''
                        }`}
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold text-white">{sub.heading}</span>
                    </button>
                    {isOpen ? (
                      <div className="space-y-2.5 pb-5 pl-7 pr-4">
                        {sub.paragraphs.map((p, i) => (
                          <p key={i} className="max-w-4xl text-sm leading-relaxed text-white/70">
                            {p}
                          </p>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}
      </section>

      {/* OFFICIAL DRI HANDBOOK SIGNATURES PLAQUE */}
      <footer
        id="dri-signatories"
        className="mx-auto max-w-[1400px] border-t border-emerald-200/10 px-6 py-20 sm:px-12"
      >
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white">Signatures</h2>
          <p className="mt-2 text-xs text-white/50">
            Develon Research Institute Department Handbook · Revised 09/21/2025
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-x-12 gap-y-12 text-center sm:grid-cols-2">
          {DRI_SIGNATORIES.map((s) => (
            <div key={s.sig}>
              <p style={{ fontFamily: s.font }} className="text-3xl text-white/95">
                {s.sig}
              </p>
              <div className="mx-auto mt-2 h-px w-56 bg-white/25" />
              <p className="mt-2 text-xs font-medium text-emerald-200/80">{s.role}</p>
              <p translate="no" className="mt-0.5 text-xs text-white/60">
                {s.handle}
              </p>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}
