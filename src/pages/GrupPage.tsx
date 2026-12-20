import { useEffect } from 'react';
import { Crosshair, ExternalLink, FileWarning, Radio } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { SubfactionsMenu } from '../components/SubfactionsMenu';

const HISTORICAL_FILES = [
  {
    era: 'WWII // ACTIVATION',
    title: 'Division “Psychotronics” Founded',
    body: 'Created as a subsidiary of the Main Directorate of the General Staff (GRU) under direct orders from Joseph Stalin upon discovering the anomalous world. Tasked not merely with containment, but with weaponizing anomalies to serve the USSR, GRU-P and Spetsnaz GRU (GRU-S) launched full-scale wartime raids on Foundation sites deep behind enemy lines before being forced into the shadows.',
  },
  {
    era: '1991 // DISSOLUTION',
    title: 'Surviving the Collapse',
    body: 'Following the collapse of the Soviet Union, the Foundation and rival Groups of Interest prematurely declared GRU Division “P” neutralized. Structured as an arm of the military, GRU retained its core command despite losing roughly ██% of its forces, quietly rebuilding out of sight.',
  },
  {
    era: '2008 // REARMAMENT',
    title: 'Post-2008 Reductions & Resurgence',
    body: 'Severe military reductions after the 2008 Russo-Georgian War struck GRU-P hard, yet renewed funding from sympathetic Russian High Command enabled full reorganization. Additional Spetsnaz GRU-S operators brought heavy firepower and counter-intelligence experience, while delegated foreign agents formed GRU-[CLASSIFIED].',
  },
  {
    era: 'SITE-416 // NORWAY',
    title: 'The Declined Proposal & Unauthorized Entry',
    body: 'After embedding spies to map vulnerabilities across isolated Site-416, GRU-P offered neutrality and general security in exchange for temporary extraction of Foundation anomalies. When Site Directorates declined the proposal as too unpredictable, GRU-P bypassed authorization entirely: infiltrating through smooth talking and persuasion to extract assets, SCPs, and occasionally personnel themselves.',
  },
];

const DOCTRINE_PILLARS = [
  {
    index: '01',
    title: 'Subversion Before Firepower',
    detail:
      'GRU-P accomplishes its objectives without inciting unnecessary violence whenever possible. Negotiations, bribes, gaslighting, persuasion, and manipulation are standard operational tools.',
  },
  {
    index: '02',
    title: 'Decisive Retaliation',
    detail:
      'While covert acquisition is preferred, GRU Division “P” operates with ruthless efficiency. If engaged in combat by Foundation forces, operatives strike back without hesitation.',
  },
  {
    index: '03',
    title: 'Spetsnaz GRU (GRU-S) Support',
    detail:
      'Reinforced by veteran Spetsnaz GRU detachments providing heavy assault firepower, helicopter insertion, and counter-intelligence across hostile territory: Any Mission. Any Time. Any Place.',
  },
  {
    index: '04',
    title: 'Foreign Intelligence & GRU-[CLASSIFIED]',
    detail:
      'Delegated foreign operatives embedded inside target facilities map vulnerabilities, blend into routine operations, and pave the way for asset extraction.',
  },
];

export default function GrupPage() {
  const { flipTo } = usePageFlip();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'GRU Division “P” · Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/grup-logo.png';
  }, []);

  return (
    <div
      id="top"
      className="min-h-screen bg-[#0b0d0a] text-[#ebe5d5] antialiased selection:bg-[#c81e1e]/55 selection:text-white"
    >
      {/* =================================================================
          HERO: FULL-BLEED NIGHT HELICOPTER WRECKAGE & CONSTRUCTIVIST BAR
      ================================================================== */}
      <section className="relative flex min-h-[100vh] w-full flex-col justify-between overflow-hidden bg-[#0b0d0a]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/images/grup-hero.jpg"
            alt="GRU Division P operatives standing before a burning helicopter at night under the caption Be The Reason"
            width={2000}
            height={1000}
            className="h-full w-full object-cover object-center opacity-75"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,13,10,0.72) 0%, rgba(11,13,10,0.22) 40%, rgba(11,13,10,0.78) 78%, #0b0d0a 100%)',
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
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none"
          >
            <img
              src="/images/grup-logo.png"
              alt="GRU Division P Emblem"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              GRU Division “P”
            </span>
          </a>

          <nav
            aria-label="GRU Division P Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-[#e5a922]/25 bg-[#121510]/80 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <SubfactionsMenu />
            <a href="#dossier" className="transition-colors hover:text-[#e5a922]">
              Dossier
            </a>
            <a href="#communique" className="transition-colors hover:text-[#e5a922]">
              Letter
            </a>
            <a href="#spetsnaz" className="transition-colors hover:text-[#e5a922]">
              GRU-S
            </a>
            <a href="#join" className="transition-colors hover:text-[#e5a922]">
              Enlist
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/93f2ZVvBpr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e5a922]/30 bg-[#121510]/80 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:border-[#e5a922] hover:bg-[#1f241c] focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-[#121510]/80 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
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

        {/* Left-Aligned Constructivist Hero Block */}
        <div className="relative z-20 mx-auto w-full max-w-[1280px] px-6 pt-32 pb-16 sm:px-12">
          <div className="max-w-3xl border-l-4 border-[#c81e1e] pl-6 sm:pl-8">
            <div
              className="mb-3 text-xs font-semibold tracking-[0.22em] text-[#e5a922] uppercase"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              ГЛАВНОЕ РАЗВЕДЫВАТЕЛЬНОЕ УПРАВЛЕНИЕ · ОТДЕЛ «П»
            </div>

            <h1
              className="text-[clamp(52px,8.5vw,118px)] leading-[0.9] font-bold tracking-[0.02em] text-[#f5efe0] uppercase"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              GRU Division “P”
            </h1>

            <p
              className="mt-4 max-w-2xl text-sm leading-relaxed text-[#ebe5d5]/85 sm:text-base"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Division “Psychotronics”. Turning anomalous threats into controlled weapons for the
              Motherland.
            </p>

            {/* Stark Square Soviet Military Stencil Buttons (0px radius) */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSfaPG3VRIzl7MjVPbvp_LldKlFaGbzfKofO0iAeHxiKPlPHzg/viewform?usp=dialog"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#c81e1e] px-7 py-3.5 text-xs font-bold tracking-[0.2em] text-white uppercase transition hover:bg-[#dc2626] focus-visible:ring-2 focus-visible:ring-[#e5a922] focus-visible:outline-none"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                <span>Entry Application</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://discord.gg/93f2ZVvBpr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#e5a922]/70 bg-[#121510]/90 px-7 py-3.5 text-xs font-bold tracking-[0.2em] text-[#e5a922] uppercase transition hover:bg-[#e5a922] hover:text-[#0b0d0a] focus-visible:ring-2 focus-visible:ring-[#e5a922] focus-visible:outline-none"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                <span>Join GRU-P Discord</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 1: DECLASSIFIED INTELLIGENCE DOSSIER
      ================================================================== */}
      <section id="dossier" className="border-t-2 border-[#c81e1e]/40 bg-[#0e110d] py-24 md:py-28">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-12">
          <div className="mb-14 flex flex-col justify-between gap-4 border-b border-[#ebe5d5]/15 pb-8 md:flex-row md:items-end">
            <div>
              <div
                className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#c81e1e] uppercase"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                <FileWarning className="h-3.5 w-3.5" aria-hidden="true" />
                <span>DECLASSIFIED FILE // СОВЕРШЕННО СЕКРЕТНО</span>
              </div>
              <h2
                className="text-4xl font-bold tracking-[0.03em] text-[#f5efe0] uppercase sm:text-5xl"
                style={{ fontFamily: "'Oswald', sans-serif" }}
              >
                Operational History
              </h2>
            </div>
            <div
              className="text-xs text-[#e5a922]/85"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              COMMANDING OFFICER: DANGERCHARLES
            </div>
          </div>

          <div className="divide-y divide-[#ebe5d5]/15 border-b border-[#ebe5d5]/15">
            {HISTORICAL_FILES.map((entry) => (
              <div
                key={entry.era}
                className="grid grid-cols-1 gap-5 py-9 md:grid-cols-12 md:items-start"
              >
                <div className="md:col-span-4">
                  <div
                    className="inline-block border border-[#e5a922]/40 bg-[#171b14] px-2.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#e5a922] uppercase"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {entry.era}
                  </div>
                  <h3
                    className="mt-3 text-2xl font-bold tracking-[0.02em] text-white uppercase"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                  >
                    {entry.title}
                  </h3>
                </div>
                <p className="border-l-2 border-[#c81e1e]/60 pl-5 text-[15px] leading-relaxed text-[#ebe5d5]/82 md:col-span-8">
                  {entry.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: INTERCEPTED COMMUNIQUÉ (RUSSIAN + ENGLISH)
      ================================================================== */}
      <section
        id="communique"
        className="border-t border-[#ebe5d5]/12 bg-[#090b08] py-20 md:py-24"
      >
        <div className="mx-auto max-w-[1120px] px-6 sm:px-12">
          <div className="border-l-4 border-[#e5a922] bg-[#131711] p-7 sm:p-10">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#ebe5d5]/12 pb-4">
              <div
                className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#e5a922] uppercase"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Intercepted Communiqué · Post-Refusal Dispatch</span>
              </div>
              <span
                className="border border-[#c81e1e] px-2.5 py-0.5 text-[11px] font-bold tracking-[0.18em] text-[#ef4444] uppercase"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                VERBATIM TRANSMISSION
              </span>
            </div>

            <blockquote
              className="text-lg leading-relaxed text-[#f5efe0] sm:text-xl"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              “Там, где другие видят угрозы, требующие сдерживания, мы видим оружие, которым нужно
              управлять. Аномалия - это не проклятие, это будущее, и она снова послужит Родине.”
            </blockquote>

            <p className="mt-5 border-t border-[#ebe5d5]/10 pt-5 text-base italic leading-relaxed text-[#ebe5d5]/78">
              “Where others see threats to be contained, we see weapons to be controlled. The
              Anomaly is not a curse, it is the future, and it will serve the Motherland again.”
            </p>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 3: GRU-S “SPETSNAZ” & OPERATIONAL DOCTRINE
      ================================================================== */}
      <section id="spetsnaz" className="border-t border-[#ebe5d5]/15 bg-[#0b0d0a] py-24 md:py-28">
        <div className="mx-auto max-w-[1280px] space-y-14 px-6 sm:px-12">
          <div className="flex flex-col justify-between gap-4 border-b border-[#ebe5d5]/15 pb-8 md:flex-row md:items-end">
            <div>
              <div
                className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#e5a922] uppercase"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                <Crosshair className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Field Doctrine &amp; Special Detachments</span>
              </div>
              <h2
                className="text-4xl font-bold tracking-[0.03em] text-[#f5efe0] uppercase sm:text-5xl"
                style={{ fontFamily: "'Oswald', sans-serif" }}
              >
                GRU-S “Spetsnaz” &amp; Tactics
              </h2>
            </div>
            <p
              className="text-xs tracking-[0.14em] text-[#ebe5d5]/60 uppercase"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Cold. Remote. Vulnerable.
            </p>
          </div>

          <div className="overflow-hidden border border-[#ebe5d5]/20 bg-[#121510]">
            <img
              src="/images/grup-spetsnaz.jpg"
              alt="GRU-S Spetsnaz squad assembled in front of a military helicopter under the caption Any Mission. Any Time. Any Place."
              width={2000}
              height={1040}
              loading="lazy"
              className="h-auto w-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 gap-8 border-t border-[#ebe5d5]/15 pt-10 md:grid-cols-2">
            {DOCTRINE_PILLARS.map((p) => (
              <div key={p.index} className="border-l-2 border-[#e5a922]/75 pl-5">
                <div className="flex items-baseline gap-3">
                  <span
                    className="text-xs font-bold text-[#c81e1e] tabular-nums"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {p.index}
                  </span>
                  <h3
                    className="text-xl font-bold tracking-[0.03em] text-white uppercase"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                  >
                    {p.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#ebe5d5]/78">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: RECRUITMENT FOOTER
      ================================================================== */}
      <footer id="join" className="border-t-2 border-[#c81e1e]/50 bg-[#0e110d] py-20">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 px-6 sm:px-12 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <img
              src="/images/grup-logo.png"
              alt="GRU Division P Emblem"
              width={56}
              height={56}
              className="h-14 w-14 object-contain"
            />
            <div>
              <h2
                className="text-3xl font-bold tracking-[0.03em] text-[#f5efe0] uppercase"
                style={{ fontFamily: "'Oswald', sans-serif" }}
              >
                Enlist in GRU Division “P”
              </h2>
              <p className="mt-1 text-sm text-[#ebe5d5]/70">
                Submit an entry application or report to the GRU-P communications server.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSfaPG3VRIzl7MjVPbvp_LldKlFaGbzfKofO0iAeHxiKPlPHzg/viewform?usp=dialog"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#c81e1e] px-6 py-3.5 text-xs font-bold tracking-[0.18em] text-white uppercase transition hover:bg-[#dc2626]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              <span>Entry Application Form</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://discord.gg/93f2ZVvBpr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#e5a922]/70 bg-[#121510] px-6 py-3.5 text-xs font-bold tracking-[0.18em] text-[#e5a922] uppercase transition hover:bg-[#e5a922] hover:text-[#0b0d0a]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              <span>GRU-P Discord</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
