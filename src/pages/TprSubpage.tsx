import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';

const TPR_OFFERS = [
  'Welcoming, active community',
  'Unique and structured Class-D Gang deployments',
  'Distinctive pale monochrome aesthetic & custom morphs',
  'Captivating alternate-universe lore',
  'Experienced High Command team',
];

const TPR_DIVISIONS = [
  {
    name: 'The Iron Bloom',
    role: 'Elite Protection & Intelligence',
    entry: 'Tryouts Only',
    description:
      'A highly specialized and disciplined unit tasked with protecting High Command, The Gardener, and Pale Rose personnel from internal and external threats. Beyond close protection, Iron Bloom operatives monitor rival Class-D gangs, suspicious activity, and emerging threats, entrusted with responsibilities and equipment unavailable to Mainforce.',
  },
  {
    name: 'The Pale Bar',
    role: 'Class-D Service Subdivision',
    entry: 'Applications Only',
    description:
      'A service division operating out of the Bar located in the back of the CDC, built to provide a safe, welcoming refuge for both Class-D and Foundation personnel with full seasonal food and beverage menus.',
  },
  {
    name: 'Combative Division',
    role: 'Main Combative Arm',
    entry: 'Tryouts & Applications',
    description:
      'The brute force of The Pale Rose, responsible for executing riots, coordinated attacks, stealing, smuggling, and hostage operations across Site-416.',
  },
  {
    name: 'The Hollow Oak',
    role: 'Clandestine Intelligence & Bounties',
    entry: 'Application Only',
    description:
      'An elite, secretive division of operatives unknown even to fellow members. Tasked with espionage, information gathering, and elite bounties, turning intelligence collected across other divisions into methodical covert operations.',
  },
];

const PALE_BAR_MENUS = [
  {
    id: 'main',
    label: 'Main Menu',
    dates: 'Year-Round Service · Includes Erebus’s Secret Menu',
    img: '/images/tpr-menu-main.jpg',
    width: 1024,
    height: 310,
    wide: true,
  },
  {
    id: 'spring',
    label: 'Spring',
    dates: 'March 1 to May 31',
    img: '/images/tpr-menu-spring.jpg',
    width: 497,
    height: 640,
    wide: false,
  },
  {
    id: 'summer',
    label: 'Summer',
    dates: 'June 1 to August 31',
    img: '/images/tpr-menu-summer.jpg',
    width: 494,
    height: 640,
    wide: false,
  },
  {
    id: 'autumn',
    label: 'Autumn',
    dates: 'September 15 to Day After Thanksgiving',
    img: '/images/tpr-menu-autumn.jpg',
    width: 523,
    height: 640,
    wide: false,
  },
  {
    id: 'winter',
    label: 'Winter',
    dates: 'December 1 to February 28',
    img: '/images/tpr-menu-winter.jpg',
    width: 522,
    height: 640,
    wide: false,
  },
];

const TPR_HIERARCHY = [
  {
    tier: 'Faction Leadership & High Command',
    accent: 'text-white border-white/60',
    ranks: [
      { tag: '[FL]', name: 'The Gardener', slots: '1 / 1', req: 'Picked by former FL' },
      { tag: '[HC]', name: 'The Warden', slots: '1 / 1', req: 'Handpicked by FL' },
      { tag: '[HC]', name: 'The Root', slots: '1 / 1', req: 'Handpicked by FL' },
      { tag: '[HC]', name: 'Strategist', slots: '1 / 1', req: 'Handpicked by HC' },
    ],
  },
  {
    tier: 'High Ranks & Trial High Rank',
    accent: 'text-rose-200 border-rose-300/50',
    ranks: [
      { tag: '[HR]', name: 'Bloom', slots: '0 / 2', req: 'Handpicked' },
      {
        tag: '[HR]',
        name: 'Blossom',
        slots: '0 / 3',
        req: 'Host 15+ events (Official deployments & tryouts) + Handpick',
      },
      { tag: '[HR]', name: 'Petal', slots: '2 / 5', req: 'Pass T-HR phase' },
      {
        tag: '[T-HR]',
        name: 'Bloomer',
        slots: 'INF',
        req: 'Pass HR Application + 350 Points + Handpick',
      },
    ],
  },
  {
    tier: 'Middle Ranks',
    accent: 'text-zinc-200 border-zinc-400/50',
    ranks: [
      { tag: '[MR]', name: 'Sprout', slots: 'INF', req: '310 Points' },
      { tag: '[MR]', name: 'Sapling', slots: 'INF', req: '255 Points' },
      { tag: '[MR]', name: 'Branch', slots: 'INF', req: '190 Points' },
      { tag: '[MR]', name: 'Twig', slots: 'INF', req: 'Pass MR Application + 150 Points' },
    ],
  },
  {
    tier: 'Low Ranks',
    accent: 'text-zinc-400 border-zinc-500/40',
    ranks: [
      { tag: '[LR]', name: 'Seedling', slots: 'INF', req: '110 Points' },
      { tag: '[LR]', name: 'Bud', slots: 'INF', req: '70 Points' },
      { tag: '[LR]', name: 'Sprig', slots: 'INF', req: '30 Points' },
      { tag: '[LR]', name: 'Leaf', slots: 'INF', req: '5 Points' },
      { tag: '[LR]', name: 'Vinelet', slots: 'INF', req: 'Pass Application or Pass Tryout' },
    ],
  },
];

export default function TprSubpage() {
  const { flipTo } = usePageFlip();
  const [menuIdx, setMenuIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right'>('left');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  useEffect(() => {
    document.title = 'The Pale Rose | Class-D Reform Programme · Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/tpr-logo.png';
    window.scrollTo(0, 0);
  }, []);

  useLayoutEffect(() => {
    const updatePill = () => {
      const btn = tabRefs.current[menuIdx];
      if (btn) {
        setPillStyle({ left: btn.offsetLeft, width: btn.offsetWidth });
      }
    };
    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [menuIdx]);

  const handleSelectMenu = (nextIdx: number) => {
    if (nextIdx === menuIdx) return;
    setSwipeDir(nextIdx > menuIdx ? 'left' : 'right');
    setMenuIdx(nextIdx);
  };

  const activeMenu = PALE_BAR_MENUS[menuIdx] ?? PALE_BAR_MENUS[0];

  return (
    <div id="top" className="min-h-screen bg-[#09090b] text-white">
      {/* FULL-BLEED MONOCHROME PALE BAR HERO */}
      <section className="relative h-screen min-h-[680px] w-full bg-[#09090b]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/tpr-hero.jpg"
            alt="The Pale Rose: The Pale Bar Service Division"
            width={1024}
            height={679}
            className="h-full w-full object-cover object-center [filter:brightness(0.84)_contrast(1.06)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(9,9,11,0.72) 0%, rgba(9,9,11,0.08) 26%, rgba(9,9,11,0.14) 76%, rgba(9,9,11,0.98) 100%)',
            }}
          />
        </div>

        {/* 3D Perspective-Warped "TPR" Flat on The Pale Bar Counter */}
        <div
          style={{ perspective: '440px' }}
          className="pointer-events-none absolute inset-x-0 bottom-[26%] z-20 flex flex-col items-center px-4 text-center select-none"
          aria-hidden="true"
        >
          <span
            style={{
              transform: 'rotateX(58deg) scaleY(1.18)',
              transformOrigin: 'center bottom',
            }}
            className="font-sans text-[clamp(72px,13vw,185px)] font-black leading-[0.82] tracking-[0.14em] bg-gradient-to-b from-white/95 via-zinc-200/75 to-zinc-400/25 bg-clip-text text-transparent drop-shadow-[0_6px_18px_rgba(0,0,0,0.8)]"
          >
            TPR
          </span>
        </div>

        {/* CENTERED 3-COLUMN SUBPAGE NAVBAR */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="/images/tpr-logo.png"
              alt="The Pale Rose Official Emblem"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">The Pale Rose</span>
          </a>

          <nav
            aria-label="TPR Navigation"
            className="relative hidden items-center gap-6 rounded-full border border-white/15 bg-[#121216]/75 px-6 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={() => flipTo('/cdrp')}
              className="inline-flex items-center gap-1.5 text-rose-200 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              CDRP
            </button>
            <a href="#tpr-divisions" className="transition-colors hover:text-white">
              Divisions
            </a>
            <a href="#tpr-bar" className="transition-colors hover:text-white">
              The Pale Bar
            </a>
            <a href="#tpr-ranks" className="transition-colors hover:text-white">
              Hierarchy
            </a>
            <a href="#tpr-join" className="transition-colors hover:text-white">
              Join TPR
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/vuarRteDTb"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#121216]/75 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-white/15 bg-[#121216]/75 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:flex"
            >
              <img
                src="/images/ec-official-seal.png"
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

      {/* LORE, ORIGIN & PROPAGANDA POSTER */}
      <section className="mx-auto max-w-[1400px] px-6 py-20 sm:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_360px] lg:items-center">
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                The Pale Rose
              </h1>
              <p
                style={{ fontFamily: '"Cormorant Garamond", serif' }}
                className="mt-3 text-xl italic text-rose-100/85"
              >
                “The Pale Rose is not a revolution of fire and noise; it is one of silent, concealed
                change.”
              </p>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-white/78">
              <p>
                <strong className="text-white">The Pale Rose (TPR)</strong> is a Revolutionary
                Class-D faction hailing from a dystopian alternate universe. Regarding the
                Foundation as a fraudulent, exploitative, and deceitful institution, they weaponize
                anomalous knowledge, espionage, and deception to expose what the Foundation hides
                and dismantle it from the inside out.
              </p>
              <p>
                In another universe existed <strong className="text-white">The Gardener</strong>,
                sentenced to a facility where he built a group to resist tarnished lies. During a
                test gone awry, a white flash cast them across a plain grass field and into this
                universe. Arrested and transferred into Site-416, The Gardener recognized another
                corrupted site and named his followers <strong className="text-white">The Pale Rose</strong>:
                white spots planted to bring quiet, inevitable change.
              </p>
            </div>

            <div className="border-l-2 border-rose-200/50 pl-5">
              <h2 className="text-sm font-bold tracking-wider text-rose-200 uppercase">
                What We Offer
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-white/75">
                {TPR_OFFERS.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="text-rose-200" aria-hidden="true">
                      ·
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
              className="text-base italic text-white/70"
            >
              Crescite et Vincite.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#121216] shadow-2xl">
            <img
              src="/images/tpr-poster-roses.jpg"
              alt="The Pale Rose: The Gardener Grew These Flowers"
              width={448}
              height={640}
              loading="lazy"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* FOUR DIVISIONS */}
      <section
        id="tpr-divisions"
        className="mx-auto max-w-[1400px] border-t border-white/10 px-6 py-20 sm:px-12"
      >
        <div className="border-b border-white/10 pb-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Divisions</h2>
        </div>

        <div className="divide-y divide-white/10">
          {TPR_DIVISIONS.map((div) => (
            <div
              key={div.name}
              className="grid gap-6 py-9 lg:grid-cols-[260px_1fr_200px] lg:items-start"
            >
              <div className="border-l-2 border-rose-200/50 pl-4">
                <h3 className="text-xl font-bold text-white">{div.name}</h3>
                <p className="mt-1 text-xs font-medium text-rose-200/75">{div.role}</p>
              </div>
              <p className="text-sm leading-relaxed text-white/75">{div.description}</p>
              <div className="text-xs font-semibold text-white/75 lg:text-right">{div.entry}</div>
            </div>
          ))}
        </div>
      </section>

      {/* THE PALE BAR SEASONAL MENUS */}
      <section
        id="tpr-bar"
        className="mx-auto max-w-[1400px] border-t border-white/10 px-6 py-20 sm:px-12"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              The Pale Bar Menus
            </h2>
          </div>
          <p className="text-xs text-rose-200/75">{activeMenu.dates}</p>
        </div>

        <div className="mt-8">
          {/* Sliding Highlight Pill Tabs */}
          <div className="max-w-full overflow-x-auto pb-2">
            <div className="relative inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1 bottom-1 rounded-full bg-white transition-all duration-300 ease-out"
                style={{ left: pillStyle.left, width: pillStyle.width }}
              />
              {PALE_BAR_MENUS.map((m, idx) => (
                <button
                  key={m.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => handleSelectMenu(idx)}
                  className={`relative z-10 shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    menuIdx === idx ? 'text-[#09090b]' : 'text-white/65 hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Visual Display */}
          <div
            key={activeMenu.id}
            className={`mt-8 flex justify-center ${
              swipeDir === 'left' ? 'animate-swipe-left' : 'animate-swipe-right'
            }`}
          >
            <div
              className={`overflow-hidden rounded-2xl border border-white/15 bg-[#121216] shadow-2xl ${
                activeMenu.wide ? 'w-full' : 'w-full max-w-[520px]'
              }`}
            >
              <img
                src={activeMenu.img}
                alt={`The Pale Bar ${activeMenu.label}`}
                width={activeMenu.width}
                height={activeMenu.height}
                loading="lazy"
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* HIERARCHY */}
      <section
        id="tpr-ranks"
        className="mx-auto max-w-[1400px] border-t border-white/10 px-6 py-20 sm:px-12"
      >
        <div className="border-b border-white/10 pb-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Hierarchy</h2>
        </div>

        <div className="mt-10 space-y-12">
          {TPR_HIERARCHY.map((group) => (
            <div key={group.tier}>
              <h3 className={`border-l-2 pl-4 text-xs font-bold tracking-wider uppercase ${group.accent}`}>
                {group.tier}
              </h3>
              <div className="mt-4 divide-y divide-white/10 border-t border-white/10">
                {group.ranks.map((r) => (
                  <div
                    key={r.name}
                    className="grid gap-2 py-4 sm:grid-cols-[80px_190px_90px_1fr] sm:items-baseline"
                  >
                    <span className="text-xs font-bold text-rose-200/80">{r.tag}</span>
                    <span className="text-base font-bold text-white">{r.name}</span>
                    <span className="text-xs font-medium text-white/50 tabular-nums">
                      {r.slots}
                    </span>
                    <span className="text-sm text-white/75">{r.req}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ICA-STYLE HOW TO JOIN FOOTER */}
      <footer
        id="tpr-join"
        className="mx-auto max-w-[1400px] border-t border-white/10 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">How to Join</h2>
            <p className="mt-3 text-sm text-white/65">
              Join The Pale Rose Discord server to apply, attend tryouts, or join The Pale Bar,
              Iron Bloom, Combative Division, or The Hollow Oak.
            </p>
            <a
              href="https://discord.gg/vuarRteDTb"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Join TPR Discord
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="border-l-2 border-white/40 pl-4">
              <p className="text-sm font-bold text-white">Vinelet Entry</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Pass an entry application or tryout in the official Discord server to begin as a
                Vinelet and advance through deployments.
              </p>
            </div>
            <div className="border-l-2 border-rose-200/50 pl-4">
              <p className="text-sm font-bold text-white">Subdivisions</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Iron Bloom (Tryouts Only), The Pale Bar &amp; Hollow Oak (Applications Only), and
                Combative Division (Tryouts &amp; Applications).
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
