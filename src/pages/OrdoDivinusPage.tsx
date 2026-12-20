import { useEffect, useState } from 'react';
import { ChevronRight, Cpu, ExternalLink, FileText, Shield, Skull } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { SubfactionsMenu } from '../components/SubfactionsMenu';

const NOTCH_OUTER =
  'polygon(10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px), 0 10px)';
const NOTCH_INNER =
  'polygon(9.5px 0, calc(100% - 9.5px) 0, 100% 9.5px, 100% calc(100% - 9.5px), calc(100% - 9.5px) 100%, 9.5px 100%, 0 calc(100% - 9.5px), 0 9.5px)';

const OFFERINGS = [
  'Take part in special events',
  'A better roleplaying experience',
  'Custom morphs',
  'Completely custom lore and faction',
];

const RELATIONS = [
  { code: 'FP', name: 'The Foundation', stance: 'Hostile', tone: 'text-red-400' },
  {
    code: 'FPA',
    name: 'Foundation Allies',
    stance: 'Assume Hostile Unless Told Not To',
    tone: 'text-red-300/85',
  },
  { code: 'GRU-P', name: 'GRU Division “P”', stance: 'Allies', tone: 'text-emerald-300' },
  { code: 'TSH', name: 'The Serpent’s Hand', stance: 'Allies', tone: 'text-emerald-300' },
  { code: 'SoTA', name: 'Sons of The Allfather', stance: 'Allies', tone: 'text-emerald-300' },
  { code: 'OWL', name: 'Order of the White Lotus', stance: 'Assailants', tone: 'text-amber-300' },
];

const AUTHORITY_ORDER = [
  {
    rank: '01',
    division: 'Fulgur Praefects',
    order: 'Order of The Inquisition (OoTI)',
    note: 'Highest authority across all Orders; empowered to detain, question, and enforce the Lex Magnus.',
  },
  {
    rank: '02',
    division: 'Legio Gladii',
    order: 'Order of The Machine / Mechanicum (OoTM)',
    note: 'Authority over all Ordo technology internally; external technology transactions require Mechanicum approval.',
  },
  {
    rank: '03',
    division: 'The Order of Death',
    order: 'Order of Death Mainforce (OoD)',
    note: 'Primary combative backbone stationed as the 5th Regiment (Death Brigade) at Site-416.',
  },
];

const OOD_RANKS = [
  { rank: 'Dominus Mortis', tier: 'HICOMM', limit: '1', req: 'Handpicked' },
  { rank: 'High Marshal', tier: 'HR', limit: '1', req: 'Handpicked' },
  { rank: 'Lord General', tier: 'HR', limit: '3', req: 'Handpicked' },
  { rank: 'Death Colonel', tier: 'HR', limit: '3', req: 'Handpicked' },
  { rank: 'Death Brigadier', tier: 'MR', limit: '6', req: 'Handpicked' },
  { rank: 'Death Baron', tier: 'MR', limit: '10', req: 'Handpicked' },
  { rank: 'Death Captain', tier: 'MR', limit: 'INF', req: 'Handpicked' },
  { rank: 'Death Lieutenant', tier: 'MR', limit: 'INF', req: 'Handpicked + 25 DEP' },
  { rank: 'Death Sergeant', tier: 'LR', limit: 'INF', req: '20 DEP' },
  { rank: 'Death Milenary', tier: 'LR', limit: 'INF', req: '15 DEP' },
  { rank: 'Death Knight', tier: 'LR', limit: 'INF', req: '11 DEP' },
  { rank: 'Death Corporal', tier: 'LR', limit: 'INF', req: '7 DEP' },
  { rank: 'Death Trooper', tier: 'LR', limit: 'INF', req: '3 DEP' },
  { rank: 'Death Guard', tier: 'LR', limit: 'INF', req: '0 DEP' },
];

const AVERNITE_RANKS = [
  { rank: 'Lord Commander', tier: 'HR', limit: '1' },
  { rank: 'Watchmaster', tier: 'HR', limit: '1' },
  { rank: 'Palatine', tier: 'MR', limit: '3' },
  { rank: 'Arch Militant', tier: 'MR', limit: '10' },
  { rank: 'Captain General', tier: 'MR', limit: '15' },
  { rank: 'General', tier: 'LR', limit: 'INF' },
  { rank: 'Centenary', tier: 'LR', limit: 'INF' },
  { rank: 'Vintenary', tier: 'LR', limit: 'INF' },
  { rank: 'Vanguard Prime', tier: 'LR', limit: 'INF' },
  { rank: 'Vanguard Veteran', tier: 'LR', limit: 'INF' },
  { rank: 'Vanguard', tier: 'LR', limit: 'INF' },
  { rank: 'Ensign', tier: 'T-LR', limit: 'INF' },
];

const LEGIO_RANKS = [
  { rank: 'Legion Master', tier: 'HICOMM', limit: '1' },
  { rank: 'Alpha Supremus', tier: 'HR', limit: '1' },
  { rank: 'Gladii Overseer', tier: 'HR', limit: '3' },
  { rank: 'Gamma Rex', tier: 'MR', limit: '4' },
  { rank: 'Gamma', tier: 'MR', limit: '10' },
  { rank: 'Eta', tier: 'MR', limit: 'INF' },
  { rank: 'Psi', tier: 'LR', limit: 'INF' },
  { rank: 'Omega', tier: 'LR', limit: 'INF' },
  { rank: 'Novici', tier: 'LR', limit: 'INF' },
];

const VIGILES_RANKS = [
  { rank: 'Colonel Majoris', tier: 'HR', limit: '1' },
  { rank: 'Colonel Minoris', tier: 'HR', limit: '2' },
  { rank: 'Taskmaster', tier: 'MR', limit: '6' },
  { rank: 'Regulator Majoris', tier: 'MR', limit: 'INF' },
  { rank: 'Regulator', tier: 'LR', limit: 'INF' },
  { rank: 'Enforcer Majoris', tier: 'LR', limit: 'INF' },
  { rank: 'Enforcer Minoris', tier: 'LR', limit: 'INF' },
  { rank: 'Conscript', tier: 'LR', limit: 'INF' },
];

const CARDINALS_RANKS = [
  { rank: 'High Arbiter', tier: 'HICOMM', limit: '1' },
  { rank: 'Colonel Majoris', tier: 'HR', limit: '1' },
  { rank: 'Colonel Minoris', tier: 'HR', limit: '2' },
  { rank: 'Taskmaster', tier: 'MR', limit: '6' },
  { rank: 'Regulator Majoris', tier: 'MR', limit: 'INF' },
];

const GUIDELINES = [
  {
    title: 'Professionalism & Common Sense',
    body: 'Represent the Ordo with discipline at all times. Attempting to exploit unwritten loopholes carries harsher HICOMM punishment.',
  },
  {
    title: 'Authority & Addressing Superiors',
    body: 'Obey all lawful orders unless they violate the Site-416 Manual of Operations or constitute heresy. Address superiors who outrank you by 3 to 4+ ranks as Sire or Lord.',
  },
  {
    title: 'Deployments & No Self-Deployments',
    body: 'Stick strictly to deployment objectives, uphold the Lex Sancta, and never self-deploy unless explicitly authorized. Adhere to Site-416 CTR and avoid fail-RP or meta-gaming.',
  },
  {
    title: 'Division Cap & VIP Refusal Protocol',
    body: 'Members may belong to at most two main divisions simultaneously (subdivisions do not count). Order of Death operatives may refuse a VIP order only if it violates the Liber Primus, risks the VIP’s safety, threatens Ordo integrity, or comes from a lower-ranked VIP.',
  },
];

type CodexTab = 'ood' | 'legio' | 'praefects' | 'guidelines';

export default function OrdoDivinusPage() {
  const { flipTo } = usePageFlip();
  const [activeTab, setActiveTab] = useState<CodexTab>('ood');
  const [swipeDir, setSwipeDir] = useState<'left' | 'right'>('right');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Ordo Divinus · Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/ordo-logo.png';
  }, []);

  const tabOrder: CodexTab[] = ['ood', 'legio', 'praefects', 'guidelines'];
  const selectTab = (next: CodexTab) => {
    if (next === activeTab) return;
    setSwipeDir(tabOrder.indexOf(next) > tabOrder.indexOf(activeTab) ? 'right' : 'left');
    setActiveTab(next);
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[#07070b] text-[#ebe7f2] antialiased selection:bg-[#6b4e8e]/45 selection:text-white"
    >
      {/* =================================================================
          HERO: FULL-BLEED FORMATION & TRANSHUMAN IMPERIAL CREST
      ================================================================== */}
      <section className="relative flex min-h-[100vh] w-full flex-col justify-between overflow-hidden bg-[#07070b]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/images/ordo-formation.jpg"
            alt="Ordo Divinus operatives assembled in formation before their augmented commander"
            width={1768}
            height={882}
            className="h-full w-full object-cover object-center opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(7,7,11,0.82) 0%, rgba(12,10,20,0.45) 40%, rgba(7,7,11,0.78) 76%, #07070b 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 44%, rgba(107,78,142,0.22) 0%, rgba(7,7,11,0.58) 72%)',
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
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:outline-none"
          >
            <img
              src="/images/ordo-logo.png"
              alt="Ordo Divinus Crest"
              width={34}
              height={34}
              className="h-8.5 w-8.5 rounded-full object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">Ordo Divinus</span>
          </a>

          <nav
            aria-label="Ordo Divinus Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-white/15 bg-[#100f18]/80 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <SubfactionsMenu />
            <a href="#overview" className="transition-colors hover:text-purple-200">
              Overview
            </a>
            <a href="#orders" className="transition-colors hover:text-purple-200">
              Orders
            </a>
            <a href="#liber-primus" className="transition-colors hover:text-purple-200">
              Liber Primus
            </a>
            <a href="#join" className="transition-colors hover:text-purple-200">
              Join
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/UwaaRcVTyM"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-purple-300/25 bg-[#100f18]/80 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:border-purple-300/60 hover:bg-purple-950/50 focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-[#100f18]/80 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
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

        {/* Center Crest & Monumental Title */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1280px] flex-col items-center px-6 pt-20 pb-16 text-center sm:px-12">
          <img
            src="/images/ordo-logo.png"
            alt="Ordo Divinus Crest"
            width={116}
            height={116}
            className="mb-6 h-24 w-24 rounded-full border border-purple-300/30 object-contain opacity-95 drop-shadow-[0_0_30px_rgba(147,112,219,0.35)] sm:h-28 sm:w-28"
          />

          <h1
            className="bg-gradient-to-b from-white via-[#dfd7ee] to-[#8c78b3] bg-clip-text text-[clamp(44px,8.5vw,124px)] leading-[0.94] font-extrabold tracking-[0.08em] text-transparent uppercase"
            style={{ fontFamily: "'Cinzel', Georgia, serif" }}
          >
            The Ordo Divinus
          </h1>

          <p
            className="mt-5 max-w-2xl text-xl italic tracking-[0.04em] text-[#e5dff0]/88 sm:text-2xl"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            “Weakness is a choice. Secure your place in the new world.”
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://discord.gg/UwaaRcVTyM"
              target="_blank"
              rel="noopener noreferrer"
              style={{ clipPath: NOTCH_OUTER }}
              className="inline-flex items-center gap-2 bg-[#e8e4f0] px-7 py-3 text-xs font-bold tracking-[0.18em] text-[#07070b] uppercase transition hover:bg-white focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:outline-none"
            >
              <span>Join the Ordo</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href="#liber-primus"
              style={{ clipPath: NOTCH_OUTER }}
              className="group inline-flex bg-[#9b85c2]/55 p-[1px] transition hover:bg-[#c5b3e6] focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:outline-none"
            >
              <span
                style={{ clipPath: NOTCH_INNER }}
                className="inline-flex items-center gap-2 bg-[#0e0d16] px-7 py-3 text-xs font-bold tracking-[0.18em] text-[#ebe7f2] uppercase transition group-hover:bg-[#191626]"
              >
                <span>Liber Primus</span>
                <ChevronRight className="h-3.5 w-3.5 text-[#b59ee0]" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 1: OVERVIEW, OFFERINGS & DIPLOMATIC RELATIONS
      ================================================================== */}
      <section id="overview" className="border-t border-white/10 bg-[#090910] py-24 md:py-28">
        <div className="mx-auto max-w-[1280px] space-y-16 px-6 sm:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="space-y-4 lg:col-span-5">
              <div
                className="text-[11px] font-semibold tracking-[0.24em] text-[#b59ee0] uppercase"
                style={{ fontFamily: "'Chakra Petch', sans-serif" }}
              >
                Praise the Visionary · Ave Ordo
              </div>
              <h2
                className="text-3xl font-bold tracking-[0.04em] text-white uppercase sm:text-5xl"
                style={{ fontFamily: "'Cinzel', Georgia, serif" }}
              >
                Pursuit of Perfection
              </h2>
              <p className="text-sm leading-relaxed text-white/65">
                Founded by <strong className="text-white">The Visionary</strong> and led in the
                Site-416 sector by <strong className="text-white">The Regiarch</strong>.
              </p>
            </div>

            <div className="space-y-4 border-l-2 border-[#7b62a8] pl-5 text-[15px] leading-relaxed text-white/80 lg:col-span-7">
              <p>
                The <strong className="text-white">Ordo Divinus (OD)</strong> is an ancient
                collective dating centuries back, centered on bringing about a new, perfect world.
                Through the Visionary’s knowledge, the Ordo commands advanced genetic engineering,
                biotechnology, and cybernetics far beyond the current era, routinely augmenting its
                own members into transhuman beings.
              </p>
              <p>
                Stationed near Site-416 in direct opposition to the Foundation, the Ordo’s primary
                on-site objective is locating and extracting anything of value to its cause:
                anomalies, anomalous artifacts, high-value targets, and classified intelligence.
              </p>
            </div>
          </div>

          {/* Offerings + Relations Side-by-Side Borderless Ledger */}
          <div className="grid grid-cols-1 gap-12 border-t border-white/10 pt-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3
                className="mb-5 text-lg font-bold tracking-[0.08em] text-white uppercase"
                style={{ fontFamily: "'Chakra Petch', sans-serif" }}
              >
                What We Offer
              </h3>
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {OFFERINGS.map((item, idx) => (
                  <li key={item} className="flex items-center gap-4 py-3.5 text-sm text-white/85">
                    <span
                      className="text-xs font-semibold text-[#b59ee0] tabular-nums"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <h3
                className="mb-5 text-lg font-bold tracking-[0.08em] text-white uppercase"
                style={{ fontFamily: "'Chakra Petch', sans-serif" }}
              >
                Faction Relations
              </h3>
              <div className="divide-y divide-white/10 border-y border-white/10">
                {RELATIONS.map((rel) => (
                  <div
                    key={rel.code}
                    className="grid grid-cols-[72px_1fr_auto] items-baseline gap-4 py-3.5 text-sm"
                  >
                    <span
                      className="text-xs font-bold tracking-wider text-white/45"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {rel.code}
                    </span>
                    <span className="font-medium text-white">{rel.name}</span>
                    <span
                      className={`text-right text-xs font-semibold tracking-wider uppercase ${rel.tone}`}
                      style={{ fontFamily: "'Chakra Petch', sans-serif" }}
                    >
                      {rel.stance}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: THE THREE ORDERS & MAIN DIVISIONS
      ================================================================== */}
      <section id="orders" className="border-t border-white/10 bg-[#07070b] py-24 md:py-28">
        <div className="mx-auto max-w-[1280px] space-y-20 px-6 sm:px-12">
          {/* Authority Table */}
          <div>
            <div className="mb-10 flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
              <div>
                <div
                  className="mb-2 text-[11px] font-semibold tracking-[0.24em] text-[#b59ee0] uppercase"
                  style={{ fontFamily: "'Chakra Petch', sans-serif" }}
                >
                  Chain of Authority · Max 2 Main Divisions
                </div>
                <h2
                  className="text-3xl font-bold tracking-[0.04em] text-white uppercase sm:text-5xl"
                  style={{ fontFamily: "'Cinzel', Georgia, serif" }}
                >
                  The Three Orders
                </h2>
              </div>
              <p className="text-xs text-white/55">
                Initiates enter as Neophytes before joining one of the three foundational Orders.
              </p>
            </div>

            <div className="divide-y divide-white/10 border-b border-white/10">
              {AUTHORITY_ORDER.map((item) => (
                <div
                  key={item.rank}
                  className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:items-baseline"
                >
                  <div className="flex items-baseline gap-4 md:col-span-4">
                    <span
                      className="text-sm font-bold text-[#b59ee0] tabular-nums"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {item.rank}
                    </span>
                    <h3
                      className="text-xl font-bold text-white"
                      style={{ fontFamily: "'Cinzel', Georgia, serif" }}
                    >
                      {item.division}
                    </h3>
                  </div>
                  <div
                    className="text-xs font-semibold tracking-wider text-white/55 uppercase md:col-span-3"
                    style={{ fontFamily: "'Chakra Petch', sans-serif" }}
                  >
                    {item.order}
                  </div>
                  <p className="text-sm text-white/75 md:col-span-5">{item.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* DIVISION 1: ORDER OF DEATH MAINFORCE + SUBDIVISIONS */}
          <div className="grid grid-cols-1 gap-10 border-t border-white/10 pt-16 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-7">
              <div
                className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-red-400 uppercase"
                style={{ fontFamily: "'Chakra Petch', sans-serif" }}
              >
                <Skull className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Order of Death · 5th Regiment “Death Brigade”</span>
              </div>
              <h3
                className="text-3xl font-bold text-white sm:text-4xl"
                style={{ fontFamily: "'Cinzel', Georgia, serif" }}
              >
                Order of Death Mainforce
              </h3>
              <p className="border-l-2 border-red-500/70 pl-5 text-[15px] leading-relaxed text-white/80">
                The primary militant backbone of Ordo Divinus at Site-416, led by Dominus Mortis{' '}
                <strong className="text-white">GeneralMarkus55</strong>. Indoctrinated soldiers who
                have given both their life and death to the Visionary, guarding Ordo VIPs and
                eliminating direct threats under an active <strong className="text-white">Oath of Silence (OoS)</strong>{' '}
                (broken only if a VIP’s wellbeing is jeopardized).
              </p>

              <div className="grid gap-5 border-t border-white/10 pt-5 sm:grid-cols-2">
                <div className="border-l border-red-400/50 pl-4">
                  <div className="text-sm font-bold text-white">Avernite Scions</div>
                  <div
                    className="mt-0.5 text-[11px] text-red-300/80"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    Lord Commander: Firecraft_2 · Tryouts Only
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-white/70">
                    Elite heavy-weaponry spearhead subdivision equipped with exceptionally advanced
                    technology for high-intensity operations beyond standard Mainforce capacity.
                  </p>
                </div>
                <div className="border-l border-white/30 pl-4">
                  <div className="text-sm font-bold text-white">Umbral Legion</div>
                  <div
                    className="mt-0.5 text-[11px] text-white/60"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    Grandmaster: GeneralMarkuss55 · Tryouts Only
                  </div>
                  <p className="mt-2 text-xs italic leading-relaxed text-white/70">
                    “They who is many.” Specialized Order of Death subdivision accessible strictly
                    through tryouts to existing Mainforce members.
                  </p>
                </div>
              </div>

              <p
                className="text-xs text-white/60"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Entry: <span className="text-white">Applications or Tryouts</span>
              </p>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="overflow-hidden border border-white/15 bg-[#0c0c14]">
                <img
                  src="/images/ordo-death.jpg"
                  alt="Order of Death Lieutenant in black cybernetic power armor with glowing red optics"
                  width={901}
                  height={401}
                  loading="lazy"
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="overflow-hidden border border-white/15 bg-[#0c0c14]">
                <img
                  src="/images/ordo-hero.jpg"
                  alt="Order of Death Death Colonel and tactical squad"
                  width={978}
                  height={228}
                  loading="lazy"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* DIVISION 2: LEGIO GLADII (STAGGERED LEFT EMBLEM) */}
          <div className="grid grid-cols-1 gap-10 border-t border-white/10 pt-16 lg:grid-cols-12 lg:items-center">
            <div className="flex justify-center lg:col-span-4">
              <div className="flex h-64 w-64 items-center justify-center border border-[#4a6fa5]/30 bg-[#0b0f18] p-6">
                <img
                  src="/images/ordo-legio.png"
                  alt="Legio Gladii Mechanicum cogwheel and gladius crest"
                  width={512}
                  height={512}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            <div className="space-y-5 lg:col-span-8">
              <div
                className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#7ea6e0] uppercase"
                style={{ fontFamily: "'Chakra Petch', sans-serif" }}
              >
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Order of The Machine · Militarized Arm of the Mechanicum</span>
              </div>
              <h3
                className="text-3xl font-bold text-white sm:text-4xl"
                style={{ fontFamily: "'Cinzel', Georgia, serif" }}
              >
                Legio Gladii
              </h3>
              <p className="border-l-2 border-[#4a6fa5] pl-5 text-[15px] leading-relaxed text-white/80">
                Led by Legion Master <strong className="text-white">Acuatilegen</strong>, the Legio
                Gladii are heavily augmented cybernetic and biological soldiers who have largely
                forsaken humanity in service to the Mechanicum. They provide battlefield engineering
                and medical support while securing worthwhile technologies and artifacts.
              </p>

              <div className="grid gap-5 border-t border-white/10 pt-5 sm:grid-cols-2">
                <div className="border-l border-[#4a6fa5]/60 pl-4">
                  <div className="text-sm font-bold text-white">Cohort Aedifex</div>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">
                    Battle engineers responsible for constructing fortifications and technical
                    infrastructure on the battlefield.
                  </p>
                </div>
                <div className="border-l border-[#4a6fa5]/60 pl-4">
                  <div className="text-sm font-bold text-white">Cohort Sarcio</div>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">
                    Combat medical cohort tasked with stabilizing and healing allied forces during
                    active engagements.
                  </p>
                </div>
              </div>

              <p
                className="text-xs text-white/60"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Entry: <span className="text-white">Application or Tryout</span>
              </p>
            </div>
          </div>

          {/* DIVISION 3: FULGUR PRAEFECTS (STAGGERED RIGHT BANNER) */}
          <div className="grid grid-cols-1 gap-10 border-t border-white/10 pt-16 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-6">
              <div
                className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#b59ee0] uppercase"
                style={{ fontFamily: "'Chakra Petch', sans-serif" }}
              >
                <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Order of The Inquisition · Enforcers of the Lex Magnus</span>
              </div>
              <h3
                className="text-3xl font-bold text-white sm:text-4xl"
                style={{ fontFamily: "'Cinzel', Georgia, serif" }}
              >
                Fulgur Praefects
              </h3>
              <p className="border-l-2 border-[#7b62a8] pl-5 text-[15px] leading-relaxed text-white/80">
                Led by High Arbiter <strong className="text-white">GermanEmpire13</strong>, the
                Fulgur Praefects are the war branch of the Inquisition. Heavily indoctrinated, they
                keep watch over all deployed members, rally troops, root out treachery, and enforce
                the Lex Magnus with unwavering tenacity.
              </p>

              <div className="grid gap-5 border-t border-white/10 pt-5 sm:grid-cols-2">
                <div className="border-l border-[#7b62a8]/70 pl-4">
                  <div className="text-sm font-bold text-white">Vigiles</div>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">
                    Inquisition troopers carrying out the Lex Magnus on the field while protecting
                    deployed Cardinals.
                  </p>
                </div>
                <div className="border-l border-[#7b62a8]/70 pl-4">
                  <div className="text-sm font-bold text-white">Cardinals</div>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">
                    Field officers holding authority to restore morale, issue directives, and
                    persecute dissidents or traitors.
                  </p>
                </div>
              </div>

              <p
                className="text-xs text-white/60"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Entry:{' '}
                <span className="text-white">
                  Entrant Applications (Cardinals: Regulator+ handpicked by Colonel Majoris+)
                </span>
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-[#7b62a8]/35 bg-[#1b1416]">
                <img
                  src="/images/ordo-praefects.jpg"
                  alt="Fulgur Praefects banner: Only the Guilty Run From Us"
                  width={2000}
                  height={888}
                  loading="lazy"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 3: INTERACTIVE LIBER PRIMUS CODEX
      ================================================================== */}
      <section
        id="liber-primus"
        className="border-t border-white/10 bg-[#090910] py-24 md:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-12">
          <div className="mb-10 flex flex-col justify-between gap-5 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <div
                className="mb-2 flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-[#b59ee0] uppercase"
                style={{ fontFamily: "'Chakra Petch', sans-serif" }}
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>The Supreme Book · Mandatory Member Reference</span>
              </div>
              <h2
                className="text-3xl font-bold tracking-[0.04em] text-white uppercase sm:text-5xl"
                style={{ fontFamily: "'Cinzel', Georgia, serif" }}
              >
                Liber Primus
              </h2>
            </div>

            <a
              href="https://docs.google.com/document/d/1T5Ts5NjVtjoivzvonlaG8ygXK2iJk99Dt-oJrMtTmS8/edit?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              style={{ clipPath: NOTCH_OUTER }}
              className="group inline-flex self-start bg-[#9b85c2]/55 p-[1px] transition hover:bg-[#c5b3e6] md:self-auto"
            >
              <span
                style={{ clipPath: NOTCH_INNER }}
                className="inline-flex items-center gap-2 bg-[#0e0d16] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#ebe7f2] uppercase transition group-hover:bg-[#191626]"
              >
                <span>Open Liber Primus Doc</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          </div>

          {/* 4-Tab Bar */}
          <div
            role="tablist"
            aria-label="Liber Primus Chapters"
            className="mb-10 flex flex-wrap gap-2.5 border-b border-white/10 pb-5"
          >
            {(
              [
                { id: 'ood', label: 'Order of Death Ranks' },
                { id: 'legio', label: 'Legio Gladii Ranks' },
                { id: 'praefects', label: 'Fulgur Praefects Ranks' },
                { id: 'guidelines', label: 'Guidelines & Protocol' },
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
                  style={{ clipPath: NOTCH_OUTER }}
                  className={`inline-flex p-[1px] transition focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:outline-none ${
                    active ? 'bg-[#e8e4f0]' : 'bg-white/20 hover:bg-[#b59ee0]/70'
                  }`}
                >
                  <span
                    style={{ clipPath: NOTCH_INNER }}
                    className={`px-5 py-2.5 text-xs font-bold tracking-[0.14em] uppercase transition ${
                      active
                        ? 'bg-[#e8e4f0] text-[#07070b]'
                        : 'bg-[#0e0d16] text-white/75 hover:text-white'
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
            className={swipeDir === 'right' ? 'animate-swipe-right' : 'animate-swipe-left'}
          >
            {activeTab === 'ood' ? (
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h3
                    className="mb-4 text-lg font-bold tracking-[0.06em] text-white uppercase"
                    style={{ fontFamily: "'Chakra Petch', sans-serif" }}
                  >
                    Order of Death Mainforce (Deployment-Based + MR+ Handpick)
                  </h3>
                  <div className="divide-y divide-white/10 border-y border-white/10">
                    {OOD_RANKS.map((r) => (
                      <div
                        key={r.rank}
                        className="grid grid-cols-[1fr_76px_54px_140px] items-baseline gap-3 py-2.5 text-xs sm:text-sm"
                      >
                        <span className="font-semibold text-white">{r.rank}</span>
                        <span
                          className="text-xs text-red-300/85"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          {r.tier}
                        </span>
                        <span
                          className="text-xs text-white/55 tabular-nums"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          [{r.limit}]
                        </span>
                        <span
                          className="text-right text-xs text-white/70"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          {r.req}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <h3
                    className="mb-4 text-lg font-bold tracking-[0.06em] text-white uppercase"
                    style={{ fontFamily: "'Chakra Petch', sans-serif" }}
                  >
                    Avernite Scions (Handpicked)
                  </h3>
                  <div className="divide-y divide-white/10 border-y border-white/10">
                    {AVERNITE_RANKS.map((r) => (
                      <div
                        key={r.rank}
                        className="grid grid-cols-[1fr_72px_54px] items-baseline gap-3 py-2.5 text-xs sm:text-sm"
                      >
                        <span className="font-semibold text-white">{r.rank}</span>
                        <span
                          className="text-xs text-white/65"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          {r.tier}
                        </span>
                        <span
                          className="text-right text-xs text-white/55 tabular-nums"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          [{r.limit}]
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : activeTab === 'legio' ? (
              <div className="max-w-2xl">
                <h3
                  className="mb-4 text-lg font-bold tracking-[0.06em] text-white uppercase"
                  style={{ fontFamily: "'Chakra Petch', sans-serif" }}
                >
                  Legio Gladii Hierarchy &amp; Rank Limits
                </h3>
                <div className="divide-y divide-white/10 border-y border-white/10">
                  {LEGIO_RANKS.map((r) => (
                    <div
                      key={r.rank}
                      className="grid grid-cols-[1fr_84px_64px] items-baseline gap-4 py-3 text-sm"
                    >
                      <span className="font-semibold text-white">{r.rank}</span>
                      <span
                        className="text-xs text-[#7ea6e0]"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {r.tier}
                      </span>
                      <span
                        className="text-right text-xs text-white/55 tabular-nums"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        [{r.limit}]
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : activeTab === 'praefects' ? (
              <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
                <div>
                  <h3
                    className="mb-4 text-lg font-bold tracking-[0.06em] text-white uppercase"
                    style={{ fontFamily: "'Chakra Petch', sans-serif" }}
                  >
                    Vigiles (Handpicked Promotions)
                  </h3>
                  <div className="divide-y divide-white/10 border-y border-white/10">
                    {VIGILES_RANKS.map((r) => (
                      <div
                        key={r.rank}
                        className="grid grid-cols-[1fr_84px_64px] items-baseline gap-4 py-3 text-sm"
                      >
                        <span className="font-semibold text-white">{r.rank}</span>
                        <span
                          className="text-xs text-[#b59ee0]"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          {r.tier}
                        </span>
                        <span
                          className="text-right text-xs text-white/55 tabular-nums"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          [{r.limit}]
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3
                    className="mb-4 text-lg font-bold tracking-[0.06em] text-white uppercase"
                    style={{ fontFamily: "'Chakra Petch', sans-serif" }}
                  >
                    Cardinals (Regulator+ Recommended / Handpicked)
                  </h3>
                  <div className="divide-y divide-white/10 border-y border-white/10">
                    {CARDINALS_RANKS.map((r) => (
                      <div
                        key={r.rank}
                        className="grid grid-cols-[1fr_84px_64px] items-baseline gap-4 py-3 text-sm"
                      >
                        <span className="font-semibold text-white">{r.rank}</span>
                        <span
                          className="text-xs text-[#b59ee0]"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          {r.tier}
                        </span>
                        <span
                          className="text-right text-xs text-white/55 tabular-nums"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          [{r.limit}]
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-white/10 border-y border-white/10">
                {GUIDELINES.map((g, idx) => (
                  <div key={g.title} className="grid gap-3 py-6 md:grid-cols-12">
                    <div className="flex items-baseline gap-3 md:col-span-4">
                      <span
                        className="text-xs font-bold text-[#b59ee0] tabular-nums"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        0{idx + 1}
                      </span>
                      <h3
                        className="text-base font-bold text-white"
                        style={{ fontFamily: "'Chakra Petch', sans-serif" }}
                      >
                        {g.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-white/78 md:col-span-8">{g.body}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: LIBER PRIMUS AUTHORS & JOIN FOOTER
      ================================================================== */}
      <footer id="join" className="border-t border-white/15 bg-[#07070b] py-20">
        <div className="mx-auto max-w-[1280px] space-y-14 px-6 sm:px-12">
          <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-12 sm:grid-cols-2">
            <div>
              <div
                className="text-3xl text-[#e8e4f0]"
                style={{ fontFamily: '"Great Vibes", cursive' }}
              >
                deathclaw_416
              </div>
              <div
                className="mt-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#b59ee0] uppercase"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                The Visionary · KomradeAce (Liber Primus Rewriter)
              </div>
            </div>
            <div>
              <div
                className="text-3xl text-[#e8e4f0]"
                style={{ fontFamily: '"Dancing Script", cursive' }}
              >
                Whity_Noob
              </div>
              <div
                className="mt-1.5 text-[11px] font-semibold tracking-[0.2em] text-white/55 uppercase"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Former Dominus Vincula · “Sonaj Cyssius” (Original Author)
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <img
                src="/images/ordo-logo.png"
                alt="Ordo Divinus Crest"
                width={52}
                height={52}
                className="h-13 w-13 rounded-full border border-purple-300/30 object-contain"
              />
              <div>
                <h2
                  className="text-2xl font-bold tracking-[0.04em] text-white uppercase sm:text-3xl"
                  style={{ fontFamily: "'Cinzel', Georgia, serif" }}
                >
                  Secure Your Place in the New World
                </h2>
                <p className="mt-1 text-sm text-white/65">
                  Join the Ordo Divinus communications server to view open division applications or
                  upcoming tryouts.
                </p>
              </div>
            </div>

            <a
              href="https://discord.gg/UwaaRcVTyM"
              target="_blank"
              rel="noopener noreferrer"
              style={{ clipPath: NOTCH_OUTER }}
              className="inline-flex items-center gap-2 bg-[#e8e4f0] px-7 py-3 text-xs font-bold tracking-[0.18em] text-[#07070b] uppercase transition hover:bg-white"
            >
              <span>Join Ordo Divinus Discord</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
