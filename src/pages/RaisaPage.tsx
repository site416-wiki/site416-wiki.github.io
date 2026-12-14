import { useEffect, useState } from 'react';
import { ChevronDown, ExternalLink, Lock } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';

interface KeycardSpec {
  level: number;
  label: string;
  classification: string;
  colorHex: string;
  textDark: boolean;
  scope: string;
  physical: string;
  informational: string;
  countermeasures: string;
}

const KEYCARDS: KeycardSpec[] = [
  {
    level: 0,
    label: 'LEVEL 0',
    classification: 'FOR OFFICIAL USE ONLY',
    colorHex: '#9e9996',
    textDark: true,
    scope:
      'Issued to low-level personnel handling manual or non-essential labor. No access to anomaly information or containment areas (except Class-D assigned to experiments).',
    physical: 'Restricted access to basic facility corridors only.',
    informational: 'Bare minimum access limited strictly to occupational duties.',
    countermeasures: 'Standard facility access revocation upon termination.',
  },
  {
    level: 1,
    label: 'LEVEL 1',
    classification: 'CONFIDENTIAL',
    colorHex: '#f5e027',
    textDark: true,
    scope: 'Issued to personnel operating within the proximity of contained anomalies.',
    physical: 'All Level 0 zones plus outside sector access (not advised without clearance).',
    informational: 'Minimal SCP information, basic Departmental and Sectoral information.',
    countermeasures: 'Standard keycard tracking and access logging.',
  },
  {
    level: 2,
    label: 'LEVEL 2',
    classification: 'RESTRICTED',
    colorHex: '#f5c400',
    textDark: true,
    scope: 'Issued to personnel requiring direct physical and informational access to anomalies.',
    physical: 'Access to most SCP containment chambers, controls, and all Level 1 zones.',
    informational: 'General SCP information, primary Departmental and limited Sectoral files.',
    countermeasures: 'Logged chamber entry; audit trail monitored by RAISA.',
  },
  {
    level: 3,
    label: 'LEVEL 3',
    classification: 'SECRET',
    colorHex: '#f59e3d',
    textDark: true,
    scope:
      'Issued to senior personnel requiring thorough information regarding facility anomalies and field operations.',
    physical: 'Most SCP containment chambers, facility alarm controls, and all Level 2 zones.',
    informational: 'Moderate Departmental, Sectoral, SCP, and Local Facility Operations files.',
    countermeasures: 'Stolen L-3 keycards automatically expire after 168 hours (1 week).',
  },
  {
    level: 4,
    label: 'LEVEL 4',
    classification: 'TOP SECRET',
    colorHex: '#ea5822',
    textDark: false,
    scope:
      'Issued to senior administration handling Operational Intelligence, digital infrastructure, strategic data, and major research projects.',
    physical: 'High facility access, specific gate lockdown controls, and all Level 3 zones.',
    informational: 'High SCP, Departmental, Sectoral, and Regional Foundation Operations files.',
    countermeasures: 'Stolen L-4 keycards automatically expire after 12 hours.',
  },
  {
    level: 5,
    label: 'LEVEL 5',
    classification: 'THAUMIEL',
    colorHex: '#e61e2a',
    textDark: false,
    scope:
      'Issued to apex command requiring near-complete, unlimited access to Foundation intelligence and strategic operations.',
    physical: 'Full physical access across facility sectors (RAISA Sector requires RAISA/O43 keycards).',
    informational: 'Nearly full informational access and Foundation-wide operations.',
    countermeasures:
      'Stolen L-5 keycards always expire after 6 hours. Embedded Near-Field Communication (NFC) chip restricts card function to a 1-meter radius of the bearer.',
  },
];

function ScpKeycardGraphic({
  card,
  selected,
  onSelect,
}: {
  card: KeycardSpec;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`group relative w-full overflow-hidden rounded-lg text-left transition-transform duration-200 focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:outline-none ${
        selected
          ? 'scale-[1.03] ring-2 ring-white shadow-[0_14px_40px_rgba(0,0,0,0.75)]'
          : 'opacity-85 hover:opacity-100 hover:scale-[1.015]'
      }`}
    >
      {/* Authentic SCP Foundation Keycard Layout */}
      <div className="overflow-hidden rounded-lg bg-[#f3f3f1] text-[#111111]">
        {/* Colored Top Header Band */}
        <div
          style={{ backgroundColor: card.colorHex }}
          className="flex items-center justify-between px-3.5 py-2.5"
        >
          <div className="flex items-center gap-2">
            <div>
              <p className="font-sans text-xl font-black leading-none tracking-tight text-[#111111]">
                SCP
              </p>
              <p className="mt-0.5 text-[7px] font-bold tracking-wider text-[#111111]/85 uppercase">
                Secure. Contain. Protect.
              </p>
            </div>
            {/* Minimal SCP Ring Emblem */}
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="h-6 w-6 opacity-85"
            >
              <circle cx="12" cy="12" r="8.5" stroke="#111111" strokeWidth="1.8" />
              <circle cx="12" cy="12" r="3.5" stroke="#111111" strokeWidth="1.5" />
              <path d="M12 3.5V8.5M19.3 16.2L15 13.7M4.7 16.2L9 13.7" stroke="#111111" strokeWidth="1.6" />
            </svg>
          </div>

          {/* Matrix QR + Direction Arrow */}
          <div className="flex items-center gap-2">
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="#111111"
              aria-hidden="true"
              className="h-7 w-7 opacity-80"
            >
              <rect x="1" y="1" width="7" height="7" fill="none" stroke="#111111" strokeWidth="1.8" />
              <rect x="3.5" y="3.5" width="2" height="2" />
              <rect x="20" y="1" width="7" height="7" fill="none" stroke="#111111" strokeWidth="1.8" />
              <rect x="22.5" y="3.5" width="2" height="2" />
              <rect x="1" y="20" width="7" height="7" fill="none" stroke="#111111" strokeWidth="1.8" />
              <rect x="3.5" y="22.5" width="2" height="2" />
              <rect x="11" y="2" width="2.5" height="2.5" />
              <rect x="15" y="5" width="2.5" height="2.5" />
              <rect x="11" y="11" width="3" height="3" />
              <rect x="16" y="12" width="2.5" height="2.5" />
              <rect x="11" y="17" width="2.5" height="2.5" />
              <rect x="17" y="18" width="3" height="3" />
              <rect x="22" y="14" width="2.5" height="4" />
              <rect x="13" y="22" width="4" height="2.5" />
              <rect x="21" y="22" width="4" height="4" />
            </svg>
            <span className="text-sm font-black text-[#111111]" aria-hidden="true">
              ▶
            </span>
          </div>
        </div>

        {/* White Lower Clearance Band */}
        <div className="flex items-center justify-between px-3.5 py-2.5">
          <div className="min-w-0 pr-2">
            <p className="font-mono text-xs font-extrabold tracking-tight text-[#111111]">
              {card.label}
            </p>
            <p className="mt-0.5 text-[7px] leading-tight text-[#111111]/70">
              Showing this key card to personnel with an insufficient security clearance is strictly
              forbidden.
            </p>
          </div>
          <span className="text-sm font-black text-[#111111]" aria-hidden="true">
            ▶
          </span>
        </div>

        {/* Colored Bottom Strip */}
        <div style={{ backgroundColor: card.colorHex }} className="h-2.5 w-full" />
      </div>
    </button>
  );
}

export default function RaisaPage() {
  const { flipTo } = usePageFlip();
  const [openMenu, setOpenMenu] = useState<'departments' | null>(null);
  const [selectedLevel, setSelectedLevel] = useState(5);

  useEffect(() => {
    document.title = 'RAISA | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = './images/raisa-logo.png';
    window.scrollTo(0, 0);
  }, []);

  const activeCard = KEYCARDS.find((k) => k.level === selectedLevel) ?? KEYCARDS[5];

  return (
    <div id="top" className="min-h-screen bg-[#07080a] text-white">
      {/* FULL-BLEED ANONYMOUS ARCHIVAL VAULT HERO */}
      <section className="relative h-screen min-h-[700px] w-full overflow-hidden">
        <img
          src="./images/raisa-office-clean.jpg"
          alt="RAISA Department Office"
          width={1024}
          height={457}
          className="absolute inset-0 h-full w-full object-cover object-center [filter:brightness(0.42)_contrast(1.15)_saturate(0.45)]"
        />

        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(232,228,213,0.12),transparent_60%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07080a]/85 via-transparent to-[#07080a]"
          aria-hidden="true"
        />

        {/* Monumental Archival Title */}
        <div
          className="pointer-events-none absolute inset-x-0 top-[16%] z-10 flex flex-col items-center px-4 text-center select-none"
          aria-hidden="true"
        >
          <h1 className="font-sans text-[clamp(88px,19vw,270px)] font-extrabold leading-[0.84] tracking-[0.04em] bg-gradient-to-b from-[#f3efe2]/90 via-[#d8d3c2]/45 to-white/10 bg-clip-text text-transparent">
            RAISA
          </h1>
        </div>

        {/* Bottom Quote */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-12 z-20 mx-auto max-w-3xl px-6 text-center select-none"
          aria-hidden="true"
        >
          <p
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
            className="text-lg italic leading-relaxed text-[#f3efe2]/90 sm:text-xl"
          >
            “(...) The rest of the Foundation can call us weirdos, bleeding-hearts, progressives,
            but the fact is so much simpler than that: we are the sharp rock.”
          </p>
          <p className="mt-2 text-xs tracking-widest text-white/50 uppercase">
            Maria Jones, Ex-Director of RAISA
          </p>
        </div>

        {/* CENTERED 3-COLUMN FLOATING GLASS PILL NAVBAR */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="./images/raisa-logo.png"
              alt="RAISA Official Logo"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">RAISA</span>
          </a>

          <nav
            aria-label="RAISA Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-[#e8e4d5]/15 bg-[#15171b]/65 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'departments' ? null : 'departments')}
              className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Departments
              <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </button>
            <a href="#raisa-overview" className="transition-colors hover:text-white">
              Overview
            </a>
            <a href="#raisa-keycards" className="transition-colors hover:text-white">
              Keycard System
            </a>
            <a href="#raisa-archive" className="transition-colors hover:text-white">
              Archive
            </a>

            {openMenu === 'departments' ? (
              <div className="absolute top-full left-1/2 mt-2.5 grid w-[440px] -translate-x-1/2 grid-cols-2 gap-1 rounded-2xl border border-[#e8e4d5]/15 bg-[#0f1115]/95 p-2 shadow-2xl backdrop-blur-xl">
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
                  onClick={() => setOpenMenu(null)}
                  className="block w-full rounded-xl bg-[#e8e4d5]/15 px-3 py-2 text-left text-xs font-semibold text-[#f3efe2]"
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
                  onClick={() => {
                    setOpenMenu(null);
                    flipTo('/ettra');
                  }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-xs text-orange-300 hover:bg-white/10 hover:text-orange-200"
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
              href="https://discord.gg/cSjn2ZqbXx"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e8e4d5]/15 bg-[#15171b]/65 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="flex items-center gap-2 rounded-full border border-[#e8e4d5]/15 bg-[#15171b]/65 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              <img
                src="./images/ec-official-seal.png"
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

      {/* OVERVIEW & PROTECTED SITE-07 */}
      <section id="raisa-overview" className="mx-auto max-w-[1400px] px-6 py-20 sm:px-12">
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1fr_1.45fr] lg:items-start">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Recordkeeping, Archival &amp; Information Security Administration
            </h2>
            <p className="mt-3 text-xs text-[#e8e4d5]/65">
              Headquarters: Protected Site-07 (Alaska) · Site-416 Cooled Servers Room
            </p>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-white/75">
            <p>
              <strong className="text-[#f3efe2]">RAISA</strong> is an internal yet fairly
              independent organization within the SCP Foundation that holds the original key to the
              Foundation’s library of vast knowledge, along with the responsibility of regulating
              who gets to hold a copy of the key.
            </p>
            <p>
              Most of its personnel are stationed at <strong className="text-white">Protected Site-07</strong>,
              floating over the waves near the shores of Alaska and housing the Foundation’s core
              databases. Due to its strategic importance, Site-416 maintains dedicated RAISA
              representatives and an isolated RAISA Sector (accessible exclusively to RAISA and O43
              keycards).
            </p>
            <p className="text-white/60">
              On paper, RAISA keeps the Foundation’s databases secure and intact, defends documents
              against intrusion and infiltration, and audits file inconsistencies to discern whether
              their cause is mundane, malicious, or anomalous.
            </p>
          </div>
        </div>
      </section>

      {/* INTERACTIVE SCP KEYCARD VAULT (LEVEL 0 TO LEVEL 5) */}
      <section id="raisa-keycards" className="mx-auto max-w-[1400px] px-6 py-16 sm:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Security Clearance Keycard System
          </h2>
          <p className="text-xs text-white/50">
            Select any keycard to inspect Site-416 clearance scope &amp; anti-theft countermeasures
          </p>
        </div>

        {/* 6 Authentic SCP Keycard Graphics */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {KEYCARDS.map((card) => (
            <ScpKeycardGraphic
              key={card.level}
              card={card}
              selected={selectedLevel === card.level}
              onSelect={() => setSelectedLevel(card.level)}
            />
          ))}
        </div>

        {/* Active Keycard Specification Panel */}
        <div className="mt-10 grid gap-8 border-t border-white/10 pt-8 lg:grid-cols-[260px_1fr]">
          <div>
            <span
              style={{ color: activeCard.colorHex }}
              className="font-mono text-xs font-extrabold tracking-widest uppercase"
            >
              {activeCard.label}
            </span>
            <h3 className="mt-1 text-2xl font-bold text-white">{activeCard.classification}</h3>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="border-l border-white/20 pl-4">
              <p className="text-xs font-semibold text-white/50 uppercase">Scope</p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/80">{activeCard.scope}</p>
            </div>
            <div className="border-l border-white/20 pl-4">
              <p className="text-xs font-semibold text-white/50 uppercase">Physical Access</p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/80">{activeCard.physical}</p>
            </div>
            <div className="border-l border-white/20 pl-4">
              <p className="text-xs font-semibold text-white/50 uppercase">Information Access</p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/80">
                {activeCard.informational}
              </p>
            </div>
            <div className="border-l border-cyan-400/50 pl-4">
              <p className="text-xs font-semibold text-cyan-300 uppercase">Countermeasures</p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                {activeCard.countermeasures}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ARCHIVAL CAPTURES */}
      <section
        id="raisa-archive"
        className="mx-auto max-w-[1400px] border-t border-white/10 px-6 py-20 sm:px-12"
      >
        <div className="border-b border-white/10 pb-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Archival Captures
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <article className="group">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f13]">
              <img
                src="./images/raisa-office-clean.jpg"
                alt="RAISA Department Office"
                width={1024}
                height={457}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <h3 className="mt-4 text-base font-semibold text-white">RAISA Department Office</h3>
            <p className="mt-1 text-xs text-white/55">
              Senior Archivist &amp; Observers stationed outside the Site-416 office
            </p>
          </article>

          <article className="group">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f13]">
              <img
                src="./images/raisa-field.jpg"
                alt="RAISA Classified Field Liaison"
                width={944}
                height={492}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <h3 className="mt-4 text-base font-semibold text-white">Classified Sector Audit</h3>
            <p className="mt-1 text-xs text-white/55">
              RAISA liaison &amp; classified escorts conducting clearance verification
            </p>
          </article>

          {/* Deliberate Redacted Anonymity Slot */}
          <div className="flex flex-col justify-between rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-6">
            <div className="flex items-center gap-2 font-mono text-xs text-white/50">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>FILE-07 // EXPUNGED</span>
            </div>
            <div className="my-6 space-y-2.5">
              <div className="h-3 w-4/5 rounded bg-white/10" aria-hidden="true" />
              <div className="h-3 w-3/5 rounded bg-white/10" aria-hidden="true" />
              <div className="h-3 w-11/12 rounded bg-white/10" aria-hidden="true" />
            </div>
            <p className="text-xs leading-relaxed text-white/50">
              Additional RAISA visual records and personnel dossiers are withheld by order of
              Information Security.
            </p>
          </div>
        </div>
      </section>

      {/* OFFICIAL R.A.I.S.A. CLEARANCE SEAL FOOTER */}
      <footer className="mx-auto max-w-[1400px] border-t border-white/10 px-6 py-16 sm:px-12">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 sm:flex-row">
          <img
            src="./images/raisa-logo.png"
            alt="R.A.I.S.A. Official Seal"
            width={84}
            height={84}
            className="h-20 w-20 shrink-0 object-contain"
          />
          <div
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
            className="text-center tracking-[0.08em] text-[#f3efe2]"
          >
            <p className="text-lg font-semibold uppercase sm:text-2xl">
              THIS DOCUMENT HAS BEEN CLEARED BY R.A.I.S.A.
            </p>
            <p className="mt-1 text-base font-medium uppercase text-[#e8e4d5]/85 sm:text-xl">
              FOR ALL PERSONNEL
            </p>
          </div>
          <img
            src="./images/raisa-logo.png"
            alt=""
            aria-hidden="true"
            width={84}
            height={84}
            className="hidden h-20 w-20 shrink-0 object-contain sm:block"
          />
        </div>
      </footer>
    </div>
  );
}
