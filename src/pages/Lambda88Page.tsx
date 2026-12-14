import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, ExternalLink, Search } from 'lucide-react';
import l88HandbookData from '../data/lambda88-handbook.json';
import { usePageFlip } from '../components/DiagonalTransition';

function highlightMatch(text: string, query: string) {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="rounded bg-amber-400/30 px-0.5 text-amber-100">
        {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

interface HandbookItem {
  id: string;
  heading: string;
  paragraphs: string[];
}

interface HandbookChapter {
  id: string;
  title: string;
  items: HandbookItem[];
}

const CHAPTERS = l88HandbookData as HandbookChapter[];

const CADET_APP_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScaLwD1YA2Vc0uRoiA4mx78HO6IGishYb7QbmASugWuK0RnzA/viewform?usp=sharing';

export default function Lambda88Page() {
  const { flipTo } = usePageFlip();
  const [openMenu, setOpenMenu] = useState<'departments' | null>(null);
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right' | null>(null);
  const [query, setQuery] = useState('');
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pillStyle, setPillStyle] = useState({ left: 4, width: 120 });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'λ-88 “The Bulwark” | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/l88-logo.png';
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

  const visibleItems = useMemo(() => {
    if (!trimmedQuery) {
      return CHAPTERS[activeTabIdx].items.map((item) => ({
        ...item,
        chapterTitle: CHAPTERS[activeTabIdx].title,
      }));
    }
    const matches: Array<HandbookItem & { chapterTitle: string }> = [];
    for (const ch of CHAPTERS) {
      for (const item of ch.items) {
        const hay = `${item.heading} ${item.paragraphs.join(' ')}`.toLowerCase();
        if (hay.includes(trimmedQuery)) {
          matches.push({ ...item, chapterTitle: ch.title });
        }
      }
    }
    return matches;
  }, [activeTabIdx, trimmedQuery]);

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[#090a0c] text-white antialiased selection:bg-amber-500/30 selection:text-white"
    >
      {/* =================================================================
          HERO: SECTOR 3 CHECKPOINT FULL-BLEED SHOWCASE
      ================================================================== */}
      <section className="relative h-screen min-h-[680px] w-full bg-[#090a0c]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/l88-hero.jpg"
            alt="MTF Lambda-88 The Bulwark holding the Sector 3 security checkpoint"
            width={588}
            height={250}
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(9,10,12,0.72) 0%, rgba(9,10,12,0.16) 28%, rgba(9,10,12,0.22) 72%, rgba(9,10,12,0.96) 100%)',
            }}
          />
        </div>

        {/* Monumental λ-88 Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[14%] z-10 flex justify-center select-none"
        >
          <span className="bg-gradient-to-b from-white/85 via-amber-100/55 to-amber-500/10 bg-clip-text text-[20vw] leading-none font-black tracking-[0.04em] text-transparent sm:text-[16vw]">
            λ-88
          </span>
        </div>

        {/* Standard Centered 3-Column Navbar with Departments + Subfactions */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="/images/l88-logo.png"
              alt="Lambda-88 The Bulwark Emblem"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              λ-88 “The Bulwark”
            </span>
          </a>

          <nav
            aria-label="Lambda-88 Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-amber-300/15 bg-[#12110e]/70 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'departments' ? null : 'departments')}
              className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Departments
              <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </button>
            <a href="#l88-mission" className="transition-colors hover:text-white">
              Mission
            </a>
            <a href="#l88-handbook" className="transition-colors hover:text-white">
              Handbook
            </a>
            <a href="#l88-gallery" className="transition-colors hover:text-white">
              Gallery
            </a>
            <a href="#l88-join" className="transition-colors hover:text-white">
              Join
            </a>

            {openMenu === 'departments' ? (
              <div className="absolute top-full left-1/2 mt-2.5 grid w-[440px] -translate-x-1/2 grid-cols-2 gap-1 rounded-2xl border border-amber-300/15 bg-[#0f0e0c]/95 p-2.5 shadow-2xl backdrop-blur-xl">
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
                  onClick={() => setOpenMenu(null)}
                  className="block w-full rounded-xl bg-amber-400/20 px-3 py-2 text-left text-xs font-semibold text-amber-200"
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
              href="https://discord.gg/wDwat7gP66"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/15 bg-[#12110e]/70 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-amber-300/15 bg-[#12110e]/70 px-3.5 py-1.5 text-[13px] font-medium text-white/90 backdrop-blur-md sm:flex transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none cursor-pointer"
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

        {/* Subtle Centered Codename */}
        <div className="pointer-events-none absolute inset-x-0 bottom-8 z-20 flex justify-center px-6">
          <p className="text-center text-xs font-semibold tracking-[0.34em] text-amber-200/85 uppercase sm:text-sm">
            THE BULWARK · SECTOR 3 CHECKPOINT OPERATIONS
          </p>
        </div>
      </section>

      {/* =================================================================
          SECTION 1: MISSION & BULWARK OVERVIEW
      ================================================================== */}
      <section
        id="l88-mission"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-24 sm:px-12 md:py-28"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              MTF λ-88 “The Bulwark”
            </h1>
            <p className="text-[15px] leading-relaxed text-white/80">
              Lambda-88 (“The Bulwark”) is a Mobile Task Force dedicated to the protection and
              peace of Site-416’s checkpoint operations, specifically those in and around Sector 3
              and the Heavy Containment Zone. Our mission is to provide a safe roleplay experience
              and alleviate the stress of moderation in dealing with constant breachers and
              bypasses.
            </p>
            <p className="border-l-2 border-amber-400/70 pl-4 text-sm leading-relaxed text-white/80">
              If you are interested in upholding an orderly site free of the nuisances and threats
              posed to the wellbeing of Foundation personnel, we welcome you with open arms.
            </p>
            <div className="text-xs text-white/50">
              Commanded by <span className="text-white/85">BigBrotherRigedy</span> · Handbook by{' '}
              <span className="text-white/85">.w_rr</span> &amp;{' '}
              <span className="text-white/85">LaMamaDeNaza</span>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-4">
            <img
              src="/images/l88-logo.png"
              alt="MTF Lambda-88 The Bulwark Official Winged Shield Emblem"
              width={260}
              height={260}
              className="h-52 w-52 object-contain drop-shadow-[0_0_32px_rgba(245,158,11,0.14)] sm:h-60 sm:w-60"
            />
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: INTERACTIVE λ-88 INFORMATION & GUIDELINES HANDBOOK
      ================================================================== */}
      <section
        id="l88-handbook"
        className="border-t border-white/10 bg-[#0d0e11] py-24 md:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-12">
          <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              λ-88 Guidelines Handbook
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
                placeholder="Search ranks, protocols, Sector 3..."
                aria-label="Search Lambda-88 Handbook"
                className="w-full rounded-full border border-white/15 bg-white/5 py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-white/40 focus:border-amber-400/60 focus:outline-none"
              />
            </div>
          </div>

          {!trimmedQuery ? (
            <div className="mb-8 overflow-x-auto pb-2">
              <div
                role="tablist"
                aria-label="Lambda-88 Handbook Chapters"
                className="relative inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] p-1"
              >
                <div
                  aria-hidden="true"
                  style={{
                    transform: `translateX(${pillStyle.left - 4}px)`,
                    width: `${pillStyle.width}px`,
                  }}
                  className="pointer-events-none absolute top-1 bottom-1 left-1 rounded-full bg-amber-400 transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                {CHAPTERS.map((ch, idx) => {
                  const isSelected = idx === activeTabIdx;
                  return (
                    <button
                      key={ch.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleSelectTab(idx)}
                      className={`relative z-10 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none ${
                        isSelected ? 'text-[#090a0c]' : 'text-white/70 hover:text-white'
                      }`}
                    >
                      {ch.title}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="mb-6 text-xs text-white/60">
              Showing {visibleItems.length} matching entr{visibleItems.length === 1 ? 'y' : 'ies'}
            </div>
          )}

          <div
            key={trimmedQuery ? `search-${trimmedQuery}` : CHAPTERS[activeTabIdx].id}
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
            {visibleItems.length === 0 ? (
              <div className="py-10 text-center text-sm text-white/50">
                No handbook entries match “{query}”.
              </div>
            ) : (
              visibleItems.map((item) => {
                const isOpen = trimmedQuery ? true : Boolean(openItems[item.id]);
                return (
                  <div key={item.id} className="py-4">
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none"
                    >
                      <div className="flex items-center gap-3">
                        <ChevronRight
                          className={`h-4 w-4 shrink-0 text-amber-400 transition-transform duration-200 ${
                            isOpen ? 'rotate-90' : ''
                          }`}
                          aria-hidden="true"
                        />
                        <span className="text-[15px] font-medium text-white">
                          {highlightMatch(item.heading, query)}
                        </span>
                      </div>
                      {trimmedQuery ? (
                        <span className="shrink-0 text-[11px] text-amber-300">
                          {item.chapterTitle}
                        </span>
                      ) : null}
                    </button>

                    {isOpen ? (
                      <div className="mt-3 space-y-2.5 pl-7 text-sm leading-relaxed text-white/75">
                        {item.paragraphs.map((p, idx) => (
                          <p key={idx}>{highlightMatch(p, query)}</p>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 3: GALLERY
      ================================================================== */}
      <section
        id="l88-gallery"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-24 sm:px-12 md:py-28"
      >
        <h2 className="mb-12 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Task Force Gallery
        </h2>

        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
          <figure>
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0d0e11]">
              <img
                src="/images/l88-gala.jpg"
                alt="Lambda-88 The Bulwark Officers in Formal Dress"
                width={1024}
                height={539}
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 text-xs text-white/60">
              λ-88 “The Bulwark” Captain Class A, Lieutenant Class B, and Sergeant Class C officers
              at a Site-416 formal gathering.
            </figcaption>
          </figure>

          <figure>
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0d0e11]">
              <img
                src="/images/l88-pizza.jpg"
                alt="Lambda-88 Lieutenants off-duty sharing pizza at Table 6"
                width={1024}
                height={576}
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 text-xs text-white/60">
              Off-duty Lieutenant Class B officers taking a break at Table 6 between Sector 3
              shifts.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* HOW TO JOIN FOOTER (ICA STYLE) */}
      <footer
        id="l88-join"
        className="mx-auto max-w-[1400px] border-t border-amber-200/10 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">How to Join</h2>
            <p className="mt-3 text-sm text-white/60">
              Join the official λ-88 “The Bulwark” Discord server or submit the Cadet Application to
              begin checkpoint deployment training.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://discord.gg/wDwat7gP66"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                Join λ-88 Discord
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={CADET_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/15 px-5 py-2.5 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-400/25 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                Cadet Application
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div className="border-l-2 border-amber-400/50 pl-5">
              <h3 className="text-sm font-bold text-white">Cadet Probation</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                Pass the Cadet Application and complete 3 hours of supervised deployment under a
                Corporal+ to advance to Private.
              </p>
            </div>
            <div className="border-l-2 border-amber-400/50 pl-5">
              <h3 className="text-sm font-bold text-white">Sector 3 &amp; HCZ Operations</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                Progress through Private First Class, Heavy Specialist, Corporal, Sergeant Class C,
                Lieutenant Class B, and Captain Class A.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
