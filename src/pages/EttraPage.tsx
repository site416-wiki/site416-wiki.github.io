import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, ExternalLink, Search } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';

function highlightMatch(text: string, query: string) {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="rounded bg-orange-400/30 px-0.5 text-orange-100">
        {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

interface PlatoonItem {
  code: string;
  motto?: string;
  attachedDivision: string;
  summary: string;
}

const PLATOONS: PlatoonItem[] = [
  {
    code: 'Platoon A',
    motto: 'Summon obliteration amidst uncertainty.',
    attachedDivision: 'H.A.O.D. “Spartan-9” Frontliners',
    summary:
      'The platoon most involved in conventional warfare. Utilising manpower and combat strength, Platoon A spearheads operations and maintains operational integrity from the rear.',
  },
  {
    code: 'Platoon B',
    motto: 'Inhale death. Exhale control.',
    attachedDivision: 'C.B.R.N. “Cordon-7”',
    summary:
      'Handles biohazard and chemical attacks as field specialists. Members are trained to manage biological and chemical emergencies, enforce quarantine zones, and conduct personnel screenings.',
  },
  {
    code: 'Platoon C',
    motto: 'Nemo Resideo.',
    attachedDivision: 'M.C. “Sanctum-4”',
    summary:
      'Manages resource distribution and on-field resupply for all Foundation personnel. Platoon C mans the ETTRA Forward Operating Base on Site-416, distributing supplies and establishing temporary safe zones for on-field units.',
  },
  {
    code: 'Platoon D',
    attachedDivision: 'Under S.E.O. Direct Oversight',
    summary:
      'A temporary platoon consisting of Trainees and Standard Officers. Platoon-wide deployments occur during trainings to provide live field experience for Trainees.',
  },
];

interface DivisionItem {
  name: string;
  designation: string;
  motto: string;
  recruitment?: string;
  description: string;
}

const DIVISIONS: DivisionItem[] = [
  {
    name: 'Heavy Assault and Ordnance Division',
    designation: 'H.A.O.D. “Spartan-9” Frontliners · Platoon A',
    motto: '“Chaos trembles when it hears us coming.”',
    recruitment: 'Public Tryout · Internal Tryout',
    description:
      'Formed to repel riots, raids, and breaches requiring heavy firepower, while serving as specialists in bomb defusal and explosive ordnance. Trained for strength, determination, power, and endurance to complete missions with decisive force.',
  },
  {
    name: 'Chemical, Biological, Radiological, and Nuclear Specialists',
    designation: 'C.B.R.N. “Cordon-7” · Platoon B',
    motto: '“Inhale death, exhale control.”',
    description:
      'Tasked with eradicating and mitigating all CBRN threats using specialized weaponry and high-risk zone control. Demands strict discipline when enforcing containment protocols alongside additional Foundation authority and perks.',
  },
  {
    name: 'Medical Corps',
    designation: 'M.C. “Sanctum-4” · Platoon C',
    motto: '“Nemo intractatus relinquendus.”',
    description:
      'The medical support division of ETTRA Station 42, adhering to the ethos of leaving no casualties untreated. Paramedics are trained to preserve life anywhere, anytime, under any field conditions.',
  },
  {
    name: 'Office of Operational Oversight',
    designation: 'O.o.O.O.',
    motto: '“To predict the unpredictable.”',
    recruitment: 'Application',
    description:
      'Responsible for drafting contingency plans for scenarios requiring E.T.T.R.A. response and acting as the central coordinating division between ETTRA and wider Foundation personnel.',
  },
  {
    name: 'Standards Enforcement Office',
    designation: 'S.E.O. / SO',
    motto: '“To draw a line between chaos and order.”',
    recruitment: 'Application',
    description:
      'Tasked with upholding law and internal rules within ETTRA. Supervises all operations and ensures personnel operate in accordance with guidelines and operation manuals.',
  },
];

interface DrillEntry {
  id: string;
  command: string;
  shorthand?: string;
  details: string[];
}

interface DrillCategory {
  id: string;
  label: string;
  entries: DrillEntry[];
}

const TRAINING_GUIDE: DrillCategory[] = [
  {
    id: 'faces',
    label: 'Faces',
    entries: [
      {
        id: 'face-left',
        command: '“Left, Face.”',
        details: ['Turn 90 degrees to your left.'],
      },
      {
        id: 'face-right',
        command: '“Right, Face.”',
        details: ['Turn 90 degrees to your right.'],
      },
      {
        id: 'face-about',
        command: '“About, Face.”',
        details: ['Turn 180 degrees.'],
      },
      {
        id: 'incline-left',
        command: '“Left, Incline.”',
        details: ['Turn 45 degrees to your left.'],
      },
      {
        id: 'incline-right',
        command: '“Right, Incline.”',
        details: ['Turn 45 degrees to your right.'],
      },
      {
        id: 'face-control',
        command: '“Control, Face.” & “Center, Face.”',
        details: [
          'Control, Face: Track the instructor so your direction matches the instructor’s direction. Spin when the instructor is not visible or stands on top of your head. Only broken by “Center, Face.”',
          'Center, Face (“Centre, Face.” is also valid): Face the instructor’s general direction.',
        ],
      },
      {
        id: 'face-lock',
        command: '“Lock, Face.” & “Unlock, Face.”',
        details: [
          'Lock, Face: Do not move or face another direction. Only broken by “Unlock, Face.” Not valid during “Control, Face.”',
          'Unlock, Face: Breaks “Lock, Face.” Any other face called by the instructor is false.',
        ],
      },
    ],
  },
  {
    id: 'guns',
    label: 'Gun Commands',
    entries: [
      {
        id: 'gun-pa',
        command: 'Present, Arms.',
        shorthand: '[PA',
        details: ['Equip your primary weapon.'],
      },
      {
        id: 'gun-oa',
        command: 'Order, Arms.',
        shorthand: '[OA',
        details: ['Unequip your primary weapon.'],
      },
      {
        id: 'gun-aim',
        command: 'Aim. / Aim [Name]',
        details: [
          'Aim straight in front of you. If a name is called, aim at that person.',
          'Invalid if the instructor has not called Present, Arms ([PA).',
        ],
      },
      {
        id: 'gun-fire',
        command: 'Fire.',
        shorthand: '[F',
        details: ['Fire 1 bullet. Invalid if Aim has not been called.'],
      },
      {
        id: 'gun-faw',
        command: 'Fire at will.',
        shorthand: '[FaW',
        details: ['Fire continuously until ordered to Cease, Fire.'],
      },
      {
        id: 'gun-cf',
        command: 'Cease, Fire.',
        shorthand: '[CF',
        details: ['Stop firing immediately.'],
      },
      {
        id: 'gun-burst',
        command: 'Burst, Fire.',
        details: ['Fire 3 times.'],
      },
      {
        id: 'gun-pf',
        command: 'Parade, Fire.',
        shorthand: '[PF',
        details: ['Shoot once 45 degrees into the air. If Aim was called beforehand, continue aiming after firing.'],
      },
      {
        id: 'gun-reload',
        command: 'Reload / Empty, Mag. / Execute, [Name]',
        details: [
          'Reload: Reload your magazine. If Aim was called beforehand, continue aiming after.',
          'Empty, Mag: Empty your entire magazine; do not reload afterward.',
          'Execute, [Name]: Terminate the named target.',
        ],
      },
      {
        id: 'gun-golden',
        command: 'The Golden Rule',
        details: [
          'Only active when declared by the instructor: DO NOT aim at any friendly personnel on your team. If a friendly stands in front of you, stop aiming/firing and resume once they move clear.',
        ],
      },
    ],
  },
  {
    id: 'formations',
    label: 'Formations',
    entries: [
      {
        id: 'form-wedge',
        command: 'Wedge & Inverted Wedge',
        shorthand: '[W / [iW',
        details: [
          'Keep shoulders aligned with the person next to you. With an even number of operatives (excluding instructor), form 2 wings.',
          'Wedge ([W): With an odd count, place 1 operative directly behind the instructor.',
          'Inverted Wedge ([iW): With an odd count, place 1 operative directly in front of the instructor.',
          'HYP = Hold Your Position (do not move from your spot).',
        ],
      },
      {
        id: 'form-wings',
        command: 'Wings / Echelons',
        shorthand: '[LW / [RW / [ILW / [IRW',
        details: [
          'Form an aligned wing on the called side: Left Wing ([LW / [LE) on instructor’s left shoulder, Right Wing ([RW / [RE) on right shoulder.',
          'Inverted Left Wing ([ILW / [ILE) and Inverted Right Wing ([IRW / [IRE) form forward from the respective shoulder.',
        ],
      },
      {
        id: 'form-box-diamond',
        command: 'Box & Diamond',
        shorthand: '[B / [D',
        details: [
          'Box ([B): Align shoulders and leave space around the instructor. With 3 operatives, 2 take the front left/right and 1 takes the rear.',
          'Diamond ([D): Corners of the diamond always fill first unless there are only 3 operatives (excluding instructor).',
        ],
      },
      {
        id: 'form-vip',
        command: 'VIP Box',
        shorthand: '[VB',
        details: [
          'Weapons must always be drawn, facing outward away from the instructor with room inside. Corners fill first (if alone, stand in front; if 3, front corners plus rear).',
          'Never leave your position unless the VIP moves. Keep the VIP shielded from exposure and engage hostiles only within your firing angle.',
        ],
      },
      {
        id: 'form-prisoner',
        command: 'Prisoner Box',
        shorthand: '[PB',
        details: [
          'Weapons must always point inward at the prisoner/instructor.',
          'ONLY SHOOT IF: the hostage holds a firearm, holds a melee weapon, moves from their original position (even crouched), pulls out a radio (even without speaking), or raises a shield (at instructor’s discretion).',
        ],
      },
      {
        id: 'form-files',
        command: 'Single File Line & Double File Line',
        shorthand: '[SFL / [DFL',
        details: [
          'Maintain keycard distance behind the operative ahead. In DFL, form 2 parallel columns (front forms a wedge; uneven operative goes directly behind the instructor at the rear).',
          '“Forward, March!”: Follow and mirror everything the instructor does.',
          '“Prepare, Kick!”: Jump sequentially after the person ahead of you jumps.',
          '“Halt!”: Stop immediately wherever you are; do not adjust your position.',
        ],
      },
      {
        id: 'form-walls',
        command: 'Walls',
        shorthand: '[BW / [RW / [LW / [FW',
        details: [
          'No gaps between operatives; stand tight in a centered straight line looking away from the instructor.',
          'Adjust the wall as the speaker moves unless HYP (Hold Your Position) has been called.',
        ],
      },
    ],
  },
  {
    id: 'breaching',
    label: 'Breaching',
    entries: [
      {
        id: 'breach-std',
        command: 'Standard Breaching',
        details: [
          'The Breacher stands on the keycard scanner side of the door; operatives stack on the opposite side facing them. Listen only to the Breacher.',
          'Always enter opposite the direction of the operative ahead of you (if they go left, you go right). Last person MUST stay at the door.',
          'Commands: “Prepare,” (aim weapon to signal ready) · “Breach!” (enter 1 by 1, neutralize or capture all threats) · “Clear!” (called by any operative once clear).',
        ],
      },
      {
        id: 'breach-devil',
        command: 'Devil Breaching',
        details: [
          'Same stack and alternating entry as Standard Breaching, except the last person must NOT stay at the door.',
          'Commands: “?” (Breacher asks if ready) · “.” (operatives reply ready) · “!” (enter 1 by 1 to clear threats) · “Clear!” (called once room is clear).',
        ],
      },
    ],
  },
];

export default function EttraPage() {
  const { flipTo } = usePageFlip();
  const [openMenu, setOpenMenu] = useState<'departments' | null>(null);
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right' | null>(null);
  const [query, setQuery] = useState('');
  const [openEntries, setOpenEntries] = useState<Record<string, boolean>>({});
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pillStyle, setPillStyle] = useState({ left: 4, width: 80 });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'ETTRA | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/ettra-logo.png';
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

  const visibleEntries = useMemo(() => {
    if (!trimmedQuery) {
      return TRAINING_GUIDE[activeTabIdx].entries.map((entry) => ({
        ...entry,
        categoryLabel: TRAINING_GUIDE[activeTabIdx].label,
      }));
    }
    const matches: Array<DrillEntry & { categoryLabel: string }> = [];
    for (const cat of TRAINING_GUIDE) {
      for (const entry of cat.entries) {
        const hay = `${entry.command} ${entry.shorthand ?? ''} ${entry.details.join(' ')}`.toLowerCase();
        if (hay.includes(trimmedQuery)) {
          matches.push({ ...entry, categoryLabel: cat.label });
        }
      }
    }
    return matches;
  }, [activeTabIdx, trimmedQuery]);

  const toggleEntry = (id: string) => {
    setOpenEntries((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div id="top" className="min-h-screen bg-[#0b0a09] text-white antialiased selection:bg-orange-400/30">
      {/* =================================================================
          HERO: FULL-BLEED TACTICAL SHOWCASE (WINZY / EGYPT STYLE)
      ================================================================== */}
      <section className="relative h-screen min-h-[680px] w-full bg-[#0b0a09]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/ettra-hero-clean.jpg"
            alt="ETTRA Station 42 Anchor-5 Tactical Lineup"
            width={881}
            height={467}
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,10,9,0.72) 0%, rgba(11,10,9,0.22) 32%, rgba(11,10,9,0.28) 68%, rgba(11,10,9,0.96) 100%)',
            }}
          />
        </div>

        {/* Giant Editorial Display Wordmark Above Squad */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[15%] z-10 flex justify-center select-none"
        >
          <span className="bg-gradient-to-b from-white/85 via-orange-100/65 to-orange-400/20 bg-clip-text text-[20vw] leading-none font-black tracking-[0.06em] text-transparent uppercase sm:text-[16vw]">
            ETTRA
          </span>
        </div>

        {/* Standard Centered 3-Column Navbar */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="/images/ettra-logo.png"
              alt="ETTRA Official Emblem"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">ETTRA</span>
          </a>

          <nav
            aria-label="ETTRA Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-orange-300/15 bg-[#14110e]/65 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'departments' ? null : 'departments')}
              className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Departments
              <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </button>
            <a href="#ettra-mandate" className="transition-colors hover:text-white">
              Mandate
            </a>
            <a href="#ettra-platoons" className="transition-colors hover:text-white">
              Platoons
            </a>
            <a href="#ettra-divisions" className="transition-colors hover:text-white">
              Divisions
            </a>
            <a href="#ettra-training" className="transition-colors hover:text-white">
              Training Guide
            </a>

            {openMenu === 'departments' ? (
              <div className="absolute top-full left-1/2 mt-2.5 grid w-[440px] -translate-x-1/2 grid-cols-2 gap-1 rounded-2xl border border-orange-300/15 bg-[#120f0c]/95 p-2 shadow-2xl backdrop-blur-xl">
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
                  onClick={() => setOpenMenu(null)}
                  className="block w-full rounded-xl bg-orange-400/20 px-3 py-2 text-left text-xs font-semibold text-orange-200"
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
              href="https://discord.gg/fs4sV4QTNd"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-orange-300/15 bg-[#14110e]/65 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-orange-300/15 bg-[#14110e]/65 px-3.5 py-1.5 text-[13px] font-medium text-white/90 backdrop-blur-md sm:flex transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none cursor-pointer"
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

        {/* Centered Motto Quote Only (pure Winzy/Egypt hero like AMI / RAISA) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-8 z-20 flex justify-center px-6">
          <p
            className="max-w-2xl text-center text-base tracking-wide text-white/85 italic sm:text-lg"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            “We hold dominion over paranormalcy, and our law supersedes Murphy's.”
          </p>
        </div>
      </section>

      {/* =================================================================
          SECTION 1: MANIFESTO & STATION 42 "ANCHOR-5"
      ================================================================== */}
      <section
        id="ettra-mandate"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-24 sm:px-12 md:py-28"
      >
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Emergent Threat Tactical Response Authority
          </h1>
          <p className="mt-2 text-sm text-orange-300/90">Station 42 · “Anchor-5” · Site-416</p>
        </div>

        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Curiosity;
            </h2>

            <div className="space-y-4 text-[15px] leading-relaxed text-white/78">
              <p>
                If there was one thing known about it, it would be how unpredictable it is. It has
                guided us through the treacherous seas, to start civilisations outside of our caves.
                It has brought human engineering to unforeseen levels. It has killed those who
                yearned for the skies, and many more have died for the sake of discovery.
              </p>
              <p>
                We wish to shine our light of curiosity into every corner of this cosmos, to find
                the answer to everything. However, what if we shined our light of curiosity at
                things that should not exist? The things that hunted countless lives before, and
                haunt many more.
              </p>
              <p>
                The Foundation was built on the bedrocks of curiosity. This curiosity has pushed us
                to learn about these unspeakable horrors. We discovered anomalies, on our very
                planet, within our reach. It seemed to be a cheat code and the answer to everything
                in the universe.
              </p>
              <p>
                However, curiosity proves to be fatal. There are times when curiosity killed
                bright-minded people, and anomalies seemed to become a threat to humanity. The
                Foundation decided to protect humanity by containing and researching anomalies, to
                satisfy our desire for discovery while keeping them from endangering civilisations.
              </p>
              <p className="border-l-2 border-orange-400 pl-4 text-white/92">
                As the light of curiosity continues shining, it ultimately causes anomalies to
                become a threat to humanity. When all things fail and everything is lost, they call
                us. When the light of curiosity starts to falter, we emerge. We are the final
                curtain of humanity.
              </p>
            </div>

            <div className="border-t border-white/10 pt-6 text-sm leading-relaxed text-white/75">
              <strong className="text-white">Station 42 (“Anchor-5”):</strong> E.T.T.R.A. is
              specialised in dissolving the development of major threats, and in the worst-case
              scenario, responding to major threats occurring at Foundation Sites. Station 42
              operates across four primary platoons and five specialised divisions.
            </div>
          </div>

          <div className="space-y-8 lg:col-span-6">
            <figure>
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#14110e]">
                <img
                  src="/images/ettra-briefing.jpg"
                  alt="ETTRA Station 42 CBRN and OoOO Locker Room Briefing"
                  width={1024}
                  height={637}
                  className="h-auto w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs text-white/55">
                Station 42 personnel briefing alongside CBRN “Cordon-7” and Office of Operational
                Oversight officers.
              </figcaption>
            </figure>

            <figure>
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#14110e]">
                <img
                  src="/images/ettra-stack.jpg"
                  alt="ETTRA Tactical Squad Stacked Outside SCP-999 Chamber"
                  width={1024}
                  height={551}
                  className="h-auto w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs text-white/55">
                Anchor-5 tactical stack staged on containment breach standby outside SCP-999.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: STATION 42 PLATOONS (BORDERLESS ROWS)
      ================================================================== */}
      <section
        id="ettra-platoons"
        className="border-t border-white/10 bg-[#0f0d0b] py-24 md:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-12">
          <h2 className="mb-12 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Anchor-5 Platoon Structure
          </h2>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {PLATOONS.map((platoon) => (
              <div
                key={platoon.code}
                className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-4">
                  <h3 className="text-xl font-semibold text-white">{platoon.code}</h3>
                  <div className="mt-1 text-xs font-medium text-orange-300/90">
                    {platoon.attachedDivision}
                  </div>
                  {platoon.motto ? (
                    <p className="mt-2 text-xs text-white/55 italic">“{platoon.motto}”</p>
                  ) : null}
                </div>
                <div className="md:col-span-8">
                  <p className="text-[15px] leading-relaxed text-white/78">{platoon.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 3: SPECIALIZED DIVISIONS & RECRUITMENT
      ================================================================== */}
      <section
        id="ettra-divisions"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-24 sm:px-12 md:py-28"
      >
        <h2 className="mb-12 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Specialized Divisions
        </h2>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {DIVISIONS.map((div) => (
            <div
              key={div.name}
              className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-5">
                <h3 className="text-xl font-semibold text-white">{div.name}</h3>
                <div className="mt-1 text-xs font-medium text-orange-300/90">
                  {div.designation}
                </div>
                <p className="mt-2 text-xs text-white/60 italic">{div.motto}</p>
                {div.recruitment ? (
                  <div className="mt-3 text-[11px] font-medium tracking-wide text-white/75">
                    Recruitment: <span className="text-orange-200">{div.recruitment}</span>
                  </div>
                ) : null}
              </div>
              <div className="md:col-span-7">
                <p className="text-[15px] leading-relaxed text-white/78">{div.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================================
          SECTION 4: INTERACTIVE TRAINING & DRILL GUIDE
      ================================================================== */}
      <section
        id="ettra-training"
        className="border-t border-white/10 bg-[#0f0d0b] py-24 md:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-12">
          <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                E.T.T.R.A. Training Guide
              </h2>
              <p className="mt-2 text-xs text-white/50">
                Unofficial field reference by oskarbroman77 &amp; reggietheguy26
              </p>
            </div>

            <div className="relative w-full md:w-80">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-white/45"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search commands, formations, drills..."
                aria-label="Search ETTRA Training Guide"
                className="w-full rounded-full border border-white/15 bg-white/5 py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-white/40 focus:border-orange-400/60 focus:outline-none"
              />
            </div>
          </div>

          {!trimmedQuery ? (
            <div className="mb-8 overflow-x-auto pb-2">
              <div
                role="tablist"
                aria-label="Training Guide Sections"
                className="relative inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] p-1"
              >
                <div
                  aria-hidden="true"
                  style={{
                    transform: `translateX(${pillStyle.left - 4}px)`,
                    width: `${pillStyle.width}px`,
                  }}
                  className="pointer-events-none absolute top-1 bottom-1 left-1 rounded-full bg-orange-400 transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                {TRAINING_GUIDE.map((cat, idx) => {
                  const isSelected = idx === activeTabIdx;
                  return (
                    <button
                      key={cat.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleSelectTab(idx)}
                      className={`relative z-10 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none ${
                        isSelected ? 'text-[#0b0a09]' : 'text-white/70 hover:text-white'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="mb-6 text-xs text-white/60">
              Showing {visibleEntries.length} matching drill{visibleEntries.length === 1 ? '' : 's'}
            </div>
          )}

          <div
            key={trimmedQuery ? `search-${trimmedQuery}` : TRAINING_GUIDE[activeTabIdx].id}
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
            {visibleEntries.length === 0 ? (
              <div className="py-10 text-center text-sm text-white/50">
                No training commands match “{query}”.
              </div>
            ) : (
              visibleEntries.map((entry) => {
                const isOpen = trimmedQuery ? true : Boolean(openEntries[entry.id]);
                return (
                  <div key={entry.id} className="py-4">
                    <button
                      type="button"
                      onClick={() => toggleEntry(entry.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:outline-none"
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <ChevronRight
                          className={`h-4 w-4 shrink-0 text-orange-400 transition-transform duration-200 ${
                            isOpen ? 'rotate-90' : ''
                          }`}
                          aria-hidden="true"
                        />
                        <span className="text-[15px] font-medium text-white">
                          {highlightMatch(entry.command, query)}
                        </span>
                        {entry.shorthand ? (
                          <span className="font-mono text-xs text-orange-300/85">
                            {highlightMatch(entry.shorthand, query)}
                          </span>
                        ) : null}
                      </div>
                      {trimmedQuery ? (
                        <span className="shrink-0 text-[11px] text-white/45">
                          {entry.categoryLabel}
                        </span>
                      ) : null}
                    </button>

                    {isOpen ? (
                      <div className="mt-3 space-y-2 pl-7 text-sm leading-relaxed text-white/75">
                        {entry.details.map((line, i) => (
                          <p key={i}>{highlightMatch(line, query)}</p>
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

      {/* HOW TO JOIN FOOTER */}
      <footer
        id="ettra-join"
        className="mx-auto max-w-[1400px] border-t border-orange-200/10 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">How to Join</h2>
            <p className="mt-3 text-sm text-white/60">
              We look forward to welcoming more members, to be part of the cast when the curtain
              falls. Join the official ETTRA Discord server for tryout schedules and applications.
            </p>
            <a
              href="https://discord.gg/fs4sV4QTNd"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Join ETTRA Discord
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div className="border-l-2 border-orange-400/50 pl-5">
              <h3 className="text-sm font-bold text-white">Public &amp; Internal Tryouts</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                Heavy Assault and Ordnance Division (H.A.O.D. “Spartan-9” Frontliners) recruits
                through both public and internal tryouts announced in the ETTRA Discord server.
              </p>
            </div>
            <div className="border-l-2 border-orange-400/50 pl-5">
              <h3 className="text-sm font-bold text-white">Divisional Applications</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                The Office of Operational Oversight (O.o.O.O.) and Standards Enforcement Office
                (S.E.O.) recruit via formal applications inside the ETTRA Discord server.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
