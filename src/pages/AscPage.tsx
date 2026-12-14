import { useEffect } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { SubfactionsMenu } from '../components/SubfactionsMenu';

const OFFERINGS = [
  'Unique Roleplay Experiences',
  'Custom Morphs For All Divisions',
  'Extra Health',
  'Custom Loadouts',
];

const REQUIREMENTS = [
  '13+ Age Requirement',
  'Maturity',
  'Be Active',
  'Experience in Roleplay',
];

const FAD_CONTRACT_TERMS = [
  {
    label: 'Level-2 Clearance & HCZ Autopass',
    detail:
      'Issued Level-2 Clearance for testing and site-wide power inspections, alongside an Heavy Containment Zone autopass regulated by MTF λ-88 “The Bulwark.” The autopass is invalidated whenever accompanied by Class-D personnel.',
  },
  {
    label: 'Level-3 Reactor Sub-Clearance',
    detail:
      'Issued Level-3 Technical Sub-Clearance strictly for FEVC-01 Reactor Core maintenance and operational duties. During Code Yellow or higher emergencies, Reactor Control Division, Polaris-1, and Orion-X may remain at the Reactor Core to maintain and defend it.',
  },
  {
    label: 'RAISA & DRI Oversight',
    detail:
      'RAISA retains unrestricted authority to enter the Reactor Core and audit its computer and IT systems without prior authorization (Clause 7.A). All AARD test proposals require explicit Ethics Committee (CM+) and DRI (HR+) approval, with MR+ DRI supervision until three incident-free documented tests are completed on a given anomaly (Clause 10).',
  },
  {
    label: 'Hostile GoI Prohibition & Reliability',
    detail:
      'Apex Stellar Control is strictly prohibited from maintaining connections with any Hostile Group of Interest (Clause 14). If ASC’s Reliability Index falls below 2, contract terms may be revised or nullified by the Foreign Affairs Division (Clause 15).',
  },
  {
    label: 'Contract Expiration',
    detail:
      '08/22/2026 12:00 GMT · 5-month renewable term managed under the Ethics Committee Foreign Affairs Division.',
  },
];

export default function AscPage() {
  const { flipTo } = usePageFlip();

  useEffect(() => {
    document.title = 'Apex Stellar Control | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/asc-logo.png';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#07060d] text-white">
      {/* FULL-BLEED HERO */}
      <section className="relative h-screen min-h-[700px] w-full bg-[#07060d]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/asc-hero.jpg"
            alt="Apex Stellar Control Parallax-IX operatives deployed in snowy perimeter"
            width={1845}
            height={688}
            className="h-full w-full object-cover object-center [filter:brightness(0.84)_contrast(1.06)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(7,6,13,0.78) 0%, rgba(7,6,13,0.12) 32%, rgba(7,6,13,0.34) 68%, rgba(7,6,13,0.98) 100%)',
            }}
          />
        </div>

        {/* CENTERED 3-COLUMN NAVBAR */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="/images/asc-logo.png"
              alt="Apex Stellar Control Official Emblem"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Apex Stellar Control
            </span>
          </a>

          <nav
            aria-label="Apex Stellar Control Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-violet-300/20 bg-[#120e21]/75 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <SubfactionsMenu currentPath="/subfactions/asc" />
            <a href="#asc-overview" className="transition-colors hover:text-white">
              Overview
            </a>
            <a href="#asc-divisions" className="transition-colors hover:text-white">
              Divisions
            </a>
            <a href="#asc-contract" className="transition-colors hover:text-white">
              FAD Contract
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/7q5XXyXSew"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/20 bg-[#120e21]/75 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-violet-300/20 bg-[#120e21]/75 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:flex"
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

        {/* MONUMENTAL ASC DISPLAY WORDMARK */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-14 z-20 flex flex-col items-center px-6 text-center select-none"
        >
          <span className="bg-gradient-to-b from-white via-violet-100/90 to-violet-400/20 bg-clip-text text-[clamp(108px,21vw,260px)] leading-[0.84] font-black tracking-[-0.04em] text-transparent drop-shadow-[0_12px_40px_rgba(0,0,0,0.9)]">
            ASC
          </span>
          <p className="mt-4 text-xs font-semibold tracking-[0.34em] text-violet-200/85 uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-sm">
            Apex Stellar Control
          </p>
        </div>
      </section>

      {/* OVERVIEW & FEVC-01 REACTOR ORIGIN */}
      <section id="asc-overview" className="mx-auto max-w-[1400px] px-6 py-24 sm:px-12">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Apex Stellar Control
            </h1>

            <p className="text-base leading-relaxed text-white/80">
              After an unknown anomaly threatened Earth’s stability, remnants of NASA and SpaceX
              partnered with the SCP Foundation through established connections to form Apex Stellar
              Control. Stationed at Site-416, ASC studies, neutralizes, and contains
              extraterrestrial anomalies beyond the scope of conventional forces.
            </p>

            <p className="text-sm leading-relaxed text-white/70">
              Containing and testing extraterrestrial anomalies demanded unprecedented energy,
              leading ASC researchers and engineers to build the FEVC-01 Reactor Core: the first
              laser-ignited reactor core in human and Foundation history. Today, ASC manages
              FEVC-01 operations, site-wide power inspections, astro-anomalous research, and
              specialized protective security across Site-416.
            </p>

            <div className="border-t border-white/10 pt-6">
              <h2 className="text-sm font-bold tracking-wider text-violet-300 uppercase">
                What ASC Offers
              </h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {OFFERINGS.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-white/80">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <figure className="overflow-hidden border border-violet-300/15 bg-[#0e0b1a]">
            <img
              src="/images/asc-banner.jpg"
              alt="Apex Stellar Control Command & Leadership Illustration"
              width={1024}
              height={576}
              className="h-auto w-full object-cover"
            />
          </figure>
        </div>
      </section>

      {/* DIVISIONS */}
      <section
        id="asc-divisions"
        className="mx-auto max-w-[1400px] space-y-20 border-t border-violet-300/15 px-6 py-24 sm:px-12"
      >
        <div className="border-b border-violet-300/15 pb-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Divisions
          </h2>
        </div>

        {/* 1. THE STELLAR TRIBUNAL */}
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white sm:text-3xl">The Stellar Tribunal</h3>
            <p className="text-sm italic text-violet-200/80">
              “The Tribunal observes, The Tribunal strikes.”
            </p>
            <p className="text-sm leading-relaxed text-white/78">
              One of the highest internal authorities in Apex Stellar Control, composed of five
              council members led by the Council Director. Each member oversees a distinct field of
              expertise, keeping internal corruption in check and holding collective authority to
              override the General Director or Wardens if their powers are abused.
            </p>
            <p className="text-xs font-medium text-white/55">
              Entry Method: Internal through Stellar Affairs only
            </p>
          </div>
          <figure className="overflow-hidden border border-white/10">
            <img
              src="/images/asc-tribunal.jpg"
              alt="The Stellar Tribunal Council"
              width={970}
              height={512}
              className="h-auto w-full object-cover"
            />
          </figure>
        </div>

        {/* 2. REACTOR CONTROL DIVISION */}
        <div className="grid gap-10 border-t border-white/10 pt-16 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div className="grid gap-4 sm:grid-cols-2 lg:order-1">
            <figure className="overflow-hidden border border-white/10 sm:col-span-2">
              <img
                src="/images/asc-rcd-control.jpg"
                alt="Reactor Control Division Director and Maintenance Crew Alpha technicians"
                width={1024}
                height={490}
                className="h-auto w-full object-cover"
              />
            </figure>
            <figure className="overflow-hidden border border-white/10 sm:col-span-2">
              <img
                src="/images/asc-rcd-crew.jpg"
                alt="Reactor Control Division Engineering Crew on Catwalk"
                width={433}
                height={150}
                className="h-auto w-full object-cover"
              />
            </figure>
          </div>

          <div className="space-y-4 lg:order-2">
            <div className="flex items-center gap-3.5">
              <img
                src="/images/asc-rcd-logo.png"
                alt="Reactor Control Division Emblem"
                width={48}
                height={48}
                className="h-12 w-12 shrink-0 object-contain"
              />
              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                Reactor Control Division
              </h3>
            </div>
            <p className="text-sm italic text-rose-200/80">
              “We may be engineers, but we can fix and maintain stability of the reactor.”
            </p>
            <p className="text-sm leading-relaxed text-white/78">
              The engineering backbone of ASC, responsible for maintaining and stabilizing the
              FEVC-01 Reactor Core. RCD conducts periodic site-wide power inspections, reports
              external electrical faults to Maintenance Crew Alpha, leads official Reactor Core
              tours, and trains MCA on FEVC-01 operations.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSeCvuUaPPlOLned3Lk1Mzd__g1NwytckjIy1k6Muh9AuOxofg/viewform?usp=header"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/35 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-500/20"
              >
                RCD Application
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span className="text-xs text-white/55">Entry Method: Application</span>
            </div>
          </div>
        </div>

        {/* 3. ASTRO-ANOMALY RESEARCH DIVISION */}
        <div className="grid gap-10 border-t border-white/10 pt-16 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Astro-Anomaly Research Division
            </h3>
            <p className="text-sm italic text-violet-200/80">
              “We uncover the vast darkness you call cosmos.”
            </p>
            <p className="text-sm leading-relaxed text-white/78">
              Tasked with studying the anomalous properties of SCPs and the FEVC-01 Reactor Core to
              drive ASC research and development. AARD specializes in extraterrestrial and
              outer-space anomalies, collaborating with Foundation research bodies to understand
              and counter cosmic threats.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSec0diIrPmVCbVWMEsRA3HjBSMNQUsFoeIaWW55g_30iuT9TA/viewform?usp=publish-editor"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/35 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-200 transition-colors hover:bg-violet-500/20"
              >
                AARD Application
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span className="text-xs text-white/55">Entry Method: Applications</span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <figure className="overflow-hidden border border-white/10">
              <img
                src="/images/asc-aard-observatory.jpg"
                alt="AARD Researchers at the Observatory Telescope"
                width={512}
                height={292}
                className="h-full w-full object-cover"
              />
            </figure>
            <figure className="overflow-hidden border border-white/10">
              <img
                src="/images/asc-aard-core.jpg"
                alt="AARD Researcher Overlooking the FEVC-01 Reactor Core"
                width={512}
                height={287}
                className="h-full w-full object-cover"
              />
            </figure>
          </div>
        </div>

        {/* 4. PARALLAX-IX "ECLIPSE" */}
        <div className="grid gap-10 border-t border-white/10 pt-16 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div className="grid gap-4 sm:grid-cols-2 lg:order-1">
            <figure className="overflow-hidden border border-white/10 sm:col-span-2">
              <img
                src="/images/asc-parallax-forest.jpg"
                alt="Parallax-IX Eclipse Perimeter Formation"
                width={1024}
                height={568}
                className="h-auto w-full object-cover"
              />
            </figure>
            <figure className="overflow-hidden border border-white/10">
              <img
                src="/images/asc-parallax-telescope.jpg"
                alt="Parallax-IX Guarding the Observatory"
                width={512}
                height={212}
                className="h-full w-full object-cover"
              />
            </figure>
            <figure className="overflow-hidden border border-white/10">
              <img
                src="/images/asc-parallax-rcr.jpg"
                alt="Parallax-IX Eclipse Inside the Reactor Control Room"
                width={512}
                height={268}
                className="h-full w-full object-cover"
              />
            </figure>
          </div>

          <div className="space-y-4 lg:order-2">
            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Parallax-IX “Eclipse”
            </h3>
            <p className="text-sm leading-relaxed text-white/78">
              The primary combative force of Apex Stellar Control, tasked with guarding the Reactor
              Control Division, Astro-Anomaly Research Division, Stellar Affairs, and The Stellar
              Tribunal during on-site deployments and high-risk operations.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLScmm4TkyDQQDZBBIU93cwUgDmSNINnkhreBwFafjqBPceSnbQ/viewform?usp=sharing&ouid=115664801711009704313"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/35 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-200 transition-colors hover:bg-violet-500/20"
              >
                Parallax-IX Application
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span className="text-xs text-white/55">Entry Method: Application and/or Tryout</span>
            </div>
          </div>
        </div>

        {/* 5. STELLAR AFFAIRS, ORION-X & POLARIS-1 */}
        <div className="divide-y divide-white/10 border-t border-white/10 pt-8">
          <div className="grid gap-6 py-8 lg:grid-cols-[280px_1fr_auto] lg:items-start">
            <div>
              <h3 className="text-xl font-bold text-white">Stellar Affairs (StA)</h3>
              <p className="mt-1 text-xs font-medium text-violet-300/80">
                Diplomatic &amp; Personnel Relations
              </p>
            </div>
            <p className="text-sm leading-relaxed text-white/78">
              Handles internal and external affairs, contracts, documentation, and relations
              linking ASC divisions (RCD, AARD, Polaris-1, Orion-X) with Foundation departments and
              approved Groups of Interest.
            </p>
            <div className="lg:text-right">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSdq_PQXmP1x0sLZFYJ7yZAXg8IyCtsqA39WNHTqGaTerS8evA/viewform?usp=sharing&ouid=102077686027661196487"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/35 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-200 transition-colors hover:bg-violet-500/20"
              >
                StA Application
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid gap-6 py-8 lg:grid-cols-[280px_1fr_auto] lg:items-start">
            <div>
              <h3 className="text-xl font-bold text-white">Orion-X “Starwardens”</h3>
              <p className="mt-1 text-xs font-medium text-violet-300/80">
                VIP Close Protection · “Only those who dare, wins.”
              </p>
            </div>
            <p className="text-sm leading-relaxed text-white/78">
              Elite protective detail tasked with safeguarding high-valued individuals of Apex
              Stellar Control, including the General Director and High Echelon leadership, during
              high-risk deployments and Code Yellow+ Reactor Core defense.
            </p>
            <div className="lg:text-right">
              <span className="text-xs font-medium text-white/55">Entry Method: Tryouts</span>
            </div>
          </div>

          <div className="grid gap-6 py-8 lg:grid-cols-[280px_1fr_auto] lg:items-start">
            <div>
              <h3 className="text-xl font-bold text-white">Polaris-1 Units</h3>
              <p className="mt-1 text-xs font-medium text-violet-300/80">
                “Voidwatchers” &amp; “Shadow Vanguard”
              </p>
            </div>
            <p className="text-sm leading-relaxed text-white/78">
              Chartered under ASC’s Reactor Core and VIP security mandate: Voidwatchers act as
              frontline defense for the FEVC-01 Reactor Core, AARD, and RCD, while Shadow Vanguard
              provides dedicated protection for Stellar Affairs and The Stellar Tribunal.
            </p>
            <div className="lg:text-right">
              <span className="text-xs font-medium text-white/55">Combative Security</span>
            </div>
          </div>
        </div>
      </section>

      {/* ETHICS COMMITTEE FAD CONTRACT */}
      <section
        id="asc-contract"
        className="mx-auto max-w-[1400px] border-t border-violet-300/15 px-6 py-20 sm:px-12"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-violet-300/15 pb-8 md:flex-row md:items-end">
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
              <span className="text-sm font-bold text-violet-200">{term.label}</span>
              <p className="text-sm leading-relaxed text-white/75">{term.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ICA-STYLE HOW TO JOIN FOOTER */}
      <footer
        id="asc-join"
        className="mx-auto max-w-[1400px] border-t border-violet-300/15 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Join Apex Stellar Control
            </h2>
            <p className="mt-3 text-sm text-white/65">
              Join the official Apex Stellar Control Discord server to apply for divisions, attend
              tryouts, and participate in Site-416 FEVC-01 and astro-anomaly operations.
            </p>
            <a
              href="https://discord.gg/7q5XXyXSew"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Join ASC Discord
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {REQUIREMENTS.map((req) => (
              <div key={req} className="border-l-2 border-violet-400/60 pl-4">
                <p className="text-sm font-semibold text-white">{req}</p>
              </div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
