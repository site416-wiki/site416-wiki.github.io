import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { SubfactionsMenu } from '../components/SubfactionsMenu';

const OFFERINGS = [
  'Custom Morphs across Divisions',
  'Original PROP & Cybersecurity Lore',
  'Differentiated Civil & Combative Branches',
  'Serve Under “The Representant”',
];

const REQUIREMENTS = [
  '13+ Age Requirement',
  'Maturity',
  'Consistent Activity',
  'Good RP & Combat Skills',
];

interface PropTier {
  id: string;
  code: string;
  scpClass: string;
  codename: string;
  threat: string;
  priority: string;
  accent: string;
  description: string;
  characteristics: string[];
  handling: string[];
  examples: string[];
}

const PROP_TIERS: PropTier[] = [
  {
    id: 'prop-n',
    code: 'PROP-N',
    scpClass: 'Thaumiel',
    codename: '“NULL”',
    threat: 'Minimal',
    priority: 'None',
    accent: 'text-teal-300 border-teal-400/60',
    description:
      'Friendly humanoid or computational PROPs working alongside Virux Corporation & Associates with a core chip to contain hostile PROPs, guard civil staff, and assist deployments. Non-hostile unless abused; temporarily contained only for PROPDA repair if malfunctioning.',
    characteristics: [
      'Does not attack or threaten personnel unless provoked',
      'Willingly assists VC&A in containing other PROPs',
      'Follows VC&A guidelines, Code of Ethics, and Code of Law',
    ],
    handling: ['No permanent containment required; temporary isolation only during malfunction repair'],
    examples: ['Allied Core-Chipped Humanoid & Terminal PROPs'],
  },
  {
    id: 'prop-e',
    code: 'PROP-E',
    scpClass: 'Safe',
    codename: '“Spectators”',
    threat: 'Minimal',
    priority: 'Low',
    accent: 'text-emerald-300 border-emerald-400/60',
    description:
      'Clearly anomalous yet completely non-dangerous entities that do not harm personnel, damage systems, or interfere with containment. Effects remain constant and do not escalate even if left unattended.',
    characteristics: [
      'Does not harm personnel or affect SCP security systems',
      'Effects remain constant without escalation',
      'May react to nearby personnel without aggression',
    ],
    handling: ['Logged and documented only', 'No weapons or lockdowns required', 'Optional monitoring'],
    examples: ['“The Walking Screen”', 'Self-typing terminals & reactive corridor lighting'],
  },
  {
    id: 'prop-d',
    code: 'PROP-D',
    scpClass: 'Safe',
    codename: '“Irritants”',
    threat: 'Low',
    priority: 'Moderate',
    accent: 'text-sky-300 border-sky-400/60',
    description:
      'Disturbance-class anomalies that are not directly lethal but disrupt operations, electronics, and personnel focus. If ignored during breaches or lockdowns, PROP-D interference can compound into severe incidents.',
    characteristics: [
      'Affects localized areas such as rooms or hallways',
      'Interferes with doors, lighting, terminals, and senses',
      'Effects may gradually intensify when personnel are nearby',
    ],
    handling: [
      'Limit exposure time and isolate affected areas',
      'Monitor closely for escalation',
      'Never dismiss recurring anomalies as mundane glitches',
    ],
    examples: ['“Crazy Sentient Toaster”', '“C@m3r#”'],
  },
  {
    id: 'prop-c',
    code: 'PROP-C',
    scpClass: 'Euclid',
    codename: '“Sharps”',
    threat: 'Moderate',
    priority: 'High',
    accent: 'text-amber-300 border-amber-400/60',
    description:
      'Genuinely dangerous anomalies with consistent, predictable activation rules. Safely containable when protocols are followed strictly; most casualties occur from unauthorized experimentation or protocol violations.',
    characteristics: [
      'Clear activation conditions with predictable behavior',
      'Can seriously injure or kill if mishandled',
      'Often mistaken for standard SCP equipment or tools',
    ],
    handling: [
      'Authorized and trained personnel interaction only',
      'Secured storage with strict protocol adherence',
      'Mishandling may trigger immediate reclassification',
    ],
    examples: ['“Pique”', 'Anomalous maintenance tools & environment-altering devices'],
  },
  {
    id: 'prop-b',
    code: 'PROP-B',
    scpClass: 'Euclid',
    codename: '“Hunters”',
    threat: 'High',
    priority: 'Critical',
    accent: 'text-orange-300 border-orange-400/60',
    description:
      'Actively hostile anomalies that stalk, ambush, and pursue personnel even while contained. Capable of learning from previous encounters and escaping during site-wide incidents.',
    characteristics: [
      'Actively targets, stalks, and ambushes humans',
      'Learns from prior engagements and seeks containment gaps',
      'Triggers camera/sensor blackouts and distorted radio whispers',
    ],
    handling: [
      'Armed response required at all times; lethal force authorized',
      'Multi-layer containment or acoustic-isolated zones (noise triggers hostility)',
      'Continuous 24/7 surveillance',
    ],
    examples: ['“The Watcher”', '“The Glitcher”'],
  },
  {
    id: 'prop-a',
    code: 'PROP-A',
    scpClass: 'Keter',
    codename: '“Kings”',
    threat: 'Extreme',
    priority: 'Maximum',
    accent: 'text-rose-400 border-rose-500/70',
    description:
      'Highly intelligent anomalies capable of long-term strategy, psychological manipulation, overriding site infrastructure, and coordinating multiple anomalies. A single PROP-A can threaten an entire facility through influence alone.',
    characteristics: [
      'High intelligence, strategic planning, and behavioral manipulation',
      'Overrides site systems and coordinates other anomalies',
      'Induces unexplained forced errors in human personnel',
    ],
    handling: [
      'External containment as far from internal site systems as possible',
      'Continuous surveillance and psychological countermeasures',
      'Zero unsupervised interaction permitted',
    ],
    examples: ['“The Brothers”', '“The Devourer”', '“The Eye of Coded Wonder”', '“The Dark Knight”'],
  },
  {
    id: 'prop-x',
    code: 'PROP-X',
    scpClass: 'Keter',
    codename: '“Breakers”',
    threat: 'Catastrophic',
    priority: 'Emergency',
    accent: 'text-red-400 border-red-500/70',
    description:
      'Unstable anomalies that violate physics, time, and space without warning. Capable of triggering chain reactions that destabilize or collapse entire facilities; containment is temporary and unreliable.',
    characteristics: [
      'Abruptly alters time, space, geometry, and physical laws',
      'Breaks conventional containment methods rapidly',
      'Generates localized time loops, shifting hallways, and severe vertigo',
    ],
    handling: [
      'Temporary stabilization only; rotate containment zones to prevent structural collapse',
      'Emergency protocols and evacuation readiness active at all times',
      'Continuous threat reassessment',
    ],
    examples: ['“Icarus”'],
  },
  {
    id: 'omega-prop',
    code: 'OMEGA-PROP',
    scpClass: 'Apollyon',
    codename: '“Enders”',
    threat: 'Absolute / Reality-Ender',
    priority: 'Suppression Only',
    accent: 'text-red-300 border-red-400/80',
    description:
      'Existential terminal-class anomalies that erase, overwrite, and corrupt reality itself. Cannot be neutralized or conventionally contained; held in deep underground suppression zones under strict HC and PROPDA Leadership access.',
    characteristics: [
      'Cannot be destroyed or reliably detected by standard sensors',
      'Overwrites causality, memory, schematics, and physical architecture',
      'Any uncontrolled manifestation constitutes a Terminal Loss Event',
    ],
    handling: [
      'Direct interaction strictly forbidden; HC & PROPDA Leadership eyes only',
      'Suppression through burial, isolation, and total concealment',
      'Details redacted from general VC&A personnel',
    ],
    examples: ['[REDACTED · OMEGA-PROP CLAUSE]'],
  },
];

const FAD_CONTRACT_TERMS = [
  {
    label: 'Level-2 Clearances & Inspections',
    detail:
      'Issued Level-2 physical clearance (civilian and combatant divisions) and Level-2 conditional informational clearance (civilian only) for LCZ, MCZ, and HCZ hardware/software terminal inspections. Limited to two terminals per MCZ/HCZ entry under radio-requested Foundation supervision, with zero permanent storage write access and full logs provided to RAISA upon request.',
  },
  {
    label: 'PROP Control Room & Wares',
    detail:
      'Granted Control Room access during PROP emergencies under FBI and/or RAISA supervision (or immediate post-action report to RAISA; zero L4+ data access). Virux Corporation wares distributed on-site must first pass RAISA inspection and approval (Clauses 9 & 11).',
  },
  {
    label: 'SCiPnet & Digital Anomaly Testing',
    detail:
      'Conditional SCiPnet access strictly for RAISA and FAD communications (Clause 15). Research is restricted exclusively to electronic/digital anomalies with explicit Ethics Committee (CM+) and DRI (HR+) approval, supervised by MR+ DRI personnel until three incident-free documented tests are logged (Clauses 16 to 18).',
  },
  {
    label: 'Hostile GoI Prohibition & Reliability',
    detail:
      'Zero connections permitted with any Hostile Group of Interest (Clause 14). A Reliability Index below 2 triggers review or nullification by the Foreign Affairs Division, with RAISA and DRI retaining authority over their respective oversight clauses (Clause 12).',
  },
  {
    label: 'Contract Expiration',
    detail: '09/03/2026 · Renewable through the Ethics Committee Foreign Affairs Division.',
  },
];

export default function ViruxPage() {
  const { flipTo } = usePageFlip();
  const [propIdx, setPropIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right'>('left');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  useEffect(() => {
    document.title = 'Virux Corporation & Associates | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/virux-logo.png';
    window.scrollTo(0, 0);
  }, []);

  useLayoutEffect(() => {
    const updatePill = () => {
      const btn = tabRefs.current[propIdx];
      if (btn) {
        setPillStyle({ left: btn.offsetLeft, width: btn.offsetWidth });
      }
    };
    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [propIdx]);

  const handleSelectProp = (nextIdx: number) => {
    if (nextIdx === propIdx) return;
    setSwipeDir(nextIdx > propIdx ? 'left' : 'right');
    setPropIdx(nextIdx);
  };

  const activeProp = PROP_TIERS[propIdx] ?? PROP_TIERS[0];

  return (
    <div id="top" className="min-h-screen bg-[#050a0d] text-white">
      {/* FULL-BLEED HERO */}
      <section className="relative h-screen min-h-[700px] w-full bg-[#050a0d]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/virux-arctic.jpg"
            alt="Virux Corporation & Associates First View Perimeter Squad"
            width={1536}
            height={537}
            className="h-full w-full object-cover object-center [filter:brightness(0.84)_contrast(1.06)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(5,10,13,0.72) 0%, rgba(5,10,13,0.12) 30%, rgba(5,10,13,0.28) 68%, rgba(5,10,13,0.98) 100%)',
            }}
          />
        </div>

        {/* MONUMENTAL VC&A WORDMARK */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[15%] z-10 flex flex-col items-center px-6 text-center select-none"
        >
          <span className="bg-gradient-to-b from-white/95 via-cyan-100/80 to-cyan-300/15 bg-clip-text text-[clamp(92px,18vw,240px)] leading-[0.86] font-black tracking-[0.03em] text-transparent drop-shadow-[0_12px_36px_rgba(0,0,0,0.55)]">
            VC&amp;A
          </span>
          <p className="mt-3 text-[11px] font-semibold tracking-[0.3em] text-cyan-100/85 uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-xs">
            Virux Corporation &amp; Associates
          </p>
        </div>

        {/* CENTERED 3-COLUMN NAVBAR */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="/images/virux-logo.png"
              alt="Virux Corporation & Associates Emblem"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Virux Corporation
            </span>
          </a>

          <nav
            aria-label="Virux Corporation Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-cyan-400/20 bg-[#08151c]/80 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <SubfactionsMenu currentPath="/subfactions/virux" />
            <a href="#virux-overview" className="transition-colors hover:text-white">
              Overview
            </a>
            <a href="#virux-branches" className="transition-colors hover:text-white">
              Branches
            </a>
            <a href="#virux-props" className="transition-colors hover:text-white">
              PROPs
            </a>
            <a href="#virux-contract" className="transition-colors hover:text-white">
              FAD Contract
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/exvQvx7Jpk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/20 bg-[#08151c]/80 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-cyan-400/20 bg-[#08151c]/80 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:flex"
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

        {/* Clean hero framing — poster carries its own headline and emblem */}
      </section>

      {/* OVERVIEW, 1930 ORIGIN & WHAT ARE PROPS */}
      <section id="virux-overview" className="mx-auto max-w-[1400px] px-6 py-24 sm:px-12">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Virux Corporation &amp; Associates
            </h1>

            <p className="border-l-2 border-cyan-400/60 pl-4 text-sm italic text-cyan-200/85">
              “Not everything anomalous is an SCP. The rest is our problem.”
            </p>

            <p className="text-base leading-relaxed text-white/80">
              Founded in 1930 alongside the invention of Konrad Zuse’s first electromagnetic
              computer, Virux Corporation &amp; Associates was created by an unknown figure known
              only as “The Representant” to protect humanity from Protocol-Resistant-Obfuscation-Parasites
              (PROPs): adaptive, self-modifying digital and informational anomalies capable of
              evading cybersecurity, corrupting systems, and destabilizing reality.
            </p>

            <p className="text-sm leading-relaxed text-white/70">
              Operating across multiple Foundation facilities before detecting an unusual power
              signature at Site-416, VC&amp;A partners with the SCP Foundation on PROP detection
              and containment, hardware and software terminal inspections, cybersecurity upgrades,
              and specialized electronic anomaly research.
            </p>

            <div className="border-t border-white/10 pt-6">
              <h2 className="text-sm font-bold tracking-wider text-cyan-300 uppercase">
                What VC&amp;A Offers
              </h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {OFFERINGS.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-white/80">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <figure className="overflow-hidden border border-cyan-400/20">
              <img
                src="/images/virux-banner.jpg"
                alt="Virux Corporation and Associates: Protect. Guard. View."
                width={1536}
                height={368}
                className="h-auto w-full object-cover"
              />
            </figure>
            <figure className="overflow-hidden border border-cyan-400/15">
              <img
                src="/images/virux-heli.jpg"
                alt="Virux Corporation Helicopter Deployment: Protect Humanity, Contain Anomalous Threats"
                width={1024}
                height={643}
                className="h-auto w-full object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* BRANCHES & CORPORATIVE INTERVENTION FORCES */}
      <section
        id="virux-branches"
        className="mx-auto max-w-[1400px] space-y-20 border-t border-cyan-400/15 px-6 py-24 sm:px-12"
      >
        <div className="border-b border-cyan-400/15 pb-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Corporative Sections &amp; Intervention Forces
          </h2>
        </div>

        {/* CIVIL SECTIONS: PROPDA & A&AC */}
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div className="space-y-8">
            <div className="space-y-2.5 border-l-2 border-cyan-400/60 pl-5">
              <h3 className="text-2xl font-bold text-white">PROP Detection Agency (PROPDA)</h3>
              <p className="text-sm leading-relaxed text-white/78">
                VC&amp;A’s active field investigative, cybersecurity, and R&amp;D arm. PROPDA
                conducts Containment Chamber terminal checkups, audits infrastructure against
                cyberattacks and leaks, develops antivirus tools, and holds authority to deploy and
                command Intervention Forces when threats exceed standard containment.
              </p>
            </div>

            <div className="space-y-2.5 border-l-2 border-cyan-400/40 pl-5">
              <h3 className="text-2xl font-bold text-white">
                Ambassador’s &amp; Affairs Corps (A&amp;AC)
              </h3>
              <p className="text-sm leading-relaxed text-white/78">
                The primary diplomatic and representative branch of Virux Corporation &amp;
                Associates. Focused strictly on external relations, formal interviews, public
                discourse, and sustaining professional alliances with Foundation departments and
                partnered Groups of Interest.
              </p>
            </div>
          </div>

          <figure className="overflow-hidden border border-cyan-400/20">
            <img
              src="/images/virux-strategy.jpg"
              alt="Virux Corporation: Where Strategy Becomes Action."
              width={749}
              height={463}
              className="h-auto w-full object-cover"
            />
          </figure>
        </div>

        {/* CIF OVERVIEW & STAGGERED UNITS */}
        <div className="space-y-16 border-t border-white/10 pt-16">
          <div className="max-w-3xl space-y-3">
            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Corporative Intervention Forces (CIF)
            </h3>
            <p className="text-sm leading-relaxed text-white/75">
              Spanning roughly 300 specialized Intervention Forces globally across human security
              personnel, allied AIs, and core-chipped PROPs, CIF protects PROPDA agents, guards High
              Command, and neutralizes high-threat PROP incidents. Five primary divisions operate on
              Site-416 alongside Phobos Shadows.
            </p>
          </div>

          {/* IF-000 THE SHADOWS OF ME (LEFT IMAGE, RIGHT TEXT) */}
          <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
            <figure className="overflow-hidden border border-cyan-400/20 lg:order-1">
              <img
                src="/images/virux-shadows.jpg"
                alt="IF-000 The Shadows of Me: The Shadows Keep the Light Alive"
                width={1280}
                height={494}
                className="h-auto w-full object-cover"
              />
            </figure>
            <div className="space-y-3 lg:order-2">
              <p className="font-mono text-xs font-bold tracking-widest text-cyan-400 uppercase">
                IF-000
              </p>
              <h4 className="text-2xl font-bold text-white">“The Shadows of Me”</h4>
              <p className="text-sm leading-relaxed text-white/78">
                The elite protective operatives of Virux Corporation &amp; Associates, entrusted
                with safeguarding “The Representant” and his High Command Council across every
                deployment.
              </p>
            </div>
          </div>

          {/* IF-104 IRON VANGUARD (LEFT TEXT, RIGHT IMAGE) */}
          <div className="grid gap-10 border-t border-white/10 pt-14 lg:grid-cols-[1fr_1.15fr] lg:items-center">
            <div className="space-y-3">
              <p className="font-mono text-xs font-bold tracking-widest text-cyan-400 uppercase">
                IF-104
              </p>
              <h4 className="text-2xl font-bold text-white">“Iron Vanguard”</h4>
              <p className="text-sm leading-relaxed text-white/78">
                Heavy armed intervention force tasked with engaging detected PROPs that require
                direct firepower to contain or terminate. Authorized to assist the Foundation
                alongside First View during riots or raids when no civil personnel are deployed.
              </p>
            </div>
            <figure className="overflow-hidden border border-cyan-400/20">
              <img
                src="/images/virux-vanguard.jpg"
                alt="IF-104 Iron Vanguard: No Breach Survives Iron Vanguard"
                width={1024}
                height={535}
                className="h-auto w-full object-cover"
              />
            </figure>
          </div>

          {/* IF-034 FIRST VIEW & PHOBOS SHADOWS */}
          <div className="grid gap-10 border-t border-white/10 pt-14 md:grid-cols-2">
            <div className="space-y-4">
              <figure className="overflow-hidden border border-cyan-400/20">
                <img
                  src="/images/virux-hero.jpg"
                  alt="IF-034 First View: Prepared for the unknown. Built for intervention."
                  width={761}
                  height={436}
                  className="h-56 w-full object-cover"
                />
              </figure>
              <div>
                <p className="font-mono text-xs font-bold tracking-widest text-cyan-400 uppercase">
                  IF-034
                </p>
                <h4 className="mt-1 text-xl font-bold text-white">“First View”</h4>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Dedicated escort and field security unit tasked with protecting PROPDA agents and
                  supporting on-site terminal checkups and containment work.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <figure className="overflow-hidden border border-cyan-400/20">
                <img
                  src="/images/virux-phobos.jpg"
                  alt="Phobos Shadows: Unseen. Unyielding. Absolute."
                  width={640}
                  height={370}
                  className="h-56 w-full object-cover"
                />
              </figure>
              <div>
                <p className="font-mono text-xs font-bold tracking-widest text-cyan-400 uppercase">
                  Special Operations
                </p>
                <h4 className="mt-1 text-xl font-bold text-white">Phobos Shadows</h4>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  “Unseen. Unyielding. Absolute.” Covert Virux tactical unit operating in
                  high-sensitivity deployments and briefing operations.
                </p>
              </div>
            </div>
          </div>

          {/* IF-141 & IF-253 */}
          <div className="divide-y divide-white/10 border-t border-white/10">
            <div className="grid gap-4 py-6 lg:grid-cols-[120px_240px_1fr] lg:items-baseline">
              <span className="font-mono text-xs font-bold tracking-widest text-cyan-400">
                IF-141
              </span>
              <h4 className="text-lg font-bold text-white">“The Guardians”</h4>
              <p className="text-sm leading-relaxed text-white/75">
                Combat medical support unit providing emergency treatment to Virux operatives and
                Foundation personnel during PROP incidents.
              </p>
            </div>
            <div className="grid gap-4 py-6 lg:grid-cols-[120px_240px_1fr] lg:items-baseline">
              <span className="font-mono text-xs font-bold tracking-widest text-cyan-400">
                IF-253
              </span>
              <h4 className="text-lg font-bold text-white">“Justice’s Partners”</h4>
              <p className="text-sm leading-relaxed text-white/75">
                Internal discipline and compliance division enforcing VC&amp;A rules across on-site
                personnel both in-roleplay and out-of-roleplay.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE PROP CLASSIFICATION DOCTRINE */}
      <section
        id="virux-props"
        className="mx-auto max-w-[1400px] border-t border-cyan-400/15 px-6 py-24 sm:px-12"
      >
        <div className="pb-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            PROP Classification Doctrine
          </h2>
          <p className="mt-2 text-sm text-white/65">
            Official Virux Corporation &amp; Associates threat taxonomy for
            Protocol-Resistant-Obfuscation-Parasites.
          </p>
        </div>

        <div className="max-w-full overflow-x-auto pb-2">
          <div className="relative inline-flex items-center gap-1 rounded-full border border-cyan-400/20 bg-[#08151c] p-1 font-mono">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 rounded-full bg-cyan-400 transition-all duration-300 ease-out"
              style={{ left: pillStyle.left, width: pillStyle.width }}
            />
            {PROP_TIERS.map((tier, idx) => (
              <button
                key={tier.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => handleSelectProp(idx)}
                className={`relative z-10 shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wider uppercase transition-colors ${
                  propIdx === idx ? 'text-[#050a0d]' : 'text-white/70 hover:text-white'
                }`}
              >
                {tier.code}
              </button>
            ))}
          </div>
        </div>

        <div
          key={activeProp.id}
          className={`mt-10 ${swipeDir === 'left' ? 'animate-swipe-left' : 'animate-swipe-right'}`}
        >
          <div className={`border-l-2 pl-5 ${activeProp.accent}`}>
            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              {activeProp.code} · {activeProp.scpClass} · {activeProp.codename}
            </h3>
            <p className="mt-1.5 font-mono text-xs text-white/65">
              Threat Level: {activeProp.threat} · Containment Priority: {activeProp.priority}
            </p>
            <p className="mt-4 max-w-4xl text-sm leading-relaxed text-white/80">
              {activeProp.description}
            </p>
          </div>

          <div className="mt-8 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-3">
            <div>
              <h4 className="font-mono text-xs font-bold tracking-wider text-cyan-300 uppercase">
                Key Characteristics
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-white/75">
                {activeProp.characteristics.map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs font-bold tracking-wider text-cyan-300 uppercase">
                Handling &amp; Containment
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-white/75">
                {activeProp.handling.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs font-bold tracking-wider text-cyan-300 uppercase">
                Documented Examples
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-white/75">
                {activeProp.examples.map((ex) => (
                  <li key={ex} className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ETHICS COMMITTEE FAD CONTRACT */}
      <section
        id="virux-contract"
        className="mx-auto max-w-[1400px] border-t border-cyan-400/15 px-6 py-20 sm:px-12"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-cyan-400/15 pb-8 md:flex-row md:items-end">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Foundation FAD Contract
          </h2>
          <button
            type="button"
            onClick={() => flipTo('/ec/fad')}
            className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-teal-300 transition-colors hover:text-teal-200"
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
              <span className="text-sm font-bold text-cyan-200">{term.label}</span>
              <p className="text-sm leading-relaxed text-white/75">{term.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ICA-STYLE HOW TO JOIN FOOTER */}
      <footer
        id="virux-join"
        className="mx-auto max-w-[1400px] border-t border-cyan-400/15 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Join Virux Corporation
            </h2>
            <p className="mt-3 text-sm text-white/65">
              Join the official Virux Corporation &amp; Associates Discord server to apply for
              PROPDA, Ambassador’s &amp; Affairs Corps, or Corporative Intervention Forces.
            </p>
            <a
              href="https://discord.gg/exvQvx7Jpk"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Join Virux Discord
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {REQUIREMENTS.map((req) => (
              <div key={req} className="border-l-2 border-cyan-400/60 pl-4">
                <p className="text-sm font-semibold text-white">{req}</p>
              </div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
