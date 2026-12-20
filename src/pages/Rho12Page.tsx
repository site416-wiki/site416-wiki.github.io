import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink, Globe, ShieldAlert } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { SubfactionsMenu } from '../components/SubfactionsMenu';

const BRANCHES = [
  {
    code: 'RSV',
    name: 'Rho-12 Vanguard',
    focus: 'Mainforce Combative Arm',
    note: 'Core assault and site-raid force. Cannot self-deploy (minimum 3-4 operatives); Lieutenant+ may host deployments. Cadets have 3 weeks to reach Private.',
    applyUrl: 'https://docs.google.com/forms/d/1Gj90klt78fEohvg5mR0VbWWAQAl-L9aX2OaUSPiuWXE/edit',
    applyLabel: 'Vanguard Application',
  },
  {
    code: 'RFW',
    name: 'Rho-12 Farwatch',
    focus: 'Intelligence, Counter-Intel & Logistics',
    note: 'Shapes conflict before it begins through misinformation, manipulation, tarpitting, and double agents. May self-deploy for spying; R1 Investigator+ may host deployments. 13+ required.',
    applyUrl: 'https://forms.gle/7h72TgRZGqrvT2Ge6',
    applyLabel: 'Farwatch Application',
  },
  {
    code: 'RSF',
    name: 'Rho-12 Special Forces',
    focus: 'Black-Ops Spearhead',
    note: 'Handpicked elite strike operators executing high-risk ambushes and extraction raids. Cannot self-deploy; Major+ may host deployments.',
    applyUrl: '',
    applyLabel: 'Internal Handpick Only',
  },
];

const SUB_APPLICATIONS = [
  {
    label: 'Research Sub-Division Application',
    href: 'https://docs.google.com/forms/d/e/1FAIpQLSevbIRviHb2uqAKvZSTQ_TUb_e_DuvZggFD7D2EwlS9-7-xDw/viewform?usp=publish-editor',
  },
  {
    label: 'Engineer Sub-Division Application',
    href: 'https://docs.google.com/forms/d/e/1FAIpQLSdJTt0is334RCNZz_-CVPjHVIxFtgGoEtt_IQKWlecYODV77w/viewform?usp=publish-editor',
  },
];

const ARCHIVE_RECORDS = [
  {
    id: 'R12-LORE-001',
    title: 'Rho-12: The Grace (Foundation File)',
    summary: 'Origins, ideology, command structure, and strategic objectives.',
    href: 'https://docs.google.com/document/d/1_GDYvCn1-rZWYzztStsKfNkZeBKejLqP283FJnx_Sms/edit?tab=t.0',
  },
  {
    id: 'R12-LORE-002',
    title: 'PROJECT: DEADMAN',
    summary: 'Juggernaut programme re-deploying deceased operatives as armored juggernaut units.',
    href: 'https://docs.google.com/document/d/1ycZVEiyPGAnT8gca0e3g_-TnJoh_vlRbRoXWo9IhVMc/edit?tab=t.mm83qzxjq4iq',
  },
  {
    id: 'R12-EQP-001',
    title: 'GRACE-IS · Intercom Suppression System',
    summary: 'Intercom malware engineered to disrupt all facility Public Address systems for ~10 minutes.',
    href: 'https://docs.google.com/document/d/1FB-DQ6jWeF3v-08OwD_CqL364yPSPCdJpRLbS4rhKhU/edit?tab=t.ioiboju6bkp1',
  },
  {
    id: 'R12-EQP-002',
    title: 'GRACE-G · Timed Demolition Device',
    summary: 'Custom explosive device engineered to target heavy facility infrastructure such as generators.',
    href: 'https://docs.google.com/document/d/1bC96JM3QyxqZFJSVHg_XCCot1KokaKxrCc7E2OCD6_I/edit?tab=t.e4gerhltektd',
  },
];

const POINT_EVENTS = [
  { activity: 'Lore Events', pts: '5 pts' },
  { activity: 'Raid', pts: '4 pts' },
  { activity: 'Deployments / Events', pts: '3 pts' },
  { activity: 'Assist Tryout', pts: '2 pts' },
  { activity: 'General / Combat Training / Off-Site', pts: '1 pt' },
];

const RSV_RANKS = [
  { rank: 'General', tier: 'HR', req: '150 pts · Handpicked + Commander' },
  { rank: 'Lieutenant General', tier: 'HR', req: '135 pts · Handpicked' },
  { rank: 'Major General', tier: 'HR', req: '120 pts · Handpicked' },
  { rank: 'Colonel', tier: 'HR', req: '105 pts' },
  { rank: 'Colonel Lieutenant', tier: 'HR', req: '80 pts' },
  { rank: 'Major', tier: 'HMR', req: '70 pts' },
  { rank: 'Captain', tier: 'HMR', req: '60 pts' },
  { rank: 'Lieutenant', tier: 'HMR', req: '50 pts · Host Auth' },
  { rank: 'Second Lieutenant', tier: 'MR', req: '40 pts' },
  { rank: 'Staff Sergeant', tier: 'MR', req: '30 pts' },
  { rank: 'Sergeant', tier: 'LR', req: '24 pts' },
  { rank: 'Corporal', tier: 'LR', req: '18 pts' },
  { rank: 'Lance Corporal', tier: 'LR', req: '12 pts' },
  { rank: 'Private', tier: 'LR', req: '6 pts' },
  { rank: 'Cadet', tier: 'LR', req: 'Passed Tryout (3-week window)' },
];

const RSF_RANKS = [
  { rank: 'Senior Operations Officer', tier: 'HR', req: 'Handpicked + Commander' },
  { rank: 'Officer', tier: 'HR', req: 'Handpicked' },
  { rank: 'Major', tier: 'HMR', req: '50 pts · Host Auth' },
  { rank: 'Lieutenant', tier: 'MR', req: '35 pts' },
  { rank: 'Specialist', tier: 'LR', req: '20 pts' },
  { rank: 'Operative', tier: 'LR', req: '10 pts' },
  { rank: 'Junior Operative', tier: 'LR', req: 'Handpicked' },
];

const GROUP_RELATIONS = [
  {
    name: 'The SCP Foundation',
    status: 'NEGATIVE',
    tone: 'text-amber-300',
    note: 'Referred to as “Traitors” for abandoning Alexander Thomas; viewed as reckless for hoarding dangerous anomalies instead of terminating them.',
  },
  {
    name: 'The Serpent’s Hand',
    status: 'TERMINATION',
    tone: 'text-red-400',
    note: 'Opposed in absolute terms for advocating anomaly rights; all operatives are to be captured or terminated.',
  },
  {
    name: 'Children of the Scarlet King',
    status: 'TERMINATION',
    tone: 'text-red-400',
    note: 'Classified as an extreme existential threat to humanity; capture or terminate without hesitation.',
  },
  {
    name: 'Are We Cool Yet?',
    status: 'NEGATIVE',
    tone: 'text-amber-300',
    note: 'Anomalous art anarchists selling dangerous works to high bidders; Rho-12 aims to destroy their works and disrupt production.',
  },
  {
    name: 'Ordo Divinus',
    status: 'NEUTRAL',
    tone: 'text-zinc-300',
    note: 'Shared enemies and overlapping pragmatism despite skepticism toward transhumanism; Rho-12 will fight alongside them when needed.',
  },
];

const POLITICAL_PATRONS = [
  {
    entity: 'MoD of the Russian Federation',
    relation: 'Political Patron',
    summary:
      'Offers discreet under-the-table funding so the SCP Foundation never becomes the sole unchecked authority over the anomalous.',
  },
  {
    entity: 'Ministry of Defense of Kazakhstan',
    relation: 'National Sovereignty',
    summary:
      'Supports Rho-12 to break the Foundation’s global monopoly on anomalous research and preserve regional political independence.',
  },
  {
    entity: 'Government of India Ministry of Defence',
    relation: 'Strategic Defence Partner',
    summary:
      'Provides substantial financial backing and military vehicles in exchange for strategic defense cooperation.',
  },
  {
    entity: 'Ministry of National Defense Algeria',
    relation: 'Regional Political Counterbalance',
    summary:
      'Funds Rho-12 to restrict Foundation influence across North Africa and preserve domestic sovereignty.',
  },
  {
    entity: 'Marshall, Carter & Dark Ltd.',
    relation: 'Secretive Business Contact',
    summary:
      'Private mutual-benefit channel trading funding and political introductions for anomalous intelligence.',
  },
  {
    entity: 'United Nations Global Occult Coalition',
    relation: 'Ideological Partner',
    summary:
      'Discreetly supplies funds, vehicles, and Type-Blue ammunition in exchange for mercenary operations and intelligence against TSH and CotSK.',
  },
];

const RESOURCE_SECTORS = [
  {
    sector: 'Sector I · Base Metals',
    items: [
      ['Iron', '60 KG', '$0.12 / KG'],
      ['Manganese', '60 KG', '$0.20 / KG'],
      ['Nickel', '60 KG', '$19 / KG'],
      ['Copper', '60 KG', '$17 / KG'],
      ['Lead', '60 KG', '$2.50 / KG'],
      ['Tin', '60 KG', '$35 / KG'],
      ['Bauxite', '60 KG', '$0.06 / KG'],
    ],
  },
  {
    sector: 'Sector II · Precious & Industrial',
    items: [
      ['Gold', '60 KG', '$150,000.00 / KG'],
      ['Silver', '60 KG', '$1,800 / KG'],
      ['Lithium', '60 KG', '$15 / KG'],
      ['Titanium', '60 KG', '$12 / KG'],
      ['Graphite', '60 KG', '$1.50 / KG'],
      ['Chromium', '60 KG', '$0.25 / KG'],
      ['Quartz / Feldspar / Fluorite / Phosphate', '60 KG', '$0.10–$0.30 / KG'],
    ],
  },
  {
    sector: 'Sector III & IV · Strategic & Nuclear',
    items: [
      ['Platinum (Sector III)', '60 KG', '$53,000.00 / KG'],
      ['Cobalt (Sector III)', '60 KG', '$38 / KG'],
      ['Copper / Lithium / Graphite (Sector III)', '60 KG', '$1.50–$17 / KG'],
      ['Uranium · Nuclear Fuel (Sector IV)', '60 KG', '$10,000 / KG'],
    ],
  },
];

type ArchiveTab = 'dissaray' | 'ranks' | 'relations' | 'patrons' | 'resources';

export default function Rho12Page() {
  const { flipTo } = usePageFlip();
  const [activeTab, setActiveTab] = useState<ArchiveTab>('dissaray');
  const [swipeDir, setSwipeDir] = useState<'left' | 'right'>('right');

  // Google Material-style stretch-and-retract ink bar
  const tabRefs = useRef<Record<ArchiveTab, HTMLButtonElement | null>>({
    dissaray: null,
    ranks: null,
    relations: null,
    patrons: null,
    resources: null,
  });
  const [inkBar, setInkBar] = useState<{ left: number; width: number }>({ left: 0, width: 0 });
  const inkTimerRef = useRef<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Rho-12 “The Grace” · Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/rho12-logo.png';
  }, []);

  useEffect(() => {
    const syncBar = () => {
      const btn = tabRefs.current[activeTab];
      if (btn) setInkBar({ left: btn.offsetLeft, width: btn.offsetWidth });
    };
    syncBar();
    window.addEventListener('resize', syncBar);
    return () => window.removeEventListener('resize', syncBar);
    // Only sync on mount & resize so selectTab controls the stretch-then-retract animation
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const tabOrder: ArchiveTab[] = ['dissaray', 'ranks', 'relations', 'patrons', 'resources'];
  const selectTab = (next: ArchiveTab) => {
    if (next === activeTab) return;
    const prevBtn = tabRefs.current[activeTab];
    const nextBtn = tabRefs.current[next];
    setSwipeDir(tabOrder.indexOf(next) > tabOrder.indexOf(activeTab) ? 'right' : 'left');
    if (prevBtn && nextBtn) {
      if (inkTimerRef.current) window.clearTimeout(inkTimerRef.current);
      const startLeft = Math.min(prevBtn.offsetLeft, nextBtn.offsetLeft);
      const endRight = Math.max(
        prevBtn.offsetLeft + prevBtn.offsetWidth,
        nextBtn.offsetLeft + nextBtn.offsetWidth
      );
      // Step 1: extend across to span both old and new tabs
      setInkBar({ left: startLeft, width: endRight - startLeft });
      setActiveTab(next);
      // Step 2: retract cleanly into target tab
      inkTimerRef.current = window.setTimeout(() => {
        setInkBar({ left: nextBtn.offsetLeft, width: nextBtn.offsetWidth });
      }, 210);
    } else {
      setActiveTab(next);
    }
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[#0c0d10] text-[#f1f2f5] antialiased selection:bg-[#dfc05b]/40 selection:text-white"
    >
      {/* =================================================================
          HERO: GREENLAND ARCTIC ARMOR & STACKED WHITE/GOLD "THE GRACE"
      ================================================================== */}
      <section className="relative flex min-h-[100vh] w-full flex-col justify-between overflow-hidden bg-[#0c0d10]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/images/rho12-arctic.jpg"
            alt="Rho-12 The Grace armored column and fighter jet operating across Greenland snowfields"
            width={1920}
            height={1080}
            className="h-full w-full object-cover object-center opacity-75"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(12,13,16,0.72) 0%, rgba(12,13,16,0.22) 38%, rgba(12,13,16,0.82) 78%, #0c0d10 100%)',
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
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-[#dfc05b] focus-visible:outline-none"
          >
            <img
              src="/images/rho12-logo.png"
              alt="Rho-12 The Grace Emblem"
              width={34}
              height={34}
              className="h-8.5 w-8.5 rounded-full object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Rho-12 “The Grace”
            </span>
          </a>

          <nav
            aria-label="Rho-12 Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-white/15 bg-[#12141a]/80 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <SubfactionsMenu />
            <a href="#origin" className="transition-colors hover:text-[#dfc05b]">
              Origin
            </a>
            <a href="#branches" className="transition-colors hover:text-[#dfc05b]">
              Branches
            </a>
            <a href="#records" className="transition-colors hover:text-[#dfc05b]">
              Records
            </a>
            <a href="#join" className="transition-colors hover:text-[#dfc05b]">
              Join
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/tcfEWdy6hf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#dfc05b]/35 bg-[#12141a]/80 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:border-[#dfc05b] hover:bg-[#1e212b] focus-visible:ring-2 focus-visible:ring-[#dfc05b] focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-[#12141a]/80 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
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

        {/* Brutalist Two-Tone Stacked "THE / GRACE" Lockup */}
        <div className="relative z-20 mx-auto w-full max-w-[1280px] px-6 pt-24 pb-16 sm:px-12">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div
                className="mb-4 text-xs font-semibold tracking-[0.24em] text-[#dfc05b] uppercase"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                RHO-12 · ITTOQQORTOORMIIT, GREENLAND · EST. 1972
              </div>
              <h1 className="text-[clamp(56px,9.5vw,132px)] leading-[0.88] font-black uppercase">
                <span className="tracking-[-0.10em] text-[#f3f4f6]">THE</span>{' '}
                <span className="tracking-[-0.04em] text-[#dfc05b]">GRACE</span>
              </h1>
              <p className="mt-4 max-w-xl text-sm font-medium tracking-[0.06em] text-white/75 uppercase">
                Global Redemption Association and Control Enforcement
              </p>
            </div>

            <div className="space-y-5 border-l border-white/20 pl-6 lg:col-span-5">
              <p className="text-base leading-relaxed text-white/85">
                “We don’t make exceptions.” Formerly MTF Rho-12, turned rogue after the betrayal of
                Alexander Thomas. Dedicated to the complete eradication of every party that extorts
                or threatens humanity.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://discord.gg/tcfEWdy6hf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-[#dfc05b] px-6 py-3 text-xs font-extrabold tracking-[0.16em] text-[#0c0d10] uppercase transition hover:bg-[#edd275]"
                >
                  <span>Join Rho-12 Discord</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="#records"
                  className="inline-flex items-center gap-2 rounded-[2px] border border-white/30 bg-[#12141a]/85 px-6 py-3 text-xs font-bold tracking-[0.16em] text-white uppercase transition hover:border-[#dfc05b] hover:text-[#dfc05b]"
                >
                  <span>Intelligence Archive</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 1: 1972 ORIGIN, EQUIPMENT & NO EXCEPTIONS POSTER
      ================================================================== */}
      <section id="origin" className="border-t border-white/12 bg-[#101217] py-24 md:py-28">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-6 sm:px-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-8 lg:col-span-7">
            <div>
              <h2 className="text-4xl font-black tracking-[-0.03em] text-white uppercase sm:text-5xl">
                Independence Is <span className="text-[#dfc05b]">Engineered.</span>
              </h2>
            </div>

            <div className="space-y-4 border-l-2 border-[#dfc05b] pl-5 text-[15px] leading-relaxed text-white/80">
              <p>
                Formed in <strong className="text-white">1972</strong> by{' '}
                <strong className="text-white">Alexander Thomas</strong> to counter a surge in
                anomalies and ontokinetics, Mobile Task Force Rho-12 operated under the Foundation
                until a cognitohazard recontainment mission alongside MTF Nu-7 (“Hammer Down”).
                During evacuation, Alexander Thomas was left behind by Nu-7 and later found dead by
                his own operatives.
              </p>
              <p>
                In the aftermath, a figure known only as{' '}
                <strong className="text-[#dfc05b]">“The Overwatch”</strong> assumed command and
                turned Rho-12 permanently against the Foundation, concluding that hoarding
                anomalies instead of terminating them extorts humanity and endangers the world.
              </p>
              <p>
                Headquartered near <strong className="text-white">Ittoqqortoormiit, Greenland</strong>
                , Rho-12 funds its arsenal through offensive operations against enemies of
                humanity, raiding and sabotaging sites while maintaining strict operational secrecy.
              </p>
            </div>

            {/* Public Archive Dossiers (GRACE-IS, GRACE-G, PROJECT: DEADMAN, IRON HARVEST) */}
            <div className="border-t border-white/12 pt-8">
              <div
                className="mb-4 text-xs font-semibold tracking-[0.2em] text-white/55 uppercase"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                TECHNICAL &amp; LORE DOSSIERS · PROJECT: IRON HARVEST
              </div>
              <div className="divide-y divide-white/10 border-y border-white/10">
                {ARCHIVE_RECORDS.map((rec) => (
                  <a
                    key={rec.id}
                    href={rec.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between gap-2 py-4 transition-colors hover:bg-white/[0.03] sm:flex-row sm:items-center sm:px-3"
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <span
                          className="text-[11px] font-bold text-[#dfc05b]"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          {rec.id}
                        </span>
                        <span className="text-sm font-bold text-white group-hover:text-[#dfc05b]">
                          {rec.title}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-white/65">{rec.summary}</p>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-white/40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#dfc05b]"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-white/15 bg-[#0c0d10]">
              <img
                src="/images/rho12-poster.jpg"
                alt="Rho-12 The Grace poster: No Exceptions 2026 Vanguard Farwatch Special Forces S416 One Step Ahead"
                width={1296}
                height={1728}
                loading="lazy"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: BRANCHES & DIRECT APPLICATIONS + MASKED SQUAD
      ================================================================== */}
      <section id="branches" className="border-t border-white/12 bg-[#0c0d10] py-24 md:py-28">
        <div className="mx-auto max-w-[1280px] space-y-14 px-6 sm:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-6">
              <h2 className="text-4xl font-black tracking-[-0.03em] text-white uppercase sm:text-5xl">
                Vanguard. Farwatch. <span className="text-[#dfc05b]">Special Forces.</span>
              </h2>
              <p className="text-sm leading-relaxed text-white/75">
                Every branch operates under an active Non-Disclosure Agreement (NDA). Led by
                Faction Leader <strong className="text-white">Ver_t1g</strong>, Rho-12 also
                maintains specialized Research and Engineering sub-divisions.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-2">
                {SUB_APPLICATIONS.map((app) => (
                  <a
                    key={app.label}
                    href={app.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-[2px] border border-white/20 bg-[#14161d] px-4 py-2 text-xs font-semibold text-white/85 transition hover:border-[#dfc05b] hover:text-[#dfc05b]"
                  >
                    <span>{app.label}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-white/15 bg-[#090a0d]">
                <img
                  src="/images/rho12-masks.jpg"
                  alt="Rho-12 masked covert operatives in low light"
                  width={1408}
                  height={955}
                  loading="lazy"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {BRANCHES.map((b) => (
              <div
                key={b.code}
                className="grid grid-cols-1 gap-5 py-8 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-4">
                  <span
                    className="text-xs font-bold tracking-[0.2em] text-[#dfc05b]"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {b.code}
                  </span>
                  <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-white">
                    {b.name}
                  </h3>
                  <p className="text-xs text-white/55">{b.focus}</p>
                </div>
                <p className="text-sm leading-relaxed text-white/78 md:col-span-5">{b.note}</p>
                <div className="md:col-span-3 md:text-right">
                  {b.applyUrl ? (
                    <a
                      href={b.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-[2px] border border-[#dfc05b]/60 bg-[#14161d] px-4 py-2.5 text-xs font-bold tracking-[0.12em] text-[#dfc05b] uppercase transition hover:bg-[#dfc05b] hover:text-[#0c0d10]"
                    >
                      <span>{b.applyLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      className="text-xs font-semibold tracking-wider text-white/50 uppercase"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {b.applyLabel}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 3: 5-TAB INTELLIGENCE ARCHIVE & RESOURCE LEDGER
      ================================================================== */}
      <section id="records" className="border-t border-white/12 bg-[#101217] py-24 md:py-28">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-12">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-white/12 pb-8 md:flex-row md:items-end">
            <div>
              <h2 className="text-4xl font-black text-white uppercase sm:text-5xl">
                <span className="tracking-[-0.10em] text-[#f3f4f6]">THE</span>{' '}
                <span className="tracking-[-0.03em] text-[#dfc05b]">ARCHIVE</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href="https://docs.google.com/document/d/10RpGaNy6bS5qWBgAC9_vTiK4JyUJsFuuDBSdUrjJgp0/edit?usp=drivesdk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-white/20 px-4 py-2 text-xs font-semibold text-white/85 hover:border-[#dfc05b] hover:text-[#dfc05b]"
              >
                <span>Handbook Doc</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://docs.google.com/spreadsheets/d/1A2kX1XsSvvaPHjS_qeOy3sEMx-nNAbAa7fONfO1uDRQ/edit?usp=drivesdk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#dfc05b]/45 px-4 py-2 text-xs font-semibold text-[#dfc05b] hover:bg-[#dfc05b] hover:text-[#0c0d10]"
              >
                <span>Resources Sheet</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Elastic Stretch-and-Retract Tab Strip (Google Material style) */}
          <div
            role="tablist"
            aria-label="Rho-12 Intelligence Archive Tabs"
            className="relative mb-10 flex flex-wrap gap-x-7 gap-y-2 border-b border-white/12"
          >
            {(
              [
                { id: 'dissaray', label: 'Operation DISSARAY' },
                { id: 'ranks', label: 'Ranks & Points' },
                { id: 'relations', label: 'Group Relations' },
                { id: 'patrons', label: 'Political Patrons' },
                { id: 'resources', label: 'Resources & Trade' },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectTab(tab.id)}
                  className={`pb-3.5 text-xs font-bold tracking-[0.16em] uppercase transition-colors focus-visible:outline-none ${
                    active ? 'text-[#dfc05b]' : 'text-white/55 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 h-[2px] bg-[#dfc05b] transition-all duration-200 ease-in-out"
              style={{ left: inkBar.left, width: inkBar.width }}
            />
          </div>

          <div
            key={activeTab}
            className={swipeDir === 'right' ? 'animate-swipe-right' : 'animate-swipe-left'}
          >
            {activeTab === 'dissaray' ? (
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-6">
                  <div
                    className="text-xs font-bold tracking-[0.18em] text-[#dfc05b] uppercase"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    SITE-109, GREENLAND · MAY 12, 1992 · TWO DAYS BEFORE
                  </div>
                  <p className="text-sm leading-relaxed text-white/80">
                    Continuous anonymous cyberattacks crippled Site-109, leaking classified files
                    onto the public web and sowing paranoia among high command. An outside
                    anti-terrorism specialist arrived as a saving “grace”, earning complete trust
                    and mapping every info-bank before transmitting:
                  </p>
                  <blockquote
                    className="border-l-2 border-[#dfc05b] bg-[#161922] px-4 py-3 text-xs leading-relaxed text-[#dfc05b]"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    “RFW-Angel to RFW-Jester, everything is ready, operation DISSARAY concluded
                    with no trouble, you are free to continue.”
                  </blockquote>
                </div>

                <div className="space-y-5 lg:col-span-6">
                  <div
                    className="text-xs font-bold tracking-[0.18em] text-red-400 uppercase"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    SITE-109, GREENLAND · MAY 14, 1992 · THE INCIDENT
                  </div>
                  <p className="text-sm leading-relaxed text-white/80">
                    Technicians discovered hidden software designated <strong className="text-white">EC-ARG</strong>{' '}
                    containing a planted attack coordinate. When Site-109 mobilized all combatives
                    to intercept the decoy, pre-positioned smoke grenades and signal jammers cut
                    communications as RSF operatives struck from behind under C-12 authorization.
                    Assets were seized, personnel extorted, and Farwatch scrubbed all traces while
                    leaving hidden bugs and tarpits behind.
                  </p>
                </div>
              </div>
            ) : activeTab === 'ranks' ? (
              <div className="space-y-10">
                <div className="grid grid-cols-2 gap-4 border-y border-white/10 py-5 sm:grid-cols-5">
                  {POINT_EVENTS.map((p) => (
                    <div key={p.activity}>
                      <div
                        className="text-lg font-extrabold text-[#dfc05b] tabular-nums"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {p.pts}
                      </div>
                      <div className="mt-0.5 text-xs text-white/70">{p.activity}</div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <h3 className="mb-4 text-sm font-bold tracking-[0.16em] text-white uppercase">
                      RSV Vanguard Hierarchy
                    </h3>
                    <div className="divide-y divide-white/10 border-y border-white/10">
                      {RSV_RANKS.map((r) => (
                        <div
                          key={r.rank}
                          className="grid grid-cols-[1fr_64px_1fr] items-baseline gap-3 py-2.5 text-xs sm:text-sm"
                        >
                          <span className="font-semibold text-white">{r.rank}</span>
                          <span
                            className="text-xs text-[#dfc05b]"
                            style={{ fontFamily: "'JetBrains Mono', monospace" }}
                          >
                            {r.tier}
                          </span>
                          <span
                            className="text-right text-xs text-white/65"
                            style={{ fontFamily: "'JetBrains Mono', monospace" }}
                          >
                            {r.req}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <h3 className="mb-4 text-sm font-bold tracking-[0.16em] text-white uppercase">
                      RSF Special Forces Hierarchy
                    </h3>
                    <div className="divide-y divide-white/10 border-y border-white/10">
                      {RSF_RANKS.map((r) => (
                        <div
                          key={r.rank}
                          className="grid grid-cols-[1fr_56px_1fr] items-baseline gap-3 py-2.5 text-xs sm:text-sm"
                        >
                          <span className="font-semibold text-white">{r.rank}</span>
                          <span
                            className="text-xs text-[#dfc05b]"
                            style={{ fontFamily: "'JetBrains Mono', monospace" }}
                          >
                            {r.tier}
                          </span>
                          <span
                            className="text-right text-xs text-white/65"
                            style={{ fontFamily: "'JetBrains Mono', monospace" }}
                          >
                            {r.req}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : activeTab === 'relations' ? (
              <div className="divide-y divide-white/10 border-y border-white/10">
                {GROUP_RELATIONS.map((g) => (
                  <div
                    key={g.name}
                    className="grid grid-cols-1 gap-3 py-5 md:grid-cols-12 md:items-baseline"
                  >
                    <div className="flex items-center gap-2.5 md:col-span-4">
                      <ShieldAlert className={`h-4 w-4 shrink-0 ${g.tone}`} aria-hidden="true" />
                      <span className="font-bold text-white">{g.name}</span>
                    </div>
                    <div
                      className={`text-xs font-bold tracking-[0.18em] uppercase md:col-span-2 ${g.tone}`}
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {g.status}
                    </div>
                    <p className="text-sm leading-relaxed text-white/75 md:col-span-6">{g.note}</p>
                  </div>
                ))}
              </div>
            ) : activeTab === 'patrons' ? (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {POLITICAL_PATRONS.map((p) => (
                  <div key={p.entity} className="border-l-2 border-[#dfc05b]/70 pl-5">
                    <div className="flex items-center gap-2 text-xs text-[#dfc05b]">
                      <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                      <span
                        className="font-semibold tracking-wider uppercase"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {p.relation}
                      </span>
                    </div>
                    <h3 className="mt-1 text-lg font-bold text-white">{p.entity}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/75">{p.summary}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
                {RESOURCE_SECTORS.map((sec) => (
                  <div key={sec.sector}>
                    <h3
                      className="mb-4 text-xs font-bold tracking-[0.18em] text-[#dfc05b] uppercase"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {sec.sector}
                    </h3>
                    <div className="divide-y divide-white/10 border-y border-white/10">
                      {sec.items.map(([name, qty, price]) => (
                        <div
                          key={name}
                          className="grid grid-cols-[1fr_54px_124px] items-baseline gap-2 py-2.5 text-xs"
                        >
                          <span className="font-medium text-white">{name}</span>
                          <span
                            className="text-right text-white/55 tabular-nums"
                            style={{ fontFamily: "'JetBrains Mono', monospace" }}
                          >
                            {qty}
                          </span>
                          <span
                            className="text-right font-semibold text-[#dfc05b] tabular-nums"
                            style={{ fontFamily: "'JetBrains Mono', monospace" }}
                          >
                            {price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: JOIN FOOTER
      ================================================================== */}
      <footer id="join" className="border-t border-white/15 bg-[#0c0d10] py-20">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 px-6 sm:px-12 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <img
              src="/images/rho12-logo.png"
              alt="Rho-12 The Grace Emblem"
              width={56}
              height={56}
              className="h-14 w-14 rounded-full object-contain"
            />
            <div>
              <h2 className="text-2xl font-black tracking-[-0.02em] text-white uppercase sm:text-3xl">
                We Bring Reason to <span className="text-[#dfc05b]">Madness.</span>
              </h2>
              <p className="mt-1 text-sm text-white/65">
                Join the Rho-12 “The Grace” server or apply directly to Vanguard, Farwatch,
                Research, or Engineering.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://discord.gg/tcfEWdy6hf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[2px] bg-[#dfc05b] px-6 py-3 text-xs font-extrabold tracking-[0.16em] text-[#0c0d10] uppercase transition hover:bg-[#edd275]"
            >
              <span>Join Rho-12 Discord</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://forms.gle/7h72TgRZGqrvT2Ge6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[2px] border border-white/25 bg-[#14161d] px-6 py-3 text-xs font-bold tracking-[0.16em] text-white uppercase transition hover:border-[#dfc05b] hover:text-[#dfc05b]"
            >
              <span>Farwatch Application</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
