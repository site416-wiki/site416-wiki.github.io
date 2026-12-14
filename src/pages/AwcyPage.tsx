import { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { SubfactionsMenu } from '../components/SubfactionsMenu';

const HEAD_OF_FACTION = [
  {
    code: '[HMoA]',
    title: 'High Magistrate of Art',
    desc: 'Supreme executive rank of the movement [WIP].',
  },
  {
    code: '[HoC]',
    title: 'Head of Council',
    desc: 'Holds the highest authority in The High Art Council and acts as representative for “Sommes-Nous Devenus Magnifiques?”',
  },
  {
    code: '[DoA]',
    title: 'Director of Arts',
    desc: 'Represents the entire anart community, serving as the voice of anart and guiding the Council’s direction.',
  },
  {
    code: '[CoR]',
    title: 'Creator of RENA',
    desc: 'Creator of the anomalous living-painting series “RENA” and master fighter safeguarding the movement’s artists.',
  },
];

interface DivisionRank {
  tier: string;
  code: string;
  title: string;
  note: string;
  req: string;
}

interface DivisionTab {
  id: string;
  label: string;
  entry: string;
  summary: string;
  ranks: DivisionRank[];
}

const DIVISION_TABS: DivisionTab[] = [
  {
    id: 'anartist',
    label: 'Official Anartist',
    entry: 'Entry Application (Primary Division)',
    summary:
      'The primary division every member enters first. Creatives capable of crafting anomalous art with precision, pushing beyond conventional rules to create reality with equal intensity.',
    ranks: [
      { tier: 'HR', code: '[TM]', title: 'The Magnificent', note: '“A work of art is the trace of a magnificent struggle.”', req: 'Handpicked (1)' },
      { tier: 'HR', code: '[Co]', title: 'Cognito', note: '“Art is dangers.”', req: 'HR Application & Handpicked (2)' },
      { tier: 'MR', code: '[TSoC]', title: 'The Sake of Chaos', note: '“Art for Art’s sake!”', req: 'Handpicked (2)' },
      { tier: 'MR', code: '[TSc]', title: 'The Showcase', note: '“The performance is the beauty of art.”', req: 'Handpicked (2)' },
      { tier: 'MR', code: '[TC]', title: 'The Completion', note: '“True art is never truly finished, but rather abandoned.”', req: '120 Points' },
      { tier: 'MR', code: '[L]', title: 'Lethality', note: '“The object of art is not to reproduce reality, but to create a reality of the same intensity.”', req: '90 Points + Application' },
      { tier: 'LR', code: '[IB]', title: 'Inherit Beauty', note: '“The aim of art is to represent not the outward appearance of things, but their inward significance.”', req: '50 Points' },
      { tier: 'LR', code: '[TT]', title: 'The Truth', note: '“To send light into the darkness of men’s hearts: such is the duty of the artist.”', req: '35 Points' },
      { tier: 'LR', code: '[TR]', title: 'The Realisation', note: '“Art is not what you see, but what you make others see.”', req: '25 Points (Self-Depo App)' },
      { tier: 'LR', code: '[TB]', title: 'The Breakthrough', note: '“Creativity takes courage.”', req: '15 Points' },
      { tier: 'LR', code: '[TD]', title: 'The Doubted', note: '“Every child is an artist, the problem is staying an artist when you grow up.”', req: '10 Points' },
      { tier: 'LR', code: '[TCr]', title: 'The Creation', note: '“Every artist dips his brush in his own soul, and paints his own nature into his pictures.”', req: '5 Points' },
      { tier: 'LR', code: '[TI]', title: 'The Inspired', note: '“Art washes away from the soul the dust of everyday life.”', req: 'Entry Application' },
    ],
  },
  {
    id: 'rena',
    label: 'RENA',
    entry: 'Tryouts · Living Paintings',
    summary:
      'A series of living anomalous paintings created by ███ to serve as AWCY?’s main protection squadron. The first and strongest masterpiece was “The Chaos Rose”; every subsequent piece is a mirror copy forged to defend the High Art Council and its artists.',
    ranks: [
      { tier: 'HR', code: '[FS]', title: 'First Stroke', note: 'The first stroke of paint added to RENA. The strongest of fighters.', req: 'Handpicked (1)' },
      { tier: 'HR', code: '[TOC]', title: 'The Original Canvas', note: 'The original canvas used to paint RENA, infused with its powers.', req: 'HR Applications (2)' },
      { tier: 'MR', code: '[TOP]', title: 'The Original Pallet', note: 'The original set of colours used to paint RENA.', req: 'Handpicked (2)' },
      { tier: 'MR', code: '[RsW]', title: 'Rena’s Witness', note: 'Individuals granted power by witnessing the original beauty of RENA’s creation.', req: '150 Points' },
      { tier: 'MR', code: '[RsV]', title: 'Rena’s Vanguard', note: 'Primary protector of The Creator of RENA.', req: '120 Points' },
      { tier: 'MR', code: '[RsC]', title: 'Rena’s Continuation', note: 'The first continuation of the RENA series; those below are mirror copies.', req: '90 Points + MR App' },
      { tier: 'LR', code: '[TP]', title: 'The Product', note: 'Finished continuations of the original painting.', req: '50 Points' },
      { tier: 'LR', code: '[TCa]', title: 'The Canvas', note: 'A canvas crafted to resemble the original.', req: '40 Points (Self-Depo App)' },
      { tier: 'LR', code: '[TC]', title: 'The Colour', note: 'Colours mixed to match the original palette.', req: '25 Points' },
      { tier: 'LR', code: '[TL]', title: 'The Line', note: 'The line work of the continuations.', req: '20 Points' },
      { tier: 'LR', code: '[TS]', title: 'The Sketch', note: 'The sketch drawn to resemble the original.', req: '15 Points' },
      { tier: 'LR', code: '[TD]', title: 'The Draft', note: 'The draft that is yet to come.', req: 'Entry Tryouts' },
    ],
  },
  {
    id: 'council',
    label: 'The High Art Council',
    entry: 'Application · Activity-Based Promotions',
    summary:
      'Owners of the once-in-10-years exhibition “Sommes-Nous Devenus Magnifiques?” Created for preservation, protection, and funding, the Council takes 60% of creator revenue to fund exhibits and decide which works earn placement.',
    ranks: [
      { tier: 'HR', code: '[DoAdv]', title: 'Director of Advertisement', note: 'Leader of the Promotional Branch.', req: 'Activity / Leadership' },
      { tier: 'HR', code: '[DoF]', title: 'Director of Finance', note: 'Leader of the Finance Branch.', req: 'Activity / Leadership' },
      { tier: 'HR', code: '[DoP]', title: 'Director of Preservation', note: 'Leader of the Art History Branch.', req: 'Activity / Leadership' },
      { tier: 'MR', code: '[SPS]', title: 'Senior Promotional Specialist', note: 'Senior Promotional Branch officer.', req: 'Activity-Based' },
      { tier: 'MR', code: '[SFA]', title: 'Senior Finance Advisor', note: 'Senior Finance Branch officer.', req: 'Activity-Based' },
      { tier: 'MR', code: '[SP]', title: 'Senior Preservationist', note: 'Senior Art History Branch officer.', req: 'Activity-Based' },
      { tier: 'LR', code: '[PS]', title: 'Promotional Specialist', note: 'Promotional Branch specialist.', req: 'Activity-Based' },
      { tier: 'LR', code: '[FA]', title: 'Finance Advisor', note: 'Finance Branch specialist.', req: 'Activity-Based' },
      { tier: 'LR', code: '[P]', title: 'Preservationist', note: 'Art History Branch specialist.', req: 'Activity-Based' },
      { tier: 'LR', code: '[JPS / JFA / JP]', title: 'Junior Branch Specialists', note: 'Junior Promotional, Finance, and Preservation tracks.', req: 'Branch Application' },
      { tier: 'LR', code: '[CM]', title: 'Council Member', note: 'Eligible to apply for a specialized Council branch.', req: 'Activity-Based' },
      { tier: 'LR', code: '[JCM]', title: 'Junior Council Member', note: 'New blood of the High Art Council.', req: 'Entry Application' },
    ],
  },
];

const RP_ETHOS = [
  'Ranks do not have to be followed In-Roleplay, though Out-Of-Roleplay commands must still be respected.',
  'New members enter with limited lore knowledge and grow as an emerging anartist.',
  'All acquired items must be logged in Item Logs, and deals require a signed waiver.',
  'Some RENA paintings may appear human; place yourself and your art above all else.',
  'Points System: 2 points per 30 minutes of official deployment; 1 point per 30 minutes of self-deployment.',
];

export default function AwcyPage() {
  const { flipTo } = usePageFlip();
  const [tabIdx, setTabIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right'>('left');

  useEffect(() => {
    document.title = 'Are We Cool Yet? | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/awcy-logo.png';
    window.scrollTo(0, 0);
  }, []);

  const handleSelectTab = (nextIdx: number) => {
    if (nextIdx === tabIdx) return;
    setSwipeDir(nextIdx > tabIdx ? 'left' : 'right');
    setTabIdx(nextIdx);
  };

  const activeTab = DIVISION_TABS[tabIdx] ?? DIVISION_TABS[0];

  return (
    <div id="top" className="min-h-screen bg-[#080506] text-[#f6f2ed]">
      {/* FULL-BLEED ANARTIST GALLERY HERO */}
      <section className="relative h-screen min-h-[700px] w-full bg-[#080506]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/awcy-hero.jpg"
            alt="Are We Cool Yet? Anartist Collective Lineup"
            width={1024}
            height={518}
            className="h-full w-full object-cover object-center [filter:brightness(0.84)_contrast(1.08)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,5,6,0.82) 0%, rgba(8,5,6,0.10) 26%, rgba(8,5,6,0.22) 72%, rgba(8,5,6,0.98) 100%)',
            }}
          />
        </div>

        {/* CENTERED 3-COLUMN NAVBAR */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:outline-none"
          >
            <img
              src="/images/awcy-logo.png"
              alt="AWCY? Emblem"
              width={36}
              height={36}
              className="h-9 w-9 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Are We Cool Yet?
            </span>
          </a>

          <nav
            aria-label="AWCY? Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-red-500/30 bg-[#14080b]/85 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <SubfactionsMenu currentPath="/subfactions/awcy" />
            <a href="#awcy-manifesto" className="transition-colors hover:text-red-300">
              Manifesto
            </a>
            <a href="#awcy-divisions" className="transition-colors hover:text-red-300">
              Divisions
            </a>
            <a href="#awcy-ethos" className="transition-colors hover:text-red-300">
              Exhibit
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/VmmnsFHu7u"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-[#14080b]/85 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-red-500/20 focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-red-500/30 bg-[#14080b]/85 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:flex"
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

        {/* HAND-PAINTED BRUSH MOTTO AT BOTTOM */}
        <div className="pointer-events-none absolute inset-x-0 bottom-8 z-20 flex flex-col items-center px-6 text-center">
          <p
            style={{
              fontFamily: '"Caveat", cursive',
              textShadow: '-2px 0 rgba(56,189,248,0.4), 2px 0 rgba(220,38,38,0.85), 0 4px 16px rgba(0,0,0,0.95)',
            }}
            className="text-3xl font-bold tracking-wide text-[#f6f2ed] sm:text-5xl"
          >
            “Art for Art’s Sake!”
          </p>
        </div>
      </section>

      {/* MANIFESTO & DECENNIAL EXHIBIT */}
      <section id="awcy-manifesto" className="mx-auto max-w-[1400px] px-6 py-24 sm:px-12">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <h1
              style={{
                textShadow: '-2px 0 rgba(34,211,238,0.45), 2px 0 rgba(239,68,68,0.75)',
              }}
              className="text-4xl font-black tracking-tight text-white sm:text-6xl"
            >
              “₳ⱤɆ ₩Ɇ ₵ØØⱠ ɎɆ₮?”
            </h1>

            <p
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
              className="text-2xl leading-snug italic text-white/90 sm:text-3xl"
            >
              The Foundation’s work is <span className="line-through decoration-red-500/80">containment</span>.
              We wish to <span className="text-red-400 not-italic font-semibold">comprehend</span>,
              to seek the beauty of the anomalous and showcase it in the perfect exhibit.
            </p>

            <p className="text-sm leading-relaxed text-[#f6f2ed]/75">
              Known to outsiders as “Art Terrorists,” AWCY? is an avant-garde anomalous art
              movement operating under the quiet oversight of The High Art Council. We offer
              protection, infinite space to create, design, compose, and perform, and the chance to
              earn a place in the once-in-10-years exhibition:{' '}
              <em className="text-white">“Sommes-Nous Devenus Magnifiques?”</em>
            </p>

            <p className="font-mono text-xs tracking-widest text-red-400/80 uppercase">
              [ - radio cuts off - ]
            </p>
          </div>

          {/* PINNED EXHIBITION POSTER WITH CHROMATIC OFFSET */}
          <figure className="relative mx-auto max-w-sm rotate-[0.8deg] transition-transform duration-300 hover:rotate-0">
            <div className="border border-white/25 bg-[#12090c] p-2.5 shadow-[-6px_6px_0px_rgba(34,211,238,0.22),6px_-6px_0px_rgba(220,38,38,0.5)]">
              <img
                src="/images/awcy-poster.jpg"
                alt="Join Us! AWCY? Art For Art's Sake Poster"
                width={440}
                height={512}
                className="h-auto w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between font-mono text-[11px] text-white/50">
              <span>PLATE I · RECRUITMENT POSTER</span>
              <span className="text-red-400/80">MIXED MEDIA</span>
            </figcaption>
          </figure>
        </div>

        {/* HEAD OF FACTION [HC] */}
        <div className="mt-24 border-t border-white/10 pt-14">
          <h2
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
            className="text-3xl font-semibold italic text-white sm:text-4xl"
          >
            Curators &amp; Head of Faction
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {HEAD_OF_FACTION.map((hc) => (
              <div key={hc.code} className="border-t border-red-500/40 pt-4">
                <p className="font-mono text-xs font-bold text-red-400">{hc.code}</p>
                <h3 className="mt-1 text-lg font-bold text-white">{hc.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/70">{hc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY EXHIBITION & BESPOKE BRUSH-STROKE DIVISION SELECTOR */}
      <section
        id="awcy-divisions"
        className="mx-auto max-w-[1400px] space-y-20 border-t border-white/10 px-6 py-24 sm:px-12"
      >
        {/* ASYMMETRIC GALLERY WALL */}
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <figure className="-rotate-[0.6deg] transition-transform duration-300 hover:rotate-0">
            <div className="overflow-hidden border border-white/20 bg-[#12090c] p-2 shadow-[-5px_5px_0px_rgba(220,38,38,0.35)]">
              <img
                src="/images/awcy-pair.jpg"
                alt="AWCY? Official Anartist and RENA Enlistee on Site-416"
                width={605}
                height={388}
                className="h-72 w-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 flex justify-between font-mono text-[11px] text-white/50">
              <span>PLATE II · ANARTIST &amp; RENA</span>
              <span>SITE-416</span>
            </figcaption>
          </figure>

          <figure className="rotate-[0.6deg] transition-transform duration-300 hover:rotate-0">
            <div className="overflow-hidden border border-white/20 bg-[#12090c] p-2 shadow-[5px_5px_0px_rgba(34,211,238,0.22)]">
              <img
                src="/images/awcy-rena-snow.jpg"
                alt="RENA Operatives Deployed in the Snow Perimeter"
                width={1426}
                height={1071}
                className="h-72 w-full object-cover object-center"
              />
            </div>
            <figcaption className="mt-2.5 flex justify-between font-mono text-[11px] text-white/50">
              <span>PLATE III · RENA PERIMETER</span>
              <span>LIVING PAINTINGS</span>
            </figcaption>
          </figure>
        </div>

        {/* HAND-PAINTED BRUSH-UNDERLINE GALLERY TABS (NO GENERIC BOXES/PILLS) */}
        <div>
          <h2
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
            className="text-3xl font-semibold tracking-tight text-white sm:text-5xl"
          >
            Divisions &amp; Hierarchy
          </h2>

          <div className="mt-8 flex flex-wrap items-end gap-8 border-b border-white/10 pb-4 sm:gap-12">
            {DIVISION_TABS.map((tab, idx) => {
              const active = tabIdx === idx;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectTab(idx)}
                  className="group relative pb-3 text-left focus-visible:outline-none"
                >
                  <span
                    style={{ fontFamily: '"Cormorant Garamond", serif' }}
                    className={`block text-2xl font-semibold transition-all duration-200 sm:text-3xl ${
                      active
                        ? 'text-white'
                        : 'text-white/45 group-hover:-rotate-1 group-hover:text-white/85'
                    }`}
                  >
                    {tab.label}
                  </span>
                  {active ? (
                    <svg
                      viewBox="0 0 180 12"
                      fill="none"
                      aria-hidden="true"
                      className="absolute right-0 -bottom-1 left-0 h-3 w-full text-red-500"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M2 8.5C42 2.5 118 1.5 178 7.5"
                        stroke="currentColor"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  ) : null}
                </button>
              );
            })}
          </div>

          <div
            key={activeTab.id}
            className={`mt-10 ${swipeDir === 'left' ? 'animate-swipe-left' : 'animate-swipe-right'}`}
          >
            <div className="max-w-4xl space-y-2">
              <p className="font-mono text-xs tracking-wider text-red-400 uppercase">
                {activeTab.entry}
              </p>
              <p className="text-sm leading-relaxed text-white/80">{activeTab.summary}</p>
            </div>

            <div className="mt-8 divide-y divide-white/10 border-t border-white/10">
              {activeTab.ranks.map((r) => (
                <div
                  key={`${r.code}-${r.title}`}
                  className="grid gap-3 py-4 transition-colors hover:bg-white/[0.02] md:grid-cols-[56px_240px_1fr_190px] md:items-baseline"
                >
                  <span className="font-mono text-xs font-bold text-red-400">{r.tier}</span>
                  <div>
                    <span className="text-sm font-bold text-white">{r.title}</span>{' '}
                    <span className="font-mono text-xs text-white/45">{r.code}</span>
                  </div>
                  <p
                    style={{ fontFamily: '"Cormorant Garamond", serif' }}
                    className="text-base italic text-white/80"
                  >
                    {r.note}
                  </p>
                  <span className="font-mono text-xs text-white/55 md:text-right">{r.req}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ROLEPLAY ETHOS & HAND-STENCILED EXHIBITION CTA FOOTER */}
      <footer
        id="awcy-ethos"
        className="mx-auto max-w-[1400px] border-t border-white/10 px-6 py-20 sm:px-12"
      >
        <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:items-start">
          <div>
            <h2
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
              className="text-4xl font-semibold italic tracking-tight text-white sm:text-5xl"
            >
              Create Your Masterpiece
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Join the official AWCY? Discord server to apply as an Official Anartist, try out for
              RENA, or petition The High Art Council for the next decennial exhibit.
            </p>

            {/* CUSTOM SCREENPRINT-OFFSET TORN-EDGE GALLERY STAMP BUTTON */}
            <a
              href="https://discord.gg/VmmnsFHu7u"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative mt-8 inline-block focus-visible:outline-none"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-red-600/80 transition-transform duration-200 group-hover:translate-x-0 group-hover:translate-y-0"
                style={{
                  clipPath: 'polygon(1% 4%, 99% 0%, 98% 94%, 0% 100%)',
                }}
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-1 -translate-y-1 bg-cyan-400/35 transition-transform duration-200 group-hover:translate-x-0 group-hover:translate-y-0"
                style={{
                  clipPath: 'polygon(0% 2%, 100% 6%, 99% 98%, 2% 96%)',
                }}
              />
              <span
                className="relative inline-flex items-center gap-2.5 bg-[#f6f2ed] px-7 py-3 font-mono text-xs font-black tracking-[0.18em] text-[#080506] uppercase transition-colors group-hover:bg-white"
                style={{
                  clipPath: 'polygon(0% 3%, 100% 0%, 99% 96%, 1% 100%)',
                }}
              >
                Enter the Exhibit
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          </div>

          <div className="space-y-3 border-l-2 border-red-600/60 pl-5">
            <h3 className="font-mono text-xs font-bold tracking-wider text-red-400 uppercase">
              Roleplay Ethos &amp; Points
            </h3>
            <ul className="space-y-2.5 text-xs leading-relaxed text-white/75">
              {RP_ETHOS.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
