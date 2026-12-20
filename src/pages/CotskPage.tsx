import { useEffect, useState } from 'react';
import { ChevronRight, ExternalLink, FileText, Flame, ShieldAlert } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { SubfactionsMenu } from '../components/SubfactionsMenu';

const CHURCH_BRANCHES = [
  {
    numeral: 'I',
    name: 'Children of Khahrahk',
    role: 'Main Force & Ritual Militia',
    joinMethod: 'Application or tryout',
    description:
      "The main force of the Camopi Church, named after the deity they worship: Khahrahk, also known as the Scarlet King. The Children of Khahrahk make up the majority of the Church's believers, serving both as a militia deployed in mass numbers and as practitioners of the King's rituals.",
  },
  {
    numeral: 'II',
    name: 'Camopi Knights',
    role: 'Elite Armored Squadron',
    joinMethod: 'Internal tryouts or rarely hosted public tryouts',
    description:
      'The elite squadron of the Church, bearing its name and marching in carved knight armor. The Camopi Knights are the most experienced combatants at the disposal of the Church, carrying out atrocities and high-priority engagements in His name.',
  },
  {
    numeral: 'III',
    name: 'Kueše-Tai-Daošre',
    role: 'Secret Conclave · Reconnaissance & Infiltration',
    joinMethod: 'Internal application',
    description:
      'A clandestine conclave operating beneath the Camopi Church whose structure remains obscured even to most believers. Kueše-Tai-Daošre is believed to handle reconnaissance, operating away from the main body and infiltrating the sites of the Jailors.',
  },
];

const DEPLOYMENT_TYPES = [
  {
    code: 'B.II',
    title: 'Raids',
    body: 'The Children of the Scarlet King regularly raid Foundation facilities to achieve specific objectives or enforce the motifs of the King. Every raid carries an operational motive, including abducting high-value Foundation personnel, seizing anomalous or tactical assets, and disrupting site-wide operations.',
  },
  {
    code: 'B.III',
    title: 'Spy Deployments',
    body: 'Alongside direct raids, the Children conduct covert spy deployments in which operatives go undercover as Foundation Security, Scientific Department, or maintenance personnel to gather intelligence, carry out sabotage, and steal equipment from within.',
  },
  {
    code: 'B.IV',
    title: 'Forest Deployments',
    body: 'Operatives deploy into the forest perimeter surrounding Site-416 to seize and hold watchtowers and the main outpost, defending claimed territory to enforce Church doctrine and disrupt Foundation operations beyond the gates.',
  },
];

const FOREST_LAWS = [
  'All Foundation personnel and Neutral GoI members entering claimed territory must be captured and examined. High-value targets are kidnapped; those serving a purpose may be returned; all others are executed. The deployment host or a member of the Scarlet Synod / Court of the Crimson Lecaithan may veto their fate.',
  'Hostile Groups of Interest assisting in an objective are not to be harmed; other Hostile GoIs may pass through territory but may not stay.',
  'All personnel within claimed territory must accept the Scarlet King as their one and only true god (aiding or allied HGoIs may be exempt).',
  'Rank order applies to all present: even the lowest Supplicant outranks any member of any external group within Church territory.',
];

const CONDUCT_RULES = [
  {
    title: 'Oath of Silence (OOS)',
    detail:
      'Active on every on-site and off-site deployment. Members of all ranks must never discuss Church practices or internal affairs with Foundation personnel. Recruitment attempts require HR+ authorization.',
  },
  {
    title: 'Professionalism & Lore Literacy',
    detail:
      'Maintain disciplined roleplay on-site and off-site without disrupting active scenes. Remain silent outside teamchats unless required to speak, and know the core motifs, beliefs, and lore of the Scarlet King.',
  },
  {
    title: 'Chain Discipline',
    detail:
      'Follow the deployment host’s orders at all times during hosted operations. Any disputes over orders are escalated privately to the host or an HR+ member via direct messages.',
  },
  {
    title: 'Lore Boundaries & Community Standards',
    detail:
      'Dark or explicit SCP Wiki topics (racism, sexual acts, graphic practices, minors) are strictly prohibited in-game and in the Discord server. Respect, zero NSFW, zero malware, zero advertisement, and full compliance with Discord ToS, Site-416 Manual of Operations, and CTR are mandatory.',
  },
];

const OFFERINGS = [
  'Custom cultist morphs',
  'Unique cult roleplay',
  'Thaumaturgy roleplay',
  'Interesting OC possibilities',
  'A seat of power for when He reclaims His rightful rule',
];

const SIGNATORIES = [
  { handle: 'rikopiko5555', title: 'The Exarch', font: '"Great Vibes", cursive' },
  { handle: 'Grimmyhex', title: 'Heresiarch', font: '"Dancing Script", cursive' },
  { handle: 'zakry103', title: 'Cardinal', font: '"Caveat", cursive' },
  { handle: 'IIRITIS', title: 'Eparch', font: '"Great Vibes", cursive' },
];

type HandbookTab = 'deployments' | 'conduct' | 'offerings';

const SHARP_BTN_CLIP =
  'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)';
const SHARP_BTN_INNER_CLIP =
  'polygon(9.5px 0, 100% 0, 100% calc(100% - 9.5px), calc(100% - 9.5px) 100%, 0 100%, 0 9.5px)';

export default function CotskPage() {
  const { flipTo } = usePageFlip();
  const [activeTab, setActiveTab] = useState<HandbookTab>('deployments');
  const [swipeDir, setSwipeDir] = useState<'left' | 'right'>('right');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Children of the Scarlet King · Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/cotsk-logo.png';
  }, []);

  const tabOrder: HandbookTab[] = ['deployments', 'conduct', 'offerings'];
  const selectTab = (next: HandbookTab) => {
    if (next === activeTab) return;
    setSwipeDir(tabOrder.indexOf(next) > tabOrder.indexOf(activeTab) ? 'right' : 'left');
    setActiveTab(next);
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[#060203] text-[#f4ebeb] antialiased selection:bg-[#dc1424]/45 selection:text-white"
      style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
    >
      {/* =================================================================
          HERO: FULL-BLEED SCARLET ENGRAVING COLLAGE
      ================================================================== */}
      <section className="relative flex min-h-[100vh] w-full flex-col justify-between overflow-hidden bg-[#060203]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/images/cotsk-hero.png"
            alt="Children of the Scarlet King crimson ritual engraving collage with chains, eyes, praying hands, and hooded priest"
            width={2000}
            height={1125}
            className="h-full w-full object-cover object-center opacity-70"
          />
          {/* Deep crimson-black liturgical vignette */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,2,3,0.78) 0%, rgba(12,3,5,0.42) 38%, rgba(6,2,3,0.72) 76%, #060203 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(220,20,36,0.18) 0%, rgba(6,2,3,0.55) 75%)',
            }}
          />
        </div>

        {/* Standard Mathematically Centered 3-Column Navbar (Plus Jakarta Sans) */}
        <header
          className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]"
          style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
        >
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:outline-none"
          >
            <img
              src="/images/cotsk-logo.png"
              alt="Children of the Scarlet King Sigil"
              width={34}
              height={34}
              className="h-8.5 w-8.5 rounded-full border border-red-500/40 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Children of the Scarlet King
            </span>
          </a>

          <nav
            aria-label="Children of the Scarlet King Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-red-500/25 bg-[#120406]/80 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <SubfactionsMenu />
            <a href="#overview" className="transition-colors hover:text-red-300">
              Overview
            </a>
            <a href="#church" className="transition-colors hover:text-red-300">
              Camopi Church
            </a>
            <a href="#handbook" className="transition-colors hover:text-red-300">
              Handbook
            </a>
            <a href="#join" className="transition-colors hover:text-red-300">
              Join
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/gDAr6yzm75"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-[#120406]/80 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:border-red-400 hover:bg-red-950/60 focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-[#120406]/80 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              <img
                src="/images/ec-official-seal.png"
                alt="Site-416 Official Seal"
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

        {/* Center-Bottom Ceremonial Title */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1280px] flex-col items-center px-6 pt-32 pb-16 text-center sm:px-12">
          <h1
            className="max-w-5xl bg-gradient-to-b from-white via-[#f7d4d8] to-[#dc1424] bg-clip-text text-[clamp(52px,8.8vw,132px)] leading-[0.98] font-normal tracking-[0.02em] text-transparent drop-shadow-[0_10px_35px_rgba(220,20,36,0.35)]"
            style={{ fontFamily: "'UnifrakturMaguntia', Georgia, serif" }}
          >
            Children of the Scarlet King
          </h1>

          <p
            className="mt-6 max-w-2xl text-xl italic tracking-[0.05em] text-[#f4dede]/90 sm:text-2xl"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            “Seven seals, Seven rings, Seven thrones for the Scarlet King.”
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://forms.gle/a4utciD1Djt7FMax5"
              target="_blank"
              rel="noopener noreferrer"
              style={{ clipPath: SHARP_BTN_CLIP }}
              className="inline-flex items-center gap-2 bg-[#dc1424] px-7 py-3 text-xs font-bold tracking-[0.18em] text-white uppercase transition hover:bg-[#ff2438] focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:outline-none"
            >
              <span>Apply to CotSK</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#church"
              style={{ clipPath: SHARP_BTN_CLIP }}
              className="group inline-flex bg-red-500/55 p-[1px] transition hover:bg-red-400 focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:outline-none"
            >
              <span
                style={{ clipPath: SHARP_BTN_INNER_CLIP }}
                className="inline-flex items-center gap-2 bg-[#120406] px-7 py-3 text-xs font-bold tracking-[0.18em] text-white/90 uppercase transition group-hover:bg-[#23060a]"
              >
                <span>The Camopi Church</span>
                <ChevronRight className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 1: OVERVIEW & FAITHFUL POSTER
      ================================================================== */}
      <section
        id="overview"
        className="border-t border-red-500/20 bg-[#080204] py-24 md:py-28"
      >
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-6 sm:px-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div
              className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.24em] text-red-400 uppercase"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Site-416 Exclusive · GoI-586</span>
            </div>

            <h2
              className="text-4xl font-normal tracking-[0.02em] text-white sm:text-5xl"
              style={{ fontFamily: "'UnifrakturMaguntia', Georgia, serif" }}
            >
              The Camopi Church
            </h2>

            <div className="space-y-4 border-l-2 border-[#dc1424] pl-5 text-lg leading-relaxed text-[#f0e0e0]/86">
              <p>
                The <strong className="text-white">Children of the Scarlet King</strong> are a
                network of independent churches, organizations, and movements devoted to the entity
                known as <strong className="text-red-300">“The Scarlet King”</strong> (Khahrahk).
                Their mission is to bring the Scarlet King into our reality, holding that because He
                is powerful enough to conquer the universe, He is its rightful ruler.
              </p>
              <p>
                Within the Site-416 universe, the primary body of believers is{' '}
                <strong className="text-white">The Camopi Church</strong>. Acting as the largest
                organized congregation and lead worshipers acting against the Foundation, the Camopi
                Church draws the overwhelming weight of Foundation counter-cult operations.
              </p>
              <p className="text-base italic text-[#f0e0e0]/60">
                This faction operates exclusively within the Site-416 community and is unaffiliated
                with external CotSK groups outside Site-416.
              </p>
            </div>

            <blockquote
              className="border-y border-red-500/20 py-4 text-xl italic text-red-200/90"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              “The faithful watch the forest for the coming of the King. Their lanterns bright, they
              wait at night for the new world he shall bring.”
            </blockquote>
          </div>

          <div className="lg:col-span-5">
            <div className="relative border border-red-500/35 bg-[#050102] p-2 shadow-[0_0_50px_rgba(220,20,36,0.16)]">
              <img
                src="/images/cotsk-faithful.jpg"
                alt="By his word the faithful gather. By His will, the world ends."
                width={1824}
                height={1844}
                loading="lazy"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: THREE BRANCHES OF THE CAMOPI CHURCH
      ================================================================== */}
      <section
        id="church"
        className="border-t border-red-500/20 bg-[#060203] py-24 md:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-12">
          <div className="mb-14 flex flex-col justify-between gap-4 border-b border-red-500/20 pb-8 md:flex-row md:items-end">
            <div>
              <div
                className="mb-2 text-[11px] font-semibold tracking-[0.24em] text-red-400 uppercase"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Coordinated by The Exarch
              </div>
              <h2
                className="text-4xl font-normal tracking-[0.02em] text-white sm:text-5xl"
                style={{ fontFamily: "'UnifrakturMaguntia', Georgia, serif" }}
              >
                Branches of the Church
              </h2>
            </div>
            <p
              className="text-sm italic text-red-200/75"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Blood for the Old Gods, Water for the New King.
            </p>
          </div>

          <div className="divide-y divide-red-500/20 border-b border-red-500/20">
            {CHURCH_BRANCHES.map((branch) => (
              <div
                key={branch.name}
                className="grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:items-start"
              >
                <div className="flex items-baseline gap-4 md:col-span-4">
                    <span
                      className="text-3xl font-normal text-[#dc1424]"
                      style={{ fontFamily: "'UnifrakturMaguntia', Georgia, serif" }}
                    >
                      {branch.numeral}
                    </span>
                    <div>
                      <h3
                        className="text-3xl font-normal text-white"
                        style={{ fontFamily: "'UnifrakturMaguntia', Georgia, serif" }}
                      >
                        {branch.name}
                      </h3>
                      <p
                        className="mt-1 text-sm italic tracking-[0.04em] text-red-300/80"
                        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                      >
                        {branch.role}
                      </p>
                    </div>
                </div>

                <div className="space-y-3 border-l border-red-500/30 pl-5 md:col-span-8">
                  <p className="text-lg leading-relaxed text-[#f0e0e0]/86">
                    {branch.description}
                  </p>
                  <p
                    className="text-xs text-red-300/90"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    Join Method: <span className="text-white">{branch.joinMethod}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 3: PUBLIC HANDBOOK & POSTER SPREAD
      ================================================================== */}
      <section
        id="handbook"
        className="border-t border-red-500/20 bg-[#090204] py-24 md:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-12">
          <div className="mb-12 flex flex-col justify-between gap-6 border-b border-red-500/20 pb-8 md:flex-row md:items-end">
            <div>
              <div
                className="mb-2 flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-red-400 uppercase"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Public Handbook · Doctrine &amp; Operations</span>
              </div>
              <h2
                className="text-4xl font-normal tracking-[0.02em] text-white sm:text-5xl"
                style={{ fontFamily: "'UnifrakturMaguntia', Georgia, serif" }}
              >
                Rites &amp; Regulations
              </h2>
            </div>

            <a
              href="https://docs.google.com/document/d/12y3fGoYQ65lpxiYCvrdWx2DZqY3aoqCxq2ZjW7hyjOs/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              style={{ clipPath: SHARP_BTN_CLIP }}
              className="group inline-flex self-start bg-red-500/50 p-[1px] transition hover:bg-red-400 md:self-auto"
            >
              <span
                style={{ clipPath: SHARP_BTN_INNER_CLIP }}
                className="inline-flex items-center gap-2 bg-[#140407] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-red-200 uppercase transition group-hover:bg-[#23060a]"
              >
                <span>Open Public Handbook</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left 8 Cols: Interactive Tabbed Handbook */}
            <div className="lg:col-span-8">
              <div
                role="tablist"
                aria-label="CotSK Public Handbook Sections"
                className="mb-8 flex flex-wrap gap-2 border-b border-red-500/20 pb-4"
              >
                {(
                  [
                    { id: 'deployments', label: 'Deployments & Forest Law' },
                    { id: 'conduct', label: 'Oath of Silence & Rules' },
                    { id: 'offerings', label: 'What We Offer' },
                  ] as const
                ).map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => selectTab(tab.id)}
                      style={{ clipPath: SHARP_BTN_CLIP }}
                      className={`group inline-flex p-[1px] transition focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:outline-none ${
                        active
                          ? 'bg-[#dc1424]'
                          : 'bg-red-500/35 hover:bg-red-400/75'
                      }`}
                    >
                      <span
                        style={{ clipPath: SHARP_BTN_INNER_CLIP }}
                        className={`px-5 py-2.5 text-xs font-bold tracking-[0.14em] uppercase transition ${
                          active
                            ? 'bg-[#dc1424] text-white'
                            : 'bg-[#120306] text-white/75 group-hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                key={activeTab}
                className={
                  swipeDir === 'right' ? 'animate-swipe-right' : 'animate-swipe-left'
                }
              >
                {activeTab === 'deployments' ? (
                  <div className="space-y-10">
                    <p className="text-lg leading-relaxed text-[#f0e0e0]/84">
                      The Children of the Scarlet King conduct regular deployments once or twice per
                      week, alternating between direct Foundation raids, covert spy infiltrations,
                      and forest perimeter occupation.
                    </p>

                    <div className="divide-y divide-red-500/15 border-y border-red-500/15">
                      {DEPLOYMENT_TYPES.map((dep) => (
                        <div key={dep.code} className="grid gap-3 py-6 sm:grid-cols-12">
                          <div className="sm:col-span-4">
                            <span
                              className="text-[11px] font-semibold tracking-[0.2em] text-red-400 uppercase"
                              style={{ fontFamily: "'JetBrains Mono', monospace" }}
                            >
                              {dep.code}
                            </span>
                            <h3
                              className="mt-1 text-2xl font-normal text-white"
                              style={{ fontFamily: "'UnifrakturMaguntia', Georgia, serif" }}
                            >
                              {dep.title}
                            </h3>
                          </div>
                          <p className="text-[17px] leading-relaxed text-[#f0e0e0]/84 sm:col-span-8">
                            {dep.body}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h3
                        className="mb-4 text-2xl font-normal tracking-[0.02em] text-red-300"
                        style={{ fontFamily: "'UnifrakturMaguntia', Georgia, serif" }}
                      >
                        Forest Territory Laws
                      </h3>
                      <ul className="divide-y divide-red-500/15 border-y border-red-500/15">
                        {FOREST_LAWS.map((law, i) => (
                          <li
                            key={law}
                            className="flex gap-4 py-4 text-[17px] leading-relaxed text-[#f0e0e0]/84"
                          >
                            <span
                              className="shrink-0 font-bold text-[#dc1424] tabular-nums"
                              style={{ fontFamily: "'JetBrains Mono', monospace" }}
                            >
                              0{i + 1}
                            </span>
                            <span>{law}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : activeTab === 'conduct' ? (
                  <div className="space-y-8">
                    <div className="divide-y divide-red-500/15 border-y border-red-500/15">
                      {CONDUCT_RULES.map((rule) => (
                        <div key={rule.title} className="py-5">
                          <h3
                            className="text-2xl font-normal text-white"
                            style={{ fontFamily: "'UnifrakturMaguntia', Georgia, serif" }}
                          >
                            {rule.title}
                          </h3>
                          <p className="mt-2 text-[17px] leading-relaxed text-[#f0e0e0]/84">
                            {rule.detail}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="border-l-2 border-[#dc1424] bg-[#120306] px-5 py-4">
                      <div
                        className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-red-400 uppercase"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                        <span>Strike Ladder</span>
                      </div>
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        <div className="border-l border-red-500/35 pl-3">
                          <div className="text-xs font-bold text-white">Strike 1</div>
                          <p className="mt-0.5 text-xs text-[#f0e0e0]/75">
                            Temporary deployment suspension / demotion
                          </p>
                        </div>
                        <div className="border-l border-[#dc1424] pl-3">
                          <div className="text-xs font-bold text-red-300">Strike 2</div>
                          <p className="mt-0.5 text-xs text-[#f0e0e0]/75">
                            Large demotion / Removal from CotSK
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <p className="text-lg leading-relaxed text-[#f0e0e0]/84">
                      Initiates accepted into the Camopi Church gain access to dedicated cultist
                      roleplay, custom equipment, and thaumaturgic operations on Site-416:
                    </p>
                    <ul className="divide-y divide-red-500/15 border-y border-red-500/15">
                      {OFFERINGS.map((item, idx) => (
                        <li
                          key={item}
                          className="flex items-center gap-4 py-4 text-lg text-white/92"
                        >
                          <span
                            className="text-xs font-bold text-[#dc1424] tabular-nums"
                            style={{ fontFamily: "'JetBrains Mono', monospace" }}
                          >
                            0{idx + 1}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Right 4 Cols: Official Vertical Poster */}
            <div className="lg:col-span-4">
              <div className="border border-red-500/35 bg-[#050102] p-2 shadow-[0_0_50px_rgba(220,20,36,0.16)]">
                <img
                  src="/images/cotsk-poster.jpg"
                  alt="Children of the Scarlet King propaganda poster: Blood for the Old Gods, Water for the New King"
                  width={1500}
                  height={2000}
                  loading="lazy"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: HIGH COMMAND SIGNATORIES
      ================================================================== */}
      <section className="border-t border-red-500/20 bg-[#060203] py-20">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-12">
          <div className="mb-12 text-center">
            <div
              className="text-[11px] font-semibold tracking-[0.26em] text-red-400 uppercase"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Handbook Signatories
            </div>
            <h2
              className="mt-2 text-3xl font-normal tracking-[0.02em] text-white sm:text-4xl"
              style={{ fontFamily: "'UnifrakturMaguntia', Georgia, serif" }}
            >
              Leadership of the Camopi Church
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 border-y border-red-500/20 py-10 sm:grid-cols-2 lg:grid-cols-4">
            {SIGNATORIES.map((sig) => (
              <div key={sig.handle} className="text-center">
                <div
                  className="text-3xl text-red-100"
                  style={{ fontFamily: sig.font }}
                >
                  {sig.handle}
                </div>
                <div
                  className="mt-2 text-[11px] font-semibold tracking-[0.2em] text-red-400 uppercase"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {sig.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 5: JOIN FOOTER
      ================================================================== */}
      <footer
        id="join"
        className="border-t border-red-500/25 bg-[#0a0204] py-20"
      >
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 px-6 sm:px-12 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <img
              src="/images/cotsk-logo.png"
              alt="Children of the Scarlet King Sigil"
              width={56}
              height={56}
              className="h-14 w-14 rounded-full border border-red-500/40 object-contain"
            />
            <div>
              <h2
                className="text-3xl font-normal tracking-[0.02em] text-white sm:text-4xl"
                style={{ fontFamily: "'UnifrakturMaguntia', Georgia, serif" }}
              >
                Answer the Seven Seals
              </h2>
              <p className="mt-1 text-base text-[#f0e0e0]/75">
                Join the Children of the Scarlet King Discord server and submit an application.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://forms.gle/a4utciD1Djt7FMax5"
              target="_blank"
              rel="noopener noreferrer"
              style={{ clipPath: SHARP_BTN_CLIP }}
              className="inline-flex items-center gap-2 bg-[#dc1424] px-6 py-3 text-xs font-bold tracking-[0.16em] text-white uppercase transition hover:bg-[#ff2438]"
            >
              <span>Application Form</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://discord.gg/gDAr6yzm75"
              target="_blank"
              rel="noopener noreferrer"
              style={{ clipPath: SHARP_BTN_CLIP }}
              className="group inline-flex bg-red-500/50 p-[1px] transition hover:bg-red-400"
            >
              <span
                style={{ clipPath: SHARP_BTN_INNER_CLIP }}
                className="inline-flex items-center gap-2 bg-[#140407] px-6 py-3 text-xs font-bold tracking-[0.16em] text-white uppercase transition group-hover:bg-[#23060a]"
              >
                <span>Join CotSK Discord</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
