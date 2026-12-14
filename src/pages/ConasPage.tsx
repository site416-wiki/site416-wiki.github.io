import { useEffect } from 'react';
import { ExternalLink } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { SubfactionsMenu } from '../components/SubfactionsMenu';

const OBJECTIVES = [
  'Support the captivity, safekeeping, and research of anomalous beings and objects.',
  'Sustain and protect the operational capacity of the SCP Foundation and allied organizations.',
  'Reduce the need for direct military escalation against anomalous incidents.',
  'Prevent the weaponization of anomalies by Member States and private groups.',
  'Preserve anomalous secrecy while maintaining stable international relations.',
];

const FUNDING_STREAMS = [
  {
    title: 'Mandatory Government Contributions',
    detail:
      'Fixed Member State contributions funding defense intelligence, disaster response, and civil protection services provided by CONAS.',
  },
  {
    title: 'Proprietary Technology Investments',
    detail:
      'Member States maintain investments in exchange for proprietary weapons, deep-sea engineering, and advanced research capabilities.',
  },
  {
    title: 'Classified Industrial & Manufacturing',
    detail:
      'Production and sale of specialized machinery, containment systems, and anomalous-resistant materials to anomalous-world organizations.',
  },
  {
    title: 'Containment & Safety System Licensing',
    detail:
      'Fixed-term licensing of CONAS containment and safety infrastructure, with scheduled retrofits and license extensions.',
  },
];

const FIT_CRITERIA = [
  'Able to maintain professionalism on the field',
  'Strong role-playing skills',
  'Want to partake in an active faction',
  'Looking for a well-structured and welcoming community',
];

export default function ConasPage() {
  const { flipTo } = usePageFlip();

  useEffect(() => {
    document.title = 'CONAS | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/conas-logo.png';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#060912] text-white">
      {/* FULL-BLEED HERO */}
      <section className="relative h-screen min-h-[700px] w-full bg-[#060912]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/conas-hero.jpg"
            alt="CONAS Diplomat flanked by Praetor-1 and MERC operatives"
            width={1144}
            height={485}
            className="h-full w-full object-cover object-center [filter:brightness(0.88)_contrast(1.06)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,9,18,0.8) 0%, rgba(6,9,18,0.12) 30%, rgba(6,9,18,0.34) 68%, rgba(6,9,18,0.98) 100%)',
            }}
          />
        </div>

        {/* MONUMENTAL CONAS WORDMARK */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-12 z-20 flex flex-col items-center px-6 text-center select-none"
        >
          <span className="bg-gradient-to-b from-white via-blue-100/90 to-blue-400/20 bg-clip-text text-[clamp(86px,17vw,220px)] leading-[0.86] font-black tracking-[0.04em] text-transparent drop-shadow-[0_12px_40px_rgba(0,0,0,0.92)]">
            CONAS
          </span>
          <p className="mt-4 text-[11px] font-semibold tracking-[0.26em] text-blue-200/85 uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-xs">
            Cooperation Beyond Borders · Security Through The Unknown
          </p>
        </div>

        {/* CENTERED 3-COLUMN NAVBAR */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <span className="flex h-8.5 w-8.5 items-center justify-center rounded-full bg-white p-0.5">
              <img
                src="/images/conas-logo.png"
                alt="CONAS Official Emblem"
                width={32}
                height={32}
                className="h-full w-full object-contain"
              />
            </span>
            <span className="text-[15px] font-bold tracking-tight text-white">CONAS</span>
          </a>

          <nav
            aria-label="CONAS Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-blue-300/20 bg-[#0c1428]/80 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <SubfactionsMenu currentPath="/subfactions/conas" />
            <a href="#conas-overview" className="transition-colors hover:text-white">
              Overview
            </a>
            <a href="#conas-branches" className="transition-colors hover:text-white">
              Branches
            </a>
            <a href="#conas-join" className="transition-colors hover:text-white">
              Join
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/p3xR3YDBAQ"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-blue-300/20 bg-[#0c1428]/80 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-blue-300/20 bg-[#0c1428]/80 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:flex"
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
      </section>

      {/* OVERVIEW, MANDATE & FUNDING ARCHITECTURE */}
      <section id="conas-overview" className="mx-auto max-w-[1400px] px-6 py-24 sm:px-12">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-start">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Coalition of Nations for Anomalous Security
            </h1>

            <p className="text-base leading-relaxed text-white/80">
              The Coalition of Nations for Anomalous Security (CONAS) is a conglomerate of
              sovereign states that provides funding, personnel, and essential resources to
              organizations supporting the captivity, safekeeping, and research of anomalous beings
              and objects. Serving as the link between real-world governments and the anomalous
              world, the Office of CONAS stands as one of the SCP Foundation’s primary benefactors.
            </p>

            <div className="border-t border-white/10 pt-6">
              <h2 className="text-sm font-bold tracking-wider text-blue-300 uppercase">
                Coalition Objectives
              </h2>
              <ul className="mt-4 space-y-2.5">
                {OBJECTIVES.map((obj) => (
                  <li key={obj} className="flex items-start gap-2.5 text-sm text-white/80">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 lg:border-t-0 lg:border-l lg:border-white/10 lg:pt-0 lg:pl-12">
            <h2 className="text-sm font-bold tracking-wider text-blue-300 uppercase">
              Member State Funding Architecture
            </h2>
            <div className="mt-4 divide-y divide-white/10">
              {FUNDING_STREAMS.map((stream) => (
                <div key={stream.title} className="py-4">
                  <h3 className="text-sm font-bold text-white">{stream.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/70">{stream.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MAIN BRANCHES & SUBDIVISIONS */}
      <section
        id="conas-branches"
        className="mx-auto max-w-[1400px] space-y-16 border-t border-blue-300/15 px-6 py-24 sm:px-12"
      >
        <div className="border-b border-blue-300/15 pb-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Main Branches
          </h2>
        </div>

        {/* 1. OFFICE OF DIPLOMATIC AFFAIRS (TEXT LEFT, VISUALS RIGHT) */}
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div className="space-y-4">
            <div>
              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                Office of Diplomatic Affairs
              </h3>
              <p className="mt-1 text-xs font-medium text-blue-300/85">Civil Branch · ODA</p>
            </div>
            <p className="text-sm leading-relaxed text-white/78">
              CONAS’s primary external civil department on Site-416, operating as a conciliatory
              body maintaining diplomatic relations with Foundations of interest. On-site duties
              include joint meetings, financial discussions, interviews regarding future
              development and expansion, and inspections of Containment Chambers, general sectors,
              and combat areas.
            </p>
            <p className="text-xs font-medium text-white/55">
              Recruitment via: Written Application
            </p>
          </div>

          <div className="space-y-4">
            <figure className="overflow-hidden border border-blue-300/20">
              <img
                src="/images/conas-podium.jpg"
                alt="CONAS Office of Diplomatic Affairs Briefing Under Praetor-1 Guard"
                width={885}
                height={398}
                className="h-auto w-full object-cover"
              />
            </figure>
            <figure className="overflow-hidden border border-blue-300/15">
              <img
                src="/images/conas-oda.jpg"
                alt="Office of Diplomatic Affairs Division Banner"
                width={512}
                height={113}
                className="h-auto w-full object-cover"
              />
            </figure>
          </div>
        </div>

        {/* 2. PRAETOR-1 "SILENT WATCH" (STAGGERED: VISUALS LEFT, TEXT RIGHT) */}
        <div className="grid gap-10 border-t border-white/10 pt-16 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div className="space-y-4 lg:order-1">
            <figure className="overflow-hidden border border-blue-300/20">
              <img
                src="/images/conas-escort.jpg"
                alt="Praetor-1 Silent Watch Escorting an ODA Diplomat in Sector 1"
                width={572}
                height={331}
                className="h-auto w-full object-cover"
              />
            </figure>
            <figure className="overflow-hidden border border-blue-300/15">
              <img
                src="/images/conas-praetor1.jpg"
                alt="Praetor-1 Silent Watch Division Banner"
                width={1536}
                height={336}
                className="h-auto w-full object-cover"
              />
            </figure>
          </div>

          <div className="space-y-4 lg:order-2">
            <div>
              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                Praetor-1 “Silent Watch”
              </h3>
              <p className="mt-1 text-xs font-medium text-blue-300/85">Defensive Branch · P-1</p>
            </div>
            <p className="text-sm leading-relaxed text-white/78">
              The main armed corps and largest civil defense division of CONAS. Praetor-1 operates
              as an elite protective bodyguard task force safeguarding on-site CONAS civilian
              personnel, primarily the Office of Diplomatic Affairs, against Class-D riots, anomaly
              breaches, and GoI interference.
            </p>
            <p className="text-xs font-medium text-white/55">
              Recruitment via: Tryout or Application
            </p>
          </div>
        </div>

        {/* 3. LOGISTICS & ENGINEERING */}
        <div className="border-t border-white/10 pt-14">
          <div className="grid gap-6 lg:grid-cols-[300px_1fr_auto] lg:items-start">
            <div>
              <h3 className="text-2xl font-bold text-white">Logistics &amp; Engineering</h3>
              <p className="mt-1 text-xs font-medium text-blue-300/85">
                Civil Branch · L&amp;E &amp; BMT
              </p>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-white/78">
              <p>
                Led by the Overseer of L&amp;E Operations, Logistics &amp; Engineering maintains and
                repairs damaged equipment, facilities, and systems across the Site using screened
                CONAS materials to prevent defects or sabotage.
              </p>
              <p className="text-white/70">
                Includes the specialized <strong className="text-white">Bio-Technical Maintenance Team (BMT)</strong>,
                trained for cleaning and repairing biologically contaminated and hazardous zones
                under the protection of A.E.G.I.S. L.E.D.B.I.O. units.
              </p>
            </div>
            <span className="text-xs font-medium text-white/60 lg:text-right">
              Recruitment: Written Application
            </span>
          </div>
        </div>

        {/* INTERNAL DIVISIONS (CIVIL & DEFENSIVE) */}
        <div className="border-t border-blue-300/15 pt-14">
          <div className="flex flex-col justify-between gap-2 pb-8 sm:flex-row sm:items-end">
            <h3 className="text-2xl font-bold tracking-tight text-white">Internal Divisions</h3>
            <p className="text-xs text-white/55">
              Accessed internally within the CONAS communications server.
            </p>
          </div>

          <div className="grid gap-12 md:grid-cols-2">
            {/* Civil Branch Internal */}
            <div className="space-y-6">
              <h4 className="text-xs font-bold tracking-wider text-blue-300 uppercase">
                Civil Branch
              </h4>
              <div className="space-y-6 border-l-2 border-blue-400/40 pl-5">
                <div>
                  <h5 className="text-base font-bold text-white">
                    Division and Allocation (D&amp;A)
                  </h5>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/72">
                    Oversees the distribution of CONAS funds across each Site, reviews funding
                    requests directly, and holds final authority over investment and expansion.
                  </p>
                </div>
                <div>
                  <h5 className="text-base font-bold text-white">
                    External Financial Investigations Division (EFID)
                  </h5>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/72">
                    Investigates financial fraud and theft, conducts independent external audits
                    with partner organizations, and holds executive power to cut off CONAS funding
                    and extradite personnel found exploiting coalition funds.
                  </p>
                </div>
              </div>
            </div>

            {/* Defensive Branch Internal */}
            <div className="space-y-6">
              <h4 className="text-xs font-bold tracking-wider text-blue-300 uppercase">
                Defensive Branch
              </h4>
              <div className="space-y-6 border-l-2 border-blue-400/40 pl-5">
                <div>
                  <h5 className="text-base font-bold text-white">
                    Medical Emergency Response Corps (MERC)
                  </h5>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/72">
                    Specialist combat personnel fully qualified in combat medicine and advanced
                    trauma care, responsible for the medical wellbeing of all CONAS personnel.
                  </p>
                </div>
                <div>
                  <h5 className="text-base font-bold text-white">
                    Authority Elite Guarding &amp; Intervention Service (A.E.G.I.S.)
                  </h5>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/72">
                    <span className="font-mono text-xs text-blue-300/80">[CLASSIFIED]</span> ·
                    Includes <strong className="text-white">L.E.D.B.I.O.</strong> specialist
                    guarding units deployed alongside L&amp;E BMT during biologically contaminated
                    operations.
                  </p>
                </div>
                <div>
                  <h5 className="text-base font-bold text-white">
                    Vanguard Intelligence and Global Infiltration Liaison (V.I.G.I.L.)
                  </h5>
                  <p className="mt-1.5 font-mono text-xs text-blue-300/80">[CLASSIFIED]</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ICA-STYLE HOW TO JOIN FOOTER */}
      <footer
        id="conas-join"
        className="mx-auto max-w-[1400px] border-t border-blue-300/15 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">Join the Coalition</h2>
            <p className="mt-3 text-sm text-white/65">
              Join the official CONAS Discord server for division applications, Praetor-1 tryouts,
              and public announcements.
            </p>
            <a
              href="https://discord.gg/p3xR3YDBAQ"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Join CONAS Discord
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {FIT_CRITERIA.map((item) => (
              <div key={item} className="border-l-2 border-blue-400/60 pl-4">
                <p className="text-sm font-medium text-white/85">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
