import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { SubfactionsMenu } from '../components/SubfactionsMenu';

interface RoeEntry {
  tier: string;
  indicator: string;
  protocol: string;
}

interface RoeTab {
  id: string;
  label: string;
  summary: string;
  entries: RoeEntry[];
}

const ROE_TABS: RoeTab[] = [
  {
    id: 'personnel',
    label: 'Personnel Threats',
    summary:
      'Operators are obliged to issue at least two Verbal Warnings before engaging non-hostiles (active hostiles excluded). Ethics Committee, Omega-1, and Zulu-9 are excluded when acting with valid reason; for OoTA and Task Force 416, ask why they are aiming and depart if possible.',
    entries: [
      {
        tier: 'Hostile',
        indicator: 'Aggressive behavior, firing on operators, persistent stalking, any Hostile GoI, or Kill-on-Sight Neutral GoI.',
        protocol: 'Immediate neutralization authorized. If Foundation personnel are stalking, record footage and report to the Ethics Committee.',
      },
      {
        tier: 'Potential Hostile',
        indicator: 'Firing in your direction, persistent proximity stalking, or large armed groups surrounding the unit or VIP.',
        protocol: 'Order them to stand down and relocate. If aggression continues, escalate to Hostile and record evidence for Ethics Committee enforcement.',
      },
      {
        tier: 'Neutral',
        indicator: 'Neutral GoIs carrying weapons without focusing on the unit, or coincidental overlap in operational areas.',
        protocol: 'Remain vigilant; approach if stalking is suspected. If they open fire, neutralize while recording and present proof to the Ethics Committee.',
      },
      {
        tier: 'Civil',
        indicator: 'Unarmored personnel accompanied by guards or carrying at most a sidearm.',
        protocol: 'Keep weapons lowered, allow contract inquiries, and watch carefully for disguised Hostile GoI infiltrators.',
      },
      {
        tier: 'Client',
        indicator: 'Verified contract holders or personnel requesting an active Main Force guarding call.',
        protocol: 'Full close-protection priority. If only one Main Force operator is present on a guarding call, Cicada External Affairs undeploys so Main Force can guard the client.',
      },
    ],
  },
  {
    id: 'rooms',
    label: 'Room Assessment',
    summary:
      'Room threat levels are assessed by scanning windows, counting armed personnel, and reading body posture (combat stance, guarding stance, or casual stance) prior to entry.',
    entries: [
      {
        tier: 'Hostile & Hostage',
        indicator: 'Active hostile holding a civilian, ally, or contracted individual at gunpoint, or an armed breach stack behind a closed door.',
        protocol: 'If a contracted client is involved and entry is permitted, coordinate breach and extraction; otherwise move the VIP clear of active firefights (excluding IPB and E&T operational coverage).',
      },
      {
        tier: 'Restricted Room',
        indicator: 'Spaces restricted under Ethics Committee FAD GoI Regulations V.2.',
        protocol: 'Do not enter without valid clearance. MCZ and HCZ sub-clearance applies strictly while escorting an active guarding contract client.',
      },
      {
        tier: 'Heightened Security',
        indicator: 'Allied units in combat stance with no window visibility and tightened security perimeters.',
        protocol: 'Query personnel before entry. Respect site control held by ETTRA MR+, Ethics Committee / Omega-1, and OoTA / Task Force 416.',
      },
      {
        tier: 'Safe Room',
        indicator: 'Casual allied guards or unoccupied room with no signs of active threat.',
        protocol: 'Cleared for normal operations. If Task Force 416, Omega-1, or Zulu-9 insist you vacate, depart immediately.',
      },
    ],
  },
  {
    id: 'general',
    label: 'Site-Wide Threats',
    summary:
      'General threat posture scales dynamically with Site-416 alert codes, active SCP breaches, riots, and raids.',
    entries: [
      {
        tier: 'Code Black / Control Room Compromise',
        indicator: 'Severe site-wide crisis or hostile virus insertion into the Control Room.',
        protocol: 'Move VIP immediately to a secluded safe area, enforce keycard-distance perimeter, and hold tight formation ([FW in corners, [D in room centers).',
      },
      {
        tier: 'Keter Breach',
        indicator: 'High-severity anomaly breach caused by containment failure or hostile GoI action.',
        protocol: 'Maintain normal VIP guard if distant. If an immediate threat, distract the anomaly while 1 to 2 Main Force operators extract the VIP.',
      },
      {
        tier: 'Raid or Riot',
        indicator: 'Hostile GoI raid, Neutral GoI clash, or Class-D riot near the client.',
        protocol: 'Relocate the client to a safer sector regardless of preference (exception: Internal Press Bureau covering an official press release).',
      },
      {
        tier: 'Euclid Breach / Code Vigilance',
        indicator: 'Moderate breach or heightened alert capable of escalating into a raid or riot.',
        protocol: 'Continue standard VIP operations while preparing immediate fallback routes away from threatened zones.',
      },
    ],
  },
];

export default function GcfPage() {
  const { flipTo } = usePageFlip();
  const [roeIdx, setRoeIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right'>('left');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  useEffect(() => {
    document.title = 'Grand Cicada Front | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/gcf-logo.png';
    window.scrollTo(0, 0);
  }, []);

  useLayoutEffect(() => {
    const updatePill = () => {
      const btn = tabRefs.current[roeIdx];
      if (btn) {
        setPillStyle({ left: btn.offsetLeft, width: btn.offsetWidth });
      }
    };
    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [roeIdx]);

  const handleSelectRoe = (nextIdx: number) => {
    if (nextIdx === roeIdx) return;
    setSwipeDir(nextIdx > roeIdx ? 'left' : 'right');
    setRoeIdx(nextIdx);
  };

  const activeRoe = ROE_TABS[roeIdx] ?? ROE_TABS[0];

  return (
    <div id="top" className="min-h-screen bg-[#060907] text-white">
      {/* FULL-BLEED NVG BRIEFING HERO */}
      <section className="relative h-screen min-h-[700px] w-full bg-[#060907]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/gcf-hero.jpg"
            alt="Grand Cicada Front Tactical Briefing Room"
            width={640}
            height={405}
            className="h-full w-full object-cover object-center [filter:brightness(0.76)_contrast(1.08)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,9,7,0.82) 0%, rgba(6,9,7,0.18) 32%, rgba(6,9,7,0.42) 68%, rgba(6,9,7,0.98) 100%)',
            }}
          />
        </div>

        {/* CENTERED 3-COLUMN NAVBAR */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:outline-none"
          >
            <img
              src="/images/gcf-logo.png"
              alt="Grand Cicada Front Official Insignia"
              width={34}
              height={34}
              className="h-8.5 w-8.5 rounded-full object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Grand Cicada Front
            </span>
          </a>

          <nav
            aria-label="Grand Cicada Front Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-emerald-400/20 bg-[#0b130d]/85 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <SubfactionsMenu currentPath="/subfactions/gcf" />
            <a href="#gcf-overview" className="transition-colors hover:text-emerald-300">
              Lore
            </a>
            <a href="#gcf-divisions" className="transition-colors hover:text-emerald-300">
              Divisions
            </a>
            <a href="#gcf-roe" className="transition-colors hover:text-emerald-300">
              Rules of Engagement
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/73WrMA2wq8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-[#0b130d]/85 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-emerald-500/20 focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-emerald-400/20 bg-[#0b130d]/85 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:flex"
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

        {/* FULL-NAME HERO WORDMARK (NO GCF ABBREVIATION) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-14 z-20 flex flex-col items-center px-6 text-center select-none"
        >
          <span className="bg-gradient-to-b from-white via-emerald-200/90 to-emerald-500/25 bg-clip-text text-[clamp(38px,7.8vw,116px)] leading-[0.94] font-black tracking-[0.04em] text-transparent uppercase drop-shadow-[0_12px_36px_rgba(0,0,0,0.92)]">
            Grand Cicada Front
          </span>
          <p className="mt-4 font-mono text-xs tracking-[0.3em] text-emerald-300/85 uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            Your Word, Our Commitment
          </p>
        </div>
      </section>

      {/* LORE & AURELIAN COLLAPSE ORIGIN */}
      <section id="gcf-overview" className="mx-auto max-w-[1400px] px-6 py-24 sm:px-12">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Grand Cicada Front
            </h1>

            <p className="text-base leading-relaxed text-white/80">
              Born from the chaos of the Aurelian Collapse, the Grand Cicada Front began as an
              underground network of disillusioned military officers, ex-intelligence agents, and
              hardened survivalists bound by a loyalty deeper than blood. Operating as an
              independent private military entity without allegiance to any nation, they view
              themselves not merely as mercenaries, but as architects of order where institutions
              have failed.
            </p>

            <p className="text-sm leading-relaxed text-white/70">
              Named after the cicada as a symbol of dependability and cyclical resurgence, the
              Grand Cicada Front specializes in long-term campaigns, urban infiltration, asymmetric
              warfare, and resource extraction across jungles, deserts, and fortified urban
              sectors.
            </p>
          </div>

          <figure className="overflow-hidden border border-emerald-400/20">
            <img
              src="/images/gcf-stack.jpg"
              alt="Grand Cicada Front Night-Vision Tactical Formation"
              width={640}
              height={309}
              className="h-auto w-full object-cover"
            />
          </figure>
        </div>
      </section>

      {/* DIVISIONS */}
      <section
        id="gcf-divisions"
        className="mx-auto max-w-[1400px] space-y-16 border-t border-emerald-400/15 px-6 py-24 sm:px-12"
      >
        <div className="border-b border-emerald-400/15 pb-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Divisions</h2>
        </div>

        {/* 1. GRAND CICADA MAIN FORCE */}
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <figure className="overflow-hidden border border-emerald-400/20">
            <img
              src="/images/gcf-mainforce.jpg"
              alt="Grand Cicada Main Force: Your Word, Our Commitment"
              width={640}
              height={295}
              className="h-auto w-full object-cover"
            />
          </figure>
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Grand Cicada Main Force
            </h3>
            <p className="text-sm leading-relaxed text-white/78">
              A ruthless, highly adaptable paramilitary collective forged from ex-soldiers,
              intelligence veterans, and survivalists. Operating outside national allegiance, the
              Main Force specializes in unconventional warfare, client close protection,
              infiltration, asymmetric operations, and surgical battlefield control across any
              terrain.
            </p>
            <a
              href="https://discord.gg/73WrMA2wq8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/20"
            >
              Main Force Server
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 2. CICADA EXTERNAL AFFAIRS (STAGGERED) */}
        <div className="grid gap-10 border-t border-white/10 pt-16 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div className="space-y-4">
            <div>
              <h3 className="text-2xl font-bold text-white sm:text-3xl">Cicada External Affairs</h3>
              <p className="mt-1 text-xs font-medium text-emerald-300/80">
                Diplomacy &amp; Contract Enforcement
              </p>
            </div>
            <p className="text-sm leading-relaxed text-white/78">
              Serves as the formal diplomatic division of the Grand Cicada Front, managing external
              relations, securing guarding and operational contracts, and ensuring every agreement
              is properly documented, registered, and enforced with professionalism and
              confidentiality.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href="https://forms.gle/XnUphPMYz6NE6GQ56"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/20"
              >
                External Affairs Application
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://discord.gg/HwAg9eDj"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white/80 transition-colors hover:bg-white/10"
              >
                External Affairs Server
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="overflow-hidden border border-emerald-400/20">
            <img
              src="/images/gcf-cea.jpg"
              alt="Cicada External Affairs Banner"
              width={1233}
              height={308}
              className="h-auto w-full object-cover"
            />
          </figure>
        </div>
      </section>

      {/* INTERACTIVE RULES OF ENGAGEMENT DOCTRINE */}
      <section
        id="gcf-roe"
        className="mx-auto max-w-[1400px] border-t border-emerald-400/15 px-6 py-24 sm:px-12"
      >
        <div className="pb-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Rules of Engagement Doctrine
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-white/65">
            Official field engagement framework governing threat recognition, client protection,
            and restricted-zone compliance on Site-416.
          </p>
        </div>

        <div className="max-w-full overflow-x-auto pb-2">
          <div className="relative inline-flex items-center gap-1 rounded-full border border-emerald-400/20 bg-[#0c140e] p-1 font-mono">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 rounded-full bg-emerald-400 transition-all duration-300 ease-out"
              style={{ left: pillStyle.left, width: pillStyle.width }}
            />
            {ROE_TABS.map((tab, idx) => (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => handleSelectRoe(idx)}
                className={`relative z-10 shrink-0 rounded-full px-4 py-1.5 text-xs font-bold tracking-wider uppercase transition-colors ${
                  roeIdx === idx ? 'text-[#060907]' : 'text-white/70 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div
          key={activeRoe.id}
          className={`mt-8 ${swipeDir === 'left' ? 'animate-swipe-left' : 'animate-swipe-right'}`}
        >
          <p className="max-w-4xl border-l-2 border-emerald-400/60 pl-4 text-sm leading-relaxed text-white/80">
            {activeRoe.summary}
          </p>

          <div className="mt-8 divide-y divide-white/10 border-t border-white/10">
            {activeRoe.entries.map((entry) => (
              <div
                key={entry.tier}
                className="grid gap-4 py-6 lg:grid-cols-[200px_1fr_1fr] lg:items-baseline"
              >
                <span className="font-mono text-xs font-bold tracking-wider text-emerald-300 uppercase">
                  {entry.tier}
                </span>
                <p className="text-sm leading-relaxed text-white/70">{entry.indicator}</p>
                <p className="text-sm leading-relaxed text-white/85">{entry.protocol}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ICA-STYLE HOW TO JOIN FOOTER */}
      <footer
        id="gcf-join"
        className="mx-auto max-w-[1400px] border-t border-emerald-400/15 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Join Grand Cicada Front
            </h2>
            <p className="mt-3 text-sm text-white/65">
              Enlist in the Grand Cicada Main Force or apply to Cicada External Affairs to manage
              contracts and diplomatic operations.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://discord.gg/73WrMA2wq8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                Main Force Discord
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://forms.gle/XnUphPMYz6NE6GQ56"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-5 py-2.5 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/20 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                External Affairs Form
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="border-l-2 border-emerald-400/60 pl-4">
              <p className="text-sm font-bold text-white">Main Force</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Paramilitary close protection, asymmetric operations, and contract security across
                Site-416.
              </p>
            </div>
            <div className="border-l-2 border-white/30 pl-4">
              <p className="text-sm font-bold text-white">Cicada External Affairs</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Negotiation, registration, and enforcement of official contracts with neutral and
                Foundation partners.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
