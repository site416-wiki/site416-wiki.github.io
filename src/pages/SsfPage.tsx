import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronRight, ExternalLink, Search } from 'lucide-react';
import ssfHandbooksData from '../data/ssf-handbooks.json';
import { usePageFlip } from '../components/DiagonalTransition';

function highlightMatch(text: string, query: string) {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="rounded bg-blue-400/30 px-0.5 text-blue-100">
        {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

interface ManualSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

interface SsfManual {
  id: string;
  title: string;
  sections: ManualSection[];
}

const SSF_MANUALS = ssfHandbooksData as SsfManual[];

const MAIN_OBJECTIVES = [
  'Guarding the CDC (Class-D Containment Zone) as the primary objective.',
  'Patrolling the Light Containment Zone (LCZ) on a regular schedule.',
  'Escorting non-faction personnel and researchers across Site-416.',
  'Participating in personnel evacuations during lockdowns, raids, riots, and anomaly attacks.',
  'Engaging in active combat against hostile subfactions and teams within Site-416.',
  'Ensuring the ongoing security and operational safety of Site-416.',
  'Serving as the frontline defense in site incidents while remaining accessible for new players.',
];

interface VisualDivision {
  name: string;
  joinMethod: string;
  leader: string;
  coLeader?: string;
  summary: string;
  img: string;
  imgAlt: string;
  subpagePath?: string;
}

const VISUAL_DIVISIONS: VisualDivision[] = [
  {
    name: 'Primary Security Division',
    joinMethod: 'Basic Training',
    leader: 'Commander, MSG_Bubix',
    coLeader: 'Colonel, Enzogam',
    summary:
      'Maintains Class-D Containment in a secure, unbreachable state while patrolling the facility, responding to emergencies, and handling threats or breaches as the main defense force of Site-416.',
    img: '/images/ssf-primary.jpg',
    imgAlt: 'Site Security Force Primary Division Officers',
  },
  {
    name: 'Heavy Specialists',
    joinMethod: 'Tryout',
    leader: 'Captain, Rokki_b1',
    coLeader: 'First Lieutenant, hristrh · Officer, Isaacorsmthhaha',
    summary:
      'Equipped with heavy, large-scale weapons to hold the line against large hostile groups, riots, and severe containment breaches.',
    img: '/images/ssf-hs.jpg',
    imgAlt: 'Site Security Force Heavy Specialists Lineup',
  },
  {
    name: 'Combat Medics',
    joinMethod: 'Application (Private+)',
    leader: 'Captain, ThebackflippinturtIe',
    coLeader: 'First Lieutenant, megamanug2011 · Junior Officer, alt1Lucas3432542',
    summary:
      'Responsible for treating injured personnel on-site and during live combat operations, providing frontline medical care from minor wounds to critical emergencies.',
    img: '/images/ssf-cm.jpg',
    imgAlt: 'Site Security Force Combat Medics',
  },
  {
    name: 'Military Police',
    joinMethod: 'Application (Sergeant First Class+)',
    leader: 'Commander, MSG_Bubix',
    coLeader: 'Colonel, Enzogam',
    summary:
      'Serves as internal law enforcement within SSF both in-game and out, handling warnings, strikes, bans, handbook violations, and operational oversight.',
    img: '/images/ssf-mp.jpg',
    imgAlt: 'Site Security Force Military Police',
    subpagePath: '/ssf/mp',
  },
];

const TEXT_DIVISIONS = [
  {
    name: 'Biohazard Containment Division',
    joinMethod: 'Application (Private+)',
    leader: 'Captain, ClassifiedOperators',
    coLeader: 'Second Lieutenant, Sousoulache',
    summary:
      'Primarily tasked with guarding and operating the Biohazard Zone (BHZ) checkpoint and escorting tests involving anomalies contained within.',
  },
  {
    name: 'External Guarding Division',
    joinMethod: 'Application (Lance Corporal+) + Combat Evaluation',
    leader: 'Commander, MSG_Bubix',
    summary:
      'Counterpart to the internal Security Division, securing external Foundation property around Gate A, surveilling neutral territory outside the facility, and intercepting suspicious activity.',
  },
];

export default function SsfPage() {
  const { flipTo } = usePageFlip();
  const [openMenu, setOpenMenu] = useState<'departments' | null>(null);
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right' | null>(null);
  const [query, setQuery] = useState('');
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pillStyle, setPillStyle] = useState({ left: 4, width: 110 });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Site Security Force | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/ssf-logo.png';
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
      return SSF_MANUALS[activeTabIdx].sections.map((sec) => ({
        ...sec,
        manualTitle: SSF_MANUALS[activeTabIdx].title,
      }));
    }
    const matches: Array<ManualSection & { manualTitle: string }> = [];
    for (const manual of SSF_MANUALS) {
      for (const sec of manual.sections) {
        const hay = `${sec.heading} ${sec.paragraphs.join(' ')}`.toLowerCase();
        if (hay.includes(trimmedQuery)) {
          matches.push({ ...sec, manualTitle: manual.title });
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
      className="min-h-screen bg-[#080b10] text-white antialiased selection:bg-blue-500/30 selection:text-white"
    >
      {/* =================================================================
          HERO: FULL-BLEED SSF SQUAD SHOWCASE WITH GIANT SSF WORDMARK
      ================================================================== */}
      <section className="relative h-screen min-h-[680px] w-full bg-[#080b10]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/ssf-hero.jpg"
            alt="Site Security Force Tactical Squad Lineup"
            width={1024}
            height={387}
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,11,16,0.72) 0%, rgba(8,11,16,0.16) 28%, rgba(8,11,16,0.2) 72%, rgba(8,11,16,0.96) 100%)',
            }}
          />
        </div>

        {/* Giant Editorial SSF Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[14%] z-10 flex justify-center select-none"
        >
          <span className="bg-gradient-to-b from-white/85 via-blue-100/55 to-blue-400/10 bg-clip-text text-[22vw] leading-none font-black tracking-[0.06em] text-transparent uppercase sm:text-[18vw]">
            SSF
          </span>
        </div>

        {/* Standard Centered 3-Column Navbar with 2-Column Departments Grid */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="/images/ssf-logo.png"
              alt="Site Security Force Emblem"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Site Security Force
            </span>
          </a>

          <nav
            aria-label="Site Security Force Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-blue-300/15 bg-[#0c1118]/70 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'departments' ? null : 'departments')}
              className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Departments
              <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </button>
            <a href="#ssf-objectives" className="transition-colors hover:text-white">
              Objectives
            </a>
            <a href="#ssf-divisions" className="transition-colors hover:text-white">
              Divisions
            </a>
            <a href="#ssf-handbooks" className="transition-colors hover:text-white">
              Handbooks
            </a>
            <a href="#ssf-join" className="transition-colors hover:text-white">
              Join
            </a>

            {openMenu === 'departments' ? (
              <div className="absolute top-full left-1/2 mt-2.5 grid w-[440px] -translate-x-1/2 grid-cols-2 gap-1 rounded-2xl border border-blue-300/15 bg-[#0a0f16]/95 p-2.5 shadow-2xl backdrop-blur-xl">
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
                  onClick={() => setOpenMenu(null)}
                  className="block w-full rounded-xl bg-blue-500/20 px-3 py-2 text-left text-xs font-semibold text-blue-200"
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
              href="https://discord.gg/sitesecurityforce"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-blue-300/15 bg-[#0c1118]/70 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-blue-300/15 bg-[#0c1118]/70 px-3.5 py-1.5 text-[13px] font-medium text-white/90 backdrop-blur-md sm:flex transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none cursor-pointer"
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
      </section>

      {/* =================================================================
          SECTION 1: MANDATE & MAIN OBJECTIVES
      ================================================================== */}
      <section
        id="ssf-objectives"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-24 sm:px-12 md:py-28"
      >
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Site Security Force
            </h1>
            <p className="text-[15px] leading-relaxed text-white/80">
              The Site Security Force (SSF) is a designated security unit tasked with ensuring the
              safety and smooth functioning of Foundation operations within Site-416.
            </p>
            <p className="border-l-2 border-blue-400/70 pl-4 text-sm leading-relaxed text-white/75">
              One of the largest departments of Site-416 and an Official Team of SCP:RP, led by
              Commander MSG_Bubix and Colonel Enzogam.
            </p>
          </div>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {MAIN_OBJECTIVES.map((obj) => (
                <li key={obj} className="py-4 text-[15px] leading-relaxed text-white/82">
                  {obj}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: SSF DIVISIONS — EACH PAIRED SIDE-BY-SIDE WITH ITS IMAGE
      ================================================================== */}
      <section
        id="ssf-divisions"
        className="border-t border-white/10 bg-[#0b1017] py-24 md:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-12">
          <h2 className="mb-16 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Divisions
          </h2>

          <div className="space-y-20">
            {VISUAL_DIVISIONS.map((div, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <div
                  key={div.name}
                  className="grid grid-cols-1 items-center gap-10 border-b border-white/10 pb-16 lg:grid-cols-12 lg:gap-14"
                >
                  <div
                    className={`space-y-4 lg:col-span-5 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {div.name}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-white/78">{div.summary}</p>
                    <div className="space-y-1 pt-2 text-xs text-white/55">
                      <div>
                        Entry: <span className="text-white/85">{div.joinMethod}</span>
                      </div>
                      <div>
                        Leader: <span className="text-white/85">{div.leader}</span>
                        {div.coLeader ? (
                          <>
                            {' '}
                            · Co-Leader: <span className="text-white/85">{div.coLeader}</span>
                          </>
                        ) : null}
                      </div>
                    </div>

                    {div.subpagePath ? (
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => flipTo(div.subpagePath!)}
                          className="group inline-flex items-center gap-2 text-sm font-semibold text-amber-300 transition-colors hover:text-amber-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                        >
                          <span>Explore Military Police</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    ) : null}
                  </div>

                  <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
                    {div.subpagePath ? (
                      <button
                        type="button"
                        onClick={() => flipTo(div.subpagePath!)}
                        className="group block w-full overflow-hidden rounded-xl border border-amber-300/20 bg-[#080b10] focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:outline-none"
                      >
                        <img
                          src={div.img}
                          alt={div.imgAlt}
                          width={1024}
                          height={560}
                          className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </button>
                    ) : (
                      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080b10]">
                        <img
                          src={div.img}
                          alt={div.imgAlt}
                          width={1024}
                          height={560}
                          className="h-auto w-full object-contain"
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Remaining 2 Divisions (BCD & EGD) in Balanced 2-Column Borderless Row */}
          <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2">
            {TEXT_DIVISIONS.map((div) => (
              <div key={div.name} className="border-l-2 border-blue-400/50 pl-6 space-y-3">
                <h3 className="text-2xl font-bold tracking-tight text-white">{div.name}</h3>
                <p className="text-[15px] leading-relaxed text-white/78">{div.summary}</p>
                <div className="space-y-1 pt-1 text-xs text-white/55">
                  <div>
                    Entry: <span className="text-white/85">{div.joinMethod}</span>
                  </div>
                  <div>
                    Leader: <span className="text-white/85">{div.leader}</span>
                    {div.coLeader ? (
                      <>
                        {' '}
                        · Co-Leader: <span className="text-white/85">{div.coLeader}</span>
                      </>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 3: INTERACTIVE 5-MANUAL HANDBOOKS & COMMANDS VIEWER
      ================================================================== */}
      <section
        id="ssf-handbooks"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-24 sm:px-12 md:py-28"
      >
        <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Handbooks &amp; Commands
          </h2>

          <div className="relative w-full md:w-80">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-white/45"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search SSF rules, formations, BCD, EGD..."
              aria-label="Search SSF Handbooks"
              className="w-full rounded-full border border-white/15 bg-white/5 py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-white/40 focus:border-blue-400/60 focus:outline-none"
            />
          </div>
        </div>

        {!trimmedQuery ? (
          <div className="mb-8 overflow-x-auto pb-2">
            <div
              role="tablist"
              aria-label="SSF Manuals"
              className="relative inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] p-1"
            >
              <div
                aria-hidden="true"
                style={{
                  transform: `translateX(${pillStyle.left - 4}px)`,
                  width: `${pillStyle.width}px`,
                }}
                className="pointer-events-none absolute top-1 bottom-1 left-1 rounded-full bg-blue-400 transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              {SSF_MANUALS.map((manual, idx) => {
                const isSelected = idx === activeTabIdx;
                return (
                  <button
                    key={manual.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectTab(idx)}
                    className={`relative z-10 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none ${
                      isSelected ? 'text-[#080b10]' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {manual.title}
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
          key={trimmedQuery ? `search-${trimmedQuery}` : SSF_MANUALS[activeTabIdx].id}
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
              No handbook entries match “{query}”.
            </div>
          ) : (
            visibleSections.map((sec) => {
              const isOpen = trimmedQuery ? true : Boolean(openSections[sec.id]);
              return (
                <div key={sec.id} className="py-4">
                  <button
                    type="button"
                    onClick={() => toggleSection(sec.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:outline-none"
                  >
                    <div className="flex items-center gap-3">
                      <ChevronRight
                        className={`h-4 w-4 shrink-0 text-blue-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-90' : ''
                        }`}
                        aria-hidden="true"
                      />
                      <span className="text-[15px] font-medium text-white">
                        {highlightMatch(sec.heading, query)}
                      </span>
                    </div>
                    {trimmedQuery ? (
                      <span className="shrink-0 text-[11px] text-blue-300">{sec.manualTitle}</span>
                    ) : null}
                  </button>

                  {isOpen ? (
                    <div className="mt-3 space-y-2.5 pl-7 text-sm leading-relaxed text-white/75">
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

      {/* HOW TO JOIN FOOTER (ICA STYLE) */}
      <footer
        id="ssf-join"
        className="mx-auto max-w-[1400px] border-t border-blue-200/10 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">How to Join</h2>
            <p className="mt-3 text-sm text-white/60">
              Join the official Site Security Force Discord server for Basic Training schedules,
              divisional applications, and tryout announcements.
            </p>
            <a
              href="https://discord.gg/sitesecurityforce"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Join SSF Discord
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div className="border-l-2 border-blue-400/50 pl-5">
              <h3 className="text-sm font-bold text-white">Primary Security Division</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                Open to new players through Basic Training, covering CDC guarding, LCZ patrols,
                escorts, and frontline defense.
              </p>
            </div>
            <div className="border-l-2 border-blue-400/50 pl-5">
              <h3 className="text-sm font-bold text-white">Specialized Divisions</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                Apply to CM, BCD, EGD (with Combat Evaluation), or Military Police (SFC+), or attend
                Heavy Specialists tryouts inside the SSF Discord server.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
