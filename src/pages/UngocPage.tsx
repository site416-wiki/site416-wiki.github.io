import { useEffect } from 'react';
import { ExternalLink } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { SubfactionsMenu } from '../components/SubfactionsMenu';

const FIVEFOLD_MISSION = [
  {
    pillar: 'Survival',
    desc: 'Ensure the continued existence of the human species.',
  },
  {
    pillar: 'Concealment',
    desc: 'Maintain the Veil of secrecy so the global population remains shielded from the terrifying truths of parathreats.',
  },
  {
    pillar: 'Protection',
    desc: 'Act as the shelter between individual human lives and para-threat entities that seek to harm them.',
  },
  {
    pillar: 'Destruction',
    desc: 'Systematically identify, neutralize, and eradicate parathreats that pose severe danger to humanity.',
  },
  {
    pillar: 'Education',
    desc: 'Advance the frontiers of science and research, turning the unknown into the known.',
  },
];

const PHYSICS_SUBUNITS = [
  {
    code: 'ST-1102',
    name: 'Strike Team 1102 “Broken Dagger”',
    desc: 'Covert operations unit trained for stealth missions, sabotage, and targeted eliminations behind enemy lines.',
  },
  {
    code: 'AT-735',
    name: 'Assessment Team 735 “Sparkplug”',
    desc: 'Specialized intelligence unit assessing anomalous threats, locations, and organizations to determine Coalition response.',
  },
  {
    code: 'ST-1819',
    name: 'Strike Team 1819 “Bullet Rain”',
    desc: 'Tactical fire support team dominating the battlefield through coordinated suppressive fire and strategic holds.',
  },
  {
    code: 'MEDICS',
    name: 'Combat Medics “Bone Snappers”',
    desc: 'Selected from PHYSICS main force for rapid on-field trauma stabilization. Motto: “At the edge of death, we drag you back.”',
  },
];

const COALITION_ARMS = [
  {
    name: 'PSYCHE Division & Embassy',
    role: 'Diplomatic Arm & External Affairs',
    summary:
      'Oversees the Coalition’s external relations, handling negotiations, partnerships, alliances, mergers, and diplomatic agreements with Groups of Interest and allied organisations.',
    units: [
      'Special Observers: Monitor scientific, archaeological, and external investigations for emergent parathreats.',
      'Ambassadors: Maintain diplomatic contacts with non-hostile occult powers.',
    ],
    links: [
      { label: 'External Affairs Embassy', href: 'https://discord.gg/qEmsdxH3wd' },
      { label: 'PSYCHE Entry Form', href: 'https://forms.gle/Sk4kp6LypMpeMShz6' },
    ],
  },
  {
    name: 'PTOLEMY Division',
    role: 'Support & Research and Development',
    summary:
      'The logistical and scientific backbone of the Coalition, maintaining smooth day-to-day operations while directing and funding anomalous R&D across the 108 member organizations.',
    units: [
      'Research and Development: Coordinates new technologies across Council of 108 member organizations.',
      'Logistics & Support: Supplies PHYSICS strike teams, diplomatic missions, and Ganzir Sector-09.',
    ],
    links: [{ label: 'PTOLEMY Discord', href: 'https://discord.gg/7rT4PneU6j' }],
  },
];

const DIPLOMACY_TRACKS = [
  {
    title: 'Site Handpick',
    items: [
      '500+ Members and professional staff leadership',
      'Completed Discord server, custom map, and Factions Hub',
      'Strict compliance with SCP:RP, Roblox, Discord ToS, and Site/FH regulations',
      'Clean record with no SCP:RP Factions Hub punishments',
    ],
  },
  {
    title: 'Partnership Requirements',
    items: [
      '100+ Members with professional leadership and finished Discord server',
      'Basic moderation and Bloxlink verification active',
      'Mutual benefit for both groups',
      'Clean record following SCP:RP, Roblox, and Discord ToS',
    ],
  },
];

export default function UngocPage() {
  const { flipTo } = usePageFlip();

  useEffect(() => {
    document.title = 'UN Global Occult Coalition | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/ungoc-logo.png';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#060a12] text-white">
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

        {/* 3D Perspective-Warped Wing Text Along Left & Right Formation Wings */}
        <div
          aria-hidden="true"
          style={{ perspective: '560px' }}
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden select-none"
        >
          {/* Left Wing: UNITED NATIONS */}
          <div
            style={{
              transform: 'rotateX(46deg) rotateZ(19deg)',
              transformOrigin: 'center center',
            }}
            className="absolute top-[55%] left-[6%] w-[42%] text-center sm:top-[56%] sm:left-[7%]"
          >
            <span className="block bg-gradient-to-b from-white/95 via-sky-200/80 to-blue-400/25 bg-clip-text font-sans text-[clamp(24px,4.3vw,64px)] leading-none font-black tracking-[0.12em] text-transparent uppercase drop-shadow-[0_6px_18px_rgba(0,0,0,0.85)]">
              United Nations
            </span>
          </div>

          {/* Right Wing: GLOBAL OCCULT COALITION */}
          <div
            style={{
              transform: 'rotateX(46deg) rotateZ(-19deg)',
              transformOrigin: 'center center',
            }}
            className="absolute top-[55%] right-[5%] w-[44%] text-center sm:top-[56%] sm:right-[6%]"
          >
            <span className="block bg-gradient-to-b from-white/95 via-sky-200/80 to-blue-400/25 bg-clip-text font-sans text-[clamp(20px,3.5vw,52px)] leading-none font-black tracking-[0.09em] text-transparent uppercase drop-shadow-[0_6px_18px_rgba(0,0,0,0.85)]">
              Global Occult Coalition
            </span>
          </div>
        </div>

        {/* CENTERED 3-COLUMN NAVBAR */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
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
            <span className="text-[15px] font-bold tracking-tight text-white">UN GOC</span>
          </a>

          <nav
            aria-label="UN GOC Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-blue-300/20 bg-[#0c1629]/75 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <SubfactionsMenu currentPath="/subfactions/ungoc" />
            <a href="#goc-mission" className="transition-colors hover:text-white">
              Mission
            </a>
            <a href="#goc-physics" className="transition-colors hover:text-white">
              PHYSICS
            </a>
            <a href="#goc-arms" className="transition-colors hover:text-white">
              PSYCHE &amp; PTOLEMY
            </a>
            <a href="#goc-join" className="transition-colors hover:text-white">
              Join GOC
            </a>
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
        <div className="pointer-events-none absolute inset-x-0 bottom-10 z-20 flex flex-col items-center px-6 text-center">
          <p
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
            className="text-lg italic tracking-wide text-blue-100/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-2xl"
          >
            “United Against the Paranormal.”
          </p>
        </div>
      </section>

      {/* MANDATE, FIVEFOLD MISSION & SQUAD FEATURE */}
      <section id="goc-mission" className="mx-auto max-w-[1400px] px-6 py-20 sm:px-12">
        <div className="grid gap-12 border-b border-blue-300/10 pb-14 lg:grid-cols-[1fr_1.45fr] lg:items-start">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              United Nations Global Occult Coalition
            </h1>
            <p className="mt-4 text-xs font-semibold tracking-wider text-blue-300/80 uppercase">
              Council of 108 · Ganzir Sector-09 · Directorate-0
            </p>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-white/78">
            <p>
              Forged in 1945 in the aftermath of World War II and the Seventh Occult War, the{' '}
              <strong className="text-white">United Nations Global Occult Coalition (GOC)</strong>{' '}
              unites UN member states and the <strong className="text-blue-300">Council of 108</strong>{' '}
              under one absolute mandate: the preservation of human existence. We investigate,
              contain, and eliminate supernatural and anomalous threats ranging from rogue cults to
              reality-breaking entities.
            </p>
            <p>
              Commanded from <strong className="text-white">Ganzir Sector-09</strong> in the
              Atlantic Ocean by <strong className="text-white">Directorate-0</strong> (a 13-member
              cabinet of Division Directors, advisors, and the Undersecretary-General), this UNGOC
              prioritizes roleplay quality, daily operational structure, and meaningful engagement
              across every rank from Recruits to High Command.
            </p>
          </div>
        </div>

        {/* Full-Width Illuminated Seal & Squad Showcase */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-blue-300/15 bg-[#0b1220]">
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
            <div key={m.pillar} className="border-l-2 border-blue-400/60 pl-4">
              <h2 className="text-base font-extrabold tracking-wide text-blue-300 uppercase">
                {m.pillar}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-white/75">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PHYSICS DIVISION & SUBUNITS */}
      <section
        id="goc-physics"
        className="mx-auto max-w-[1400px] border-t border-blue-300/10 px-6 py-20 sm:px-12"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-blue-300/10 pb-8 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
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
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-blue-300/25 bg-blue-400/10 px-4 py-2 text-xs font-semibold text-blue-200 transition-colors hover:bg-blue-400/20"
          >
            PHYSICS Discord
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="divide-y divide-white/10">
          {PHYSICS_SUBUNITS.map((unit) => (
            <div
              key={unit.code}
              className="grid gap-4 py-7 lg:grid-cols-[120px_300px_1fr] lg:items-baseline"
            >
              <span className="text-xs font-extrabold tracking-widest text-blue-400">
                {unit.code}
              </span>
              <h3 className="text-lg font-bold text-white">{unit.name}</h3>
              <p className="text-sm leading-relaxed text-white/75">{unit.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PSYCHE & PTOLEMY DIVISIONS */}
      <section
        id="goc-arms"
        className="mx-auto max-w-[1400px] space-y-14 border-t border-blue-300/10 px-6 py-20 sm:px-12"
      >
        <div className="grid gap-12 lg:grid-cols-2">
          {COALITION_ARMS.map((arm) => (
            <div key={arm.name} className="space-y-5 border-l-2 border-blue-400/60 pl-6">
              <div>
                <h2 className="text-2xl font-bold text-white sm:text-3xl">{arm.name}</h2>
                <p className="mt-1 text-xs font-semibold text-blue-300/80">{arm.role}</p>
              </div>
              <p className="text-sm leading-relaxed text-white/75">{arm.summary}</p>
              <ul className="space-y-2 text-xs leading-relaxed text-white/70">
                {arm.units.map((u) => (
                  <li key={u} className="flex gap-2">
                    <span className="text-blue-400" aria-hidden="true">
                      ·
                    </span>
                    <span>{u}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 pt-2">
                {arm.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-blue-300/25 bg-blue-400/10 px-4 py-2 text-xs font-semibold text-blue-200 transition-colors hover:bg-blue-400/20"
                  >
                    {l.label}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Diplomacy & Affiliation Requirements */}
        <div className="border-t border-white/10 pt-14">
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Diplomatic Affiliations &amp; Partnerships
          </h2>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            {DIPLOMACY_TRACKS.map((track) => (
              <div key={track.title}>
                <h3 className="border-b border-white/10 pb-3 text-sm font-bold tracking-wider text-blue-300 uppercase">
                  {track.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                  {track.items.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="text-blue-400" aria-hidden="true">
                        ·
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ICA-STYLE HOW TO JOIN FOOTER */}
      <footer
        id="goc-join"
        className="mx-auto max-w-[1400px] border-t border-blue-300/10 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">Join the Coalition</h2>
            <p className="mt-3 text-sm text-white/65">
              Join the main UNGOC Discord server or External Affairs Embassy to attend tryouts,
              apply for divisions, or establish diplomatic relations (must be 13+).
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://discord.gg/zB7jvdxZbx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                Join GOC Main Server
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://discord.gg/qEmsdxH3wd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-blue-400/10 px-6 py-2.5 text-xs font-semibold text-blue-200 transition-colors hover:bg-blue-400/20 focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:outline-none"
              >
                PSYCHE Embassy
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            <div className="border-l-2 border-blue-400/60 pl-4">
              <p className="text-sm font-bold text-white">PHYSICS</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Enter via tryouts or divisional application. Strike Teams require a special Strike
                Team tryout.
              </p>
            </div>
            <div className="border-l-2 border-sky-400/60 pl-4">
              <p className="text-sm font-bold text-white">PSYCHE</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Application only via the PSYCHE Entry Form. Strong diplomacy and bargaining skills
                required.
              </p>
            </div>
            <div className="border-l-2 border-indigo-400/60 pl-4">
              <p className="text-sm font-bold text-white">PTOLEMY</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Join through the PTOLEMY Division Discord server for support and anomalous R&amp;D.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
