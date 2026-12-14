import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { SubfactionsMenu } from '../components/SubfactionsMenu';

const FIVEFOLD_MISSION = [
  {
    code: '01',
    pillar: 'Survival',
    desc: 'Ensure the continued existence of the human species.',
  },
  {
    code: '02',
    pillar: 'Concealment',
    desc: 'Maintain the Veil of secrecy so the global population remains shielded from the terrifying truths of parathreats.',
  },
  {
    code: '03',
    pillar: 'Protection',
    desc: 'Act as the shelter between individual human lives and para-threat entities that seek to harm them.',
  },
  {
    code: '04',
    pillar: 'Destruction',
    desc: 'Systematically identify, neutralize, and eradicate parathreats that pose severe danger to humanity.',
  },
  {
    code: '05',
    pillar: 'Education',
    desc: 'Advance the frontiers of science and research, turning the unknown into the known.',
  },
];

const PHYSICS_SUBUNITS = [
  {
    code: 'ST-1102',
    name: 'Strike Team 1102 “Broken Dagger”',
    icon: '/images/ungoc-brokendagger.png',
    entryForm:
      'https://docs.google.com/forms/d/e/1FAIpQLSeGerdZyUxEa0ngD7wy0PAscq2Oj8_bFXXCCvYuEEwdBIElAQ/viewform?usp=header',
    desc: 'Elite GOC rapid-response unit specializing in near-instant global deployment through thaumaturgic teleportation. Tasked with quickly neutralizing high-priority paranormal threats requiring speed, precision, and overwhelming force.',
  },
  {
    code: 'ST-1819',
    name: 'Strike Team 1819 “Bullet Rain”',
    icon: null,
    entryForm: null,
    desc: 'Frontline heavy unit specializing in war machines, heavy weaponry, and sustained firepower operations. One member is selected each deployment to wear the Orange Suit, temporarily serving as Strike Team 9999’s Juggernaut to shield allies and lead assaults.',
  },
  {
    code: 'AT-735',
    name: 'Assessment Team 735 “Sparkplug”',
    icon: null,
    entryForm: null,
    desc: 'Specialized intelligence unit responsible for assessing anomalous threats, locations, and organizations, delivering risk evaluations so the Coalition can deploy the right response.',
  },
  {
    code: '91ST CMC',
    name: 'Combat Medics Corps 91st “Bone Snappers” [Company]',
    icon: null,
    entryForm: null,
    desc: 'Selected from PHYSICS main force and trained in rapid on-field stabilization and trauma care so soldiers, diplomats, and scientists make it home. Motto: “At the edge of death, we drag you back.”',
  },
];

const PHYSICS_COC = [
  {
    tier: 'Office of the Undersecretary',
    ranks: [{ code: '[PO]', title: 'Physics Overseer' }],
  },
  {
    tier: 'High Command',
    ranks: [
      { code: '[DoP]', title: 'Director of PHYSICS' },
      { code: '[PD]', title: 'Marshal of Military Operations' },
    ],
  },
  {
    tier: 'Officer Corps',
    ranks: [
      { code: '[O-6]', title: 'Colonel' },
      { code: '[O-5]', title: 'Lieutenant Colonel' },
      { code: '[O-4]', title: 'Major' },
      { code: '[O-3]', title: 'Captain' },
      { code: '[O-2]', title: 'First Lieutenant' },
      { code: '[O-1]', title: 'Second Lieutenant' },
    ],
  },
  {
    tier: 'Non-Commissioned Officer',
    ranks: [
      { code: '[E-10]', title: 'Command Sergeant Major' },
      { code: '[E-9]', title: 'Sergeant Major' },
      { code: '[E-8]', title: 'First Sergeant' },
      { code: '[E-7]', title: 'Master Sergeant' },
      { code: '[E-6]', title: 'Sergeant First Class' },
    ],
  },
  {
    tier: 'Enlisted',
    ranks: [
      { code: '[E-5]', title: 'Staff Sergeant' },
      { code: '[E-4]', title: 'Sergeant' },
      { code: '[E-3]', title: 'Corporal' },
      { code: '[E-2]', title: 'Private First Class' },
      { code: '[E-1]', title: 'Private' },
    ],
  },
  {
    tier: 'Drafts',
    ranks: [{ code: '[E-0]', title: 'Recruit' }],
  },
];

const PTOLEMY_RANKS = [
  { rank: '[ 1iC ]', name: 'Director of PTOLEMY', limit: '1' },
  { rank: '[ 2iC ]', name: 'Assistant Director', limit: '1' },
  { rank: '[ H-HR ]', name: 'Prime Indagator', limit: '1' },
  { rank: '[ M-HR ]', name: 'Prime Analyst', limit: '1' },
  { rank: '[ L-HR ]', name: 'Prime Observer', limit: '2' },
  { rank: '[ H-MR ]', name: 'Field Supervisor', limit: '5' },
  { rank: '[ MR-III ]', name: 'Occult Indagator', limit: 'N/A' },
  { rank: '[ MR-II ]', name: 'Anomaly Seer', limit: 'N/A' },
  { rank: '[ MR-I ]', name: 'Anomaly Analyst', limit: 'N/A' },
  { rank: '[ LR-III ]', name: 'Occult Researcher', limit: 'N/A' },
  { rank: '[ LR-II ]', name: 'Senior Research Assistant', limit: 'N/A' },
  { rank: '[ LR-I ]', name: 'Junior Research Assistant', limit: 'N/A' },
  { rank: '[ Trial ]', name: 'Intern', limit: 'N/A' },
];

const ARC_TIERS = [
  {
    id: 'arc-1',
    code: 'ARC-I',
    title: 'Minimal Threat Anomalies',
    accent: 'text-emerald-300 border-emerald-400/60',
    assessment: 'Negligible · Conventional procedures permitted · Risk to Humanity: Minimal to none',
    overview:
      'Lowest level of anomalous threat recognized by PTOLEMY. Generally neutralized, inactive, or cooperative entities incapable of causing meaningful harm under normal circumstances.',
    classes: [
      {
        code: 'CLASS:AMICUS',
        disposition: 'Preservation preferred · Termination unnecessary unless circumstances change',
        desc: 'Friendly, cooperative, or non-hostile anomalies possessing neither intent nor capability to cause meaningful harm.',
      },
      {
        code: 'CLASS:DEBILITATUS',
        disposition: 'Containment required · Operational use strictly prohibited',
        desc: 'Neutralized anomalies or inactive objects posing no immediate threat, kept contained against unknown reactivation risks.',
      },
    ],
  },
  {
    id: 'arc-2',
    code: 'ARC-II',
    title: 'Moderate Threat Anomalies',
    accent: 'text-sky-300 border-sky-400/60',
    assessment: 'Moderate · Containment and study required · Termination authorized when necessary',
    overview:
      'Capable of causing serious injury, incapacitation, or fatality directly or indirectly if mishandled. Strictly off-limits without authorization and established safety protocols.',
    classes: [
      {
        code: 'CLASS:SAEVUS',
        disposition: 'Moderate-Physical · Termination authorized if containment fails or research concludes',
        desc: 'Consistently non-cooperative or hostile entities capable of inflicting severe injury or death through direct physical contact.',
      },
      {
        code: 'CLASS:OBLIQUUS',
        disposition: 'Moderate-Non-physical · Termination authorized when necessary for safety',
        desc: 'Non-cooperative entities causing severe harm through psychological, cognitive, supernatural, or indirect mechanisms.',
      },
    ],
  },
  {
    id: 'arc-3',
    code: 'ARC-III',
    title: 'High Threat Anomalies',
    accent: 'text-amber-300 border-amber-400/60',
    assessment: 'High · Strict containment & continuous monitoring · Breach Protocol: Immediate termination',
    overview:
      'High-scale threats capable of mass casualties, widespread structural destruction, or destabilization of populated areas if left unchecked.',
    classes: [
      {
        code: 'CLASS:EXCIDIUM',
        disposition: 'High-Physical · Containment, research, and eventual neutralization',
        desc: 'Highly dangerous entities capable of widespread destruction and mass casualties primarily through physical means.',
      },
      {
        code: 'CLASS:INTERITUS',
        disposition: 'High-Non-physical · Immediate termination authorized upon breach',
        desc: 'Highly dangerous entities causing widespread destruction and mass casualties through psychological, environmental, or supernatural indirect mechanisms.',
      },
    ],
  },
  {
    id: 'arc-4',
    code: 'ARC-IV',
    title: 'Extinction Level Anomalies',
    accent: 'text-red-400 border-red-500/70',
    assessment: 'Extinction-Level · Absolute Primary Objective · All available UNGOC resources committed',
    overview:
      'Highest threat tier recognized by the Coalition, capable of human extinction, global collapse, or consequences beyond planetary scale.',
    classes: [
      {
        code: 'CLASS:INELUCTABILIS',
        disposition: 'Existential / Unquantifiable · Prevent activation at all costs',
        desc: 'Effectively unstoppable once active. Any individual or hostile faction attempting to summon or manifest an Ineluctabilis entity must be stopped before activation.',
      },
      {
        code: 'CLASS:NUMINOSUS',
        disposition: 'Existential Potential / Currently Neutral · Non-interference & distant observation',
        desc: 'Impossible to contain or overcome, yet demonstrating no hostility toward Humanity. Direct intervention or provocation is strictly forbidden.',
      },
    ],
  },
  {
    id: 'arc-5',
    code: 'ARC-V',
    title: 'Biological & Declassified Anomalies',
    accent: 'text-purple-300 border-purple-400/60',
    assessment: 'Variable / Potentially Extinction-Level · Biological hazard control or permanent declassification',
    overview:
      'Covers anomalous pathogens and biological hazards alongside formerly anomalous subjects confirmed to have permanently lost all anomalous properties.',
    classes: [
      {
        code: 'CLASS:MORBUS',
        disposition: 'Critical · Mandatory containment, prevent transmission & develop cure',
        desc: 'Severe biological threats capable of widespread infection, massive outbreaks, or societal collapse.',
      },
      {
        code: 'CLASS:PRIVATUS',
        disposition: 'None / Neutralized · Standard containment or termination after verification',
        desc: 'Formerly anomalous entities or objects whose anomalous properties are permanently removed or inaccessible.',
      },
    ],
  },
];

const FAD_CONTRACT_TERMS = [
  {
    label: 'Deployment & Recontainment',
    detail:
      'Granted deployment permission across Site-416. PTOLEMY is granted anomaly access strictly for approved testing (may be accompanied by other divisions; GOC may not enter containment chambers otherwise). PHYSICS is authorized to assist with anomaly recontainment when Foundation response forces are lacking.',
  },
  {
    label: 'PHYSICS Clearance Grant',
    detail:
      'LR to HC receive Level 2 Restricted physical access. LR to MR hold Level 1 Restricted informational clearance, while HR and HC receive Level 2 Restricted informational clearance.',
  },
  {
    label: 'PTOLEMY Clearance & Oversight',
    detail:
      'LR to HC receive Level 2 Restricted physical access and Level 2 Conditional informational clearance. All testing requires prior approval from the Ethics Committee and Develon Research Institute; information gained from testing may not be used to terminate anomalies or gain personal advantage.',
  },
  {
    label: 'PSYCHE Clearance Grant',
    detail:
      'LR to HC receive Level 2 Restricted physical access across Sectors 0, 1, 2, CDC, and LCZ. LR to HR receive Level 1 Conditional informational access, and HC receive Level 2 Conditional informational access.',
  },
  {
    label: 'Site Conduct & Foundation Benefits',
    detail:
      'The Destruction mandate is suspended on Site-416 grounds while Foundation containment remains secure. The Coalition provides research and technology sharing from PTOLEMY, threat-level assessment, and combative assistance during riots or raids.',
  },
  {
    label: 'Contract Expiration',
    detail: '03/03/2027 17:00 GMT · Managed under the Ethics Committee Foreign Affairs Division.',
  },
];

export default function UngocPage() {
  const { flipTo } = usePageFlip();
  const [arcIdx, setArcIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right'>('left');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  useEffect(() => {
    document.title = 'Global Occult Coalition | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/ungoc-logo.png';
    window.scrollTo(0, 0);
  }, []);

  useLayoutEffect(() => {
    const updatePill = () => {
      const btn = tabRefs.current[arcIdx];
      if (btn) {
        setPillStyle({ left: btn.offsetLeft, width: btn.offsetWidth });
      }
    };
    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [arcIdx]);

  const handleSelectArc = (nextIdx: number) => {
    if (nextIdx === arcIdx) return;
    setSwipeDir(nextIdx > arcIdx ? 'left' : 'right');
    setArcIdx(nextIdx);
  };

  const activeArc = ARC_TIERS[arcIdx] ?? ARC_TIERS[0];

  return (
    <div
      id="top"
      style={{ fontFamily: '"Chakra Petch", "Plus Jakarta Sans", sans-serif' }}
      className="min-h-screen bg-[#060a12] text-white"
    >
      {/* FULL-BLEED UN BLUE & GANZIR OBSIDIAN HERO WITH WING-WARPED TEXT */}
      <section className="relative h-screen min-h-[700px] w-full bg-[#060a12]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/ungoc-hero.jpg"
            alt="United Nations Global Occult Coalition Wedge Formation"
            width={1024}
            height={529}
            className="h-full w-full object-cover object-center [filter:brightness(0.86)_contrast(1.08)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,10,18,0.82) 0%, rgba(6,10,18,0.12) 28%, rgba(6,10,18,0.18) 72%, rgba(6,10,18,0.98) 100%)',
            }}
          />
        </div>

        {/* 3D Perspective-Warped Wing Text Positioned Cleanly Below Operatives */}
        <div
          aria-hidden="true"
          style={{ perspective: '560px' }}
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden select-none"
        >
          {/* Left Wing: UNITED NATIONS */}
          <div
            style={{
              transform: 'rotateX(48deg) rotateZ(18deg)',
              transformOrigin: 'center center',
            }}
            className="absolute top-[63%] left-[5%] w-[41%] text-center sm:top-[64%] sm:left-[6%]"
          >
            <span className="block bg-gradient-to-b from-white/95 via-sky-200/80 to-blue-400/25 bg-clip-text text-[clamp(22px,4vw,58px)] leading-none font-bold tracking-[0.14em] text-transparent uppercase drop-shadow-[0_6px_18px_rgba(0,0,0,0.85)]">
              United Nations
            </span>
          </div>

          {/* Right Wing: GLOBAL OCCULT COALITION */}
          <div
            style={{
              transform: 'rotateX(48deg) rotateZ(-18deg)',
              transformOrigin: 'center center',
            }}
            className="absolute top-[63%] right-[4%] w-[43%] text-center sm:top-[64%] sm:right-[5%]"
          >
            <span className="block bg-gradient-to-b from-white/95 via-sky-200/80 to-blue-400/25 bg-clip-text text-[clamp(18px,3.2vw,46px)] leading-none font-bold tracking-[0.1em] text-transparent uppercase drop-shadow-[0_6px_18px_rgba(0,0,0,0.85)]">
              Global Occult Coalition
            </span>
          </div>
        </div>

        {/* CENTERED 3-COLUMN NAVBAR (STANDARD FLOATING PILL) */}
        <header
          style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
          className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]"
        >
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="/images/ungoc-logo.png"
              alt="United Nations Global Occult Coalition Official Seal"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Global Occult Coalition
            </span>
          </a>

          <nav
            aria-label="Global Occult Coalition Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-blue-300/20 bg-[#0c1629]/75 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <SubfactionsMenu currentPath="/subfactions/ungoc" />
            <a href="#goc-mission" className="transition-colors hover:text-white">
              Mission
            </a>
            <a href="#goc-physics" className="transition-colors hover:text-white">
              PHYSICS
            </a>
            <a href="#goc-ptolemy" className="transition-colors hover:text-white">
              PTOLEMY
            </a>
            <button
              type="button"
              onClick={() => flipTo('/subfactions/ungoc/psyche')}
              className="text-sky-300 transition-colors hover:text-white"
            >
              PSYCHE
            </button>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/zB7jvdxZbx"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-blue-300/20 bg-[#0c1629]/75 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-blue-300/20 bg-[#0c1629]/75 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:flex"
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

        {/* Centered Motto */}
        <div className="pointer-events-none absolute inset-x-0 bottom-8 z-20 flex flex-col items-center px-6 text-center">
          <p
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
            className="text-xs tracking-[0.26em] text-blue-200/85 uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-sm"
          >
            UNITED AGAINST THE PARANORMAL
          </p>
        </div>
      </section>

      {/* TERMINAL DIRECTIVE HEADER & FIVEFOLD MISSION */}
      <section id="goc-mission" className="mx-auto max-w-[1400px] px-6 py-20 sm:px-12">
        <div className="grid gap-12 border-b border-blue-400/20 pb-14 lg:grid-cols-[1fr_1.45fr] lg:items-start">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-white uppercase sm:text-5xl">
              United Nations Global Occult Coalition
            </h1>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-white/80">
            <p>
              Forged in 1945 in the aftermath of World War II and the Seventh Occult War, the{' '}
              <strong className="text-white">United Nations Global Occult Coalition (GOC)</strong>{' '}
              unites UN member states and the <strong className="text-blue-300">Council of 108</strong>{' '}
              under one absolute mandate: the preservation of human existence. We investigate,
              contain, and eliminate supernatural and anomalous threats ranging from rogue cults to
              reality-breaking objects.
            </p>
            <p>
              Commanded from <strong className="text-white">Ganzir Sector-09</strong> in the
              Atlantic Ocean by <strong className="text-white">Directorate-0</strong> (a 13-member
              cabinet of Division Directors, advisors, and the Undersecretary-General), this UNGOC
              focuses on roleplay quality, structural integrity of daily operations, and meaningful
              engagement across every rank from Recruits to High Command.
            </p>
          </div>
        </div>

        {/* Full-Width Illuminated Seal & Squad Showcase */}
        <div className="mt-12 overflow-hidden border border-blue-400/20 bg-[#0b1220]">
          <img
            src="/images/ungoc-squad.jpg"
            alt="United Nations Global Occult Coalition Squad in Front of Seal"
            width={1024}
            height={515}
            loading="lazy"
            className="w-full object-cover"
          />
        </div>

        {/* Fivefold Mission */}
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {FIVEFOLD_MISSION.map((m) => (
            <div key={m.pillar} className="border-l-2 border-blue-400/70 pl-4">
              <span
                style={{ fontFamily: '"JetBrains Mono", monospace' }}
                className="text-[11px] font-semibold text-blue-400/80"
              >
                {m.code}
              </span>
              <h2 className="mt-0.5 text-base font-bold tracking-wider text-white uppercase">
                {m.pillar}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-white/75">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PHYSICS DIVISION: SUBDIVISIONS & 21-RANK CHAIN OF COMMAND */}
      <section
        id="goc-physics"
        className="mx-auto max-w-[1400px] space-y-14 border-t border-blue-400/20 px-6 py-20 sm:px-12"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-blue-400/20 pb-8 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl">
              PHYSICS Division
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-white/70">
              The Coalition’s action arm, equivalent to United Nations Peacekeeping Forces, tasked
              with observing, investigating, and capturing or neutralizing Threat Entities (TEs).
            </p>
          </div>
          <a
            href="https://discord.gg/pfcU2vznvS"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
            className="inline-flex w-fit items-center gap-2 border border-blue-400/40 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-200 uppercase transition-colors hover:bg-blue-500/25"
          >
            PHYSICS Server
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Subdivisions */}
        <div className="divide-y divide-white/10 border-b border-white/10">
          {PHYSICS_SUBUNITS.map((unit) => (
            <div
              key={unit.code}
              className="grid gap-5 py-7 lg:grid-cols-[120px_320px_1fr] lg:items-start"
            >
              <span
                style={{ fontFamily: '"JetBrains Mono", monospace' }}
                className="text-xs font-bold tracking-widest text-blue-400"
              >
                {unit.code}
              </span>
              <div className="flex items-center gap-3">
                {unit.icon ? (
                  <img
                    src={unit.icon}
                    alt=""
                    width={32}
                    height={32}
                    className="h-8 w-8 shrink-0 rounded-sm object-contain"
                  />
                ) : null}
                <h3 className="text-lg font-bold text-white">{unit.name}</h3>
              </div>
              <div className="space-y-3">
                <p className="text-sm leading-relaxed text-white/75">{unit.desc}</p>
                {unit.entryForm ? (
                  <a
                    href={unit.entryForm}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontFamily: '"JetBrains Mono", monospace' }}
                    className="inline-flex items-center gap-1.5 border border-blue-400/35 bg-blue-500/10 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-blue-200 uppercase transition-colors hover:bg-blue-500/25"
                  >
                    ST-1102 Entry Form
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          ))}
        </div>

        {/* PHYSICS 21-Rank Chain of Command */}
        <div>
          <h3 className="text-2xl font-bold tracking-tight text-white uppercase">
            PHYSICS Chain of Command
          </h3>
          <div className="mt-8 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {PHYSICS_COC.map((group) => (
              <div key={group.tier} className="border-l-2 border-blue-400/50 pl-4">
                <h4
                  style={{ fontFamily: '"JetBrains Mono", monospace' }}
                  className="text-xs font-bold tracking-wider text-blue-300 uppercase"
                >
                  {group.tier}
                </h4>
                <ul className="mt-3 space-y-2 text-sm">
                  {group.ranks.map((r) => (
                    <li key={r.code} className="flex items-baseline gap-2.5">
                      <span
                        style={{ fontFamily: '"JetBrains Mono", monospace' }}
                        className="w-14 shrink-0 text-xs font-semibold text-blue-400/90"
                      >
                        {r.code}
                      </span>
                      <span className="text-white/85">{r.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PSYCHE EMBASSY SUBPAGE GATEWAY */}
      <section className="mx-auto max-w-[1400px] border-t border-blue-400/20 px-6 py-16 sm:px-12">
        <button
          type="button"
          onClick={() => flipTo('/subfactions/ungoc/psyche')}
          className="group grid w-full grid-cols-1 items-center gap-6 border border-blue-400/25 bg-[#0b1322] px-6 py-8 text-left transition-colors hover:border-blue-400/60 hover:bg-[#0e192e] focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:outline-none md:grid-cols-12"
        >
          <div className="flex items-center gap-4 md:col-span-4">
            <img
              src="/images/ungoc-psyche.png"
              alt="PSYCHE Division Official Emblem"
              width={52}
              height={52}
              className="h-13 w-13 shrink-0 rounded-sm object-contain"
            />
            <div>
              <span
                style={{ fontFamily: '"JetBrains Mono", monospace' }}
                className="text-[11px] font-semibold tracking-widest text-sky-400 uppercase"
              >
                Diplomatic Sub-Server
              </span>
              <h2 className="text-2xl font-bold text-white uppercase">PSYCHE Embassy</h2>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-white/75 md:col-span-7">
            Oversees the Coalition’s external relations, negotiations, partnerships, alliances,
            mergers, Special Observers, Ambassadors, and Site Handpick diplomatic protocols.
          </p>

          <div className="flex items-center justify-end pr-1.5 text-sky-300 md:col-span-1">
            <ArrowRight
              className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </div>
        </button>
      </section>

      {/* PTOLEMY DIVISION: RANK STRUCTURE & ARC-I TO ARC-V CLASSIFICATION */}
      <section
        id="goc-ptolemy"
        className="mx-auto max-w-[1400px] space-y-16 border-t border-blue-400/20 px-6 py-20 sm:px-12"
      >
        <div className="flex flex-col justify-between gap-6 border-b border-blue-400/20 pb-8 md:flex-row md:items-end">
          <div className="flex items-center gap-4">
            <img
              src="/images/ungoc-ptolemy.png"
              alt="PTOLEMY Division Official Emblem"
              width={56}
              height={56}
              className="h-14 w-14 shrink-0 rounded-sm object-contain"
            />
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl">
                PTOLEMY Division
              </h2>
              <p className="mt-1 text-sm text-white/70">
                Support &amp; Research and Development Arm · High Echelon Anomaly Classification
              </p>
            </div>
          </div>
          <a
            href="https://discord.gg/7rT4PneU6j"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
            className="inline-flex w-fit items-center gap-2 border border-blue-400/40 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-200 uppercase transition-colors hover:bg-blue-500/25"
          >
            PTOLEMY Server
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* PTOLEMY 13-Rank Hierarchy Table */}
        <div>
          <h3 className="text-xl font-bold tracking-tight text-white uppercase">
            PTOLEMY Rank Structure
          </h3>
          <div className="mt-5 overflow-x-auto">
            <table
              style={{ fontFamily: '"JetBrains Mono", monospace' }}
              className="w-full border-collapse text-left text-xs"
            >
              <thead className="border-b border-blue-400/30 text-[11px] text-blue-300 uppercase">
                <tr>
                  <th className="py-3 pr-4">Rank</th>
                  <th className="py-3 pr-4">Title</th>
                  <th className="py-3 text-right">Amount Limit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {PTOLEMY_RANKS.map((row) => (
                  <tr key={row.rank} className="hover:bg-white/[0.02]">
                    <td className="py-3 pr-4 font-semibold text-blue-300">{row.rank}</td>
                    <td className="py-3 pr-4 font-medium text-white">{row.name}</td>
                    <td className="py-3 text-right text-white/65 tabular-nums">{row.limit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ARC-I to ARC-V Anomaly Classification System */}
        <div className="border-t border-white/10 pt-14">
          <div className="flex flex-col justify-between gap-4 pb-6 md:flex-row md:items-end">
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-white uppercase sm:text-3xl">
                Anomaly Classification System
              </h3>
              <p className="mt-1 text-xs text-white/60">
                Mandatory reference maintained by PTOLEMY’s High Echelon Body for all UNGOC
                personnel.
              </p>
            </div>
          </div>

          <div className="max-w-full overflow-x-auto pb-2">
            <div
              style={{ fontFamily: '"JetBrains Mono", monospace' }}
              className="relative inline-flex items-center gap-1 border border-blue-400/25 bg-[#0a1120] p-1"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1 bottom-1 bg-blue-500 transition-all duration-300 ease-out"
                style={{ left: pillStyle.left, width: pillStyle.width }}
              />
              {ARC_TIERS.map((tier, idx) => (
                <button
                  key={tier.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => handleSelectArc(idx)}
                  className={`relative z-10 shrink-0 px-4 py-1.5 text-xs font-bold tracking-wider uppercase transition-colors ${
                    arcIdx === idx ? 'text-[#060a12]' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {tier.code}
                </button>
              ))}
            </div>
          </div>

          <div
            key={activeArc.id}
            className={`mt-8 ${swipeDir === 'left' ? 'animate-swipe-left' : 'animate-swipe-right'}`}
          >
            <div className={`border-l-2 pl-5 ${activeArc.accent}`}>
              <h4 className="text-2xl font-bold uppercase">
                {activeArc.code} · {activeArc.title}
              </h4>
              <p
                style={{ fontFamily: '"JetBrains Mono", monospace' }}
                className="mt-1.5 text-[11px] text-white/65"
              >
                {activeArc.assessment}
              </p>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/80">
                {activeArc.overview}
              </p>
            </div>

            <div className="mt-8 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-2">
              {activeArc.classes.map((cls) => (
                <div key={cls.code} className="space-y-2 border-l-2 border-white/20 pl-5">
                  <h5
                    style={{ fontFamily: '"JetBrains Mono", monospace' }}
                    className="text-sm font-bold tracking-wider text-blue-300"
                  >
                    {cls.code}
                  </h5>
                  <p className="text-sm leading-relaxed text-white/80">{cls.desc}</p>
                  <p
                    style={{ fontFamily: '"JetBrains Mono", monospace' }}
                    className="text-[11px] text-white/55"
                  >
                    {cls.disposition}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ETHICS COMMITTEE FAD CONTRACT */}
      <section
        id="goc-contract"
        className="mx-auto max-w-[1400px] border-t border-blue-400/20 px-6 py-20 sm:px-12"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-blue-400/20 pb-8 md:flex-row md:items-end">
          <h2 className="text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl">
            Foundation FAD Contract
          </h2>
          <button
            type="button"
            onClick={() => flipTo('/ec/fad')}
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
            className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold tracking-wider text-teal-300 uppercase transition-colors hover:text-teal-200"
          >
            View Foreign Affairs Division
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="divide-y divide-white/10">
          {FAD_CONTRACT_TERMS.map((term) => (
            <div
              key={term.label}
              className="grid gap-3 py-6 lg:grid-cols-[260px_1fr] lg:items-baseline"
            >
              <span className="text-sm font-bold text-blue-200 uppercase">{term.label}</span>
              <p className="text-sm leading-relaxed text-white/75">{term.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ICA-STYLE HOW TO JOIN FOOTER (SHARP MILITARY BUTTONS) */}
      <footer
        id="goc-join"
        className="mx-auto max-w-[1400px] border-t border-blue-400/20 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white uppercase">
              Join the Coalition
            </h2>
            <p className="mt-3 text-sm text-white/65">
              Join the main UNGOC Discord server or PSYCHE Embassy to attend tryouts or apply for
              PHYSICS, PSYCHE, or PTOLEMY (must be 13+).
            </p>
            <div
              style={{ fontFamily: '"JetBrains Mono", monospace' }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <a
                href="https://discord.gg/zB7jvdxZbx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-blue-500 px-5 py-2.5 text-xs font-bold tracking-wider text-[#060a12] uppercase transition-colors hover:bg-blue-400 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                Main Server
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => flipTo('/subfactions/ungoc/psyche')}
                className="inline-flex items-center gap-2 border border-blue-400/40 bg-blue-500/10 px-5 py-2.5 text-xs font-bold tracking-wider text-blue-200 uppercase transition-colors hover:bg-blue-500/25 focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:outline-none"
              >
                PSYCHE Embassy
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            <div className="border-l-2 border-blue-400/60 pl-4">
              <p className="text-sm font-bold text-white uppercase">PHYSICS</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Enter via tryouts or divisional application. Strike Teams require special tryouts
                or ST-1102 form.
              </p>
            </div>
            <div className="border-l-2 border-sky-400/60 pl-4">
              <p className="text-sm font-bold text-white uppercase">PSYCHE</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Application only via the PSYCHE Entry Form. Strong diplomacy and bargaining skills
                required.
              </p>
            </div>
            <div className="border-l-2 border-indigo-400/60 pl-4">
              <p className="text-sm font-bold text-white uppercase">PTOLEMY</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Join via the PTOLEMY Discord server to study ARC-I through ARC-V anomalies and
                advance R&amp;D.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
