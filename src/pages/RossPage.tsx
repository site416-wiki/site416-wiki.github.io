import { useEffect } from 'react';
import { ArrowRight, ExternalLink, Scale } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { SubfactionsMenu } from '../components/SubfactionsMenu';

const SERVICES = [
  {
    num: 'I.',
    title: 'Representation During Questioning',
    desc: 'Immediate legal defense and procedural safeguarding whenever Foundation personnel, GoI members, or Class-D clients undergo formal questioning or interrogation.',
  },
  {
    num: 'II.',
    title: 'Legal Advisory & Contract Counsel',
    desc: 'Authoritative guidance on Foundation Law, compliance obligations, and bespoke retainer contracts tailored to your standing on Site-416.',
  },
  {
    num: 'III.',
    title: 'Courtroom & Tribunal Litigation',
    desc: 'Full courtroom advocacy before Site-416 judicial panels, backed by witness testimony, evidentiary investigation, and rigorous defense preparation.',
  },
];

const FIRM_OFFERINGS = [
  'Custom Legal & Tactical Morphs',
  'Participation in Civilian Events',
  'Dedicated Roleplay Development',
  'Cross-Faction Diplomatic & Legal Interaction',
];

const FAD_CONTRACT_CLAUSES = [
  {
    clause: 'Keycard & Chambers Sub-Clearance',
    detail:
      'Issued Level-2 Clearance for Sector 1 and Sector 2 operations, alongside dedicated ITD Courtroom Chambers Sub-Clearance reserved exclusively for confidential client consultations. Unauthorized use outside those chambers revokes the sub-clearance.',
  },
  {
    clause: 'Fee Reduction & Pro Bono Mandate',
    detail:
      'Foundation personnel retaining Ross & Co. receive a mandatory minimum 5% discount off standard rates (Clause 7.A). Class-D personnel are entitled to Ross & Co. legal contracts and representation completely free of charge (Clause 7.B).',
  },
  {
    clause: 'Site Security & Judicial Standing',
    detail:
      'The Security and Compliance Bureau assists Site Security with escaped Class-D personnel, major breaches requiring additional firepower, and hostile raids (Clause 7). Ross & Co. serves as first-call external legal counsel while internal jurisdiction remains with Foundation departments.',
  },
  {
    clause: 'Neutrality & Reliability Standing',
    detail:
      'Ross & Co. maintains strict neutrality with zero connections to any Hostile Group of Interest (Clause 13). Dropping below a Reliability Index of 2 subjects the contract to Ethics Committee Foreign Affairs Division review or nullification (Clause 11).',
  },
  {
    clause: 'Execution & Term',
    detail:
      'Signed by H. Ross (The Conciliator), Jack D. Richter (Legal Director), Alcazar Frankenstein, Dr. Faris Al Hoot, and Sigrun F. Engen · Active through 09/21/2026 / 03/04/2027 GMT+1 under FAD oversight.',
  },
];

export default function RossPage() {
  const { flipTo } = usePageFlip();

  useEffect(() => {
    document.title = 'Ross & Co. | Attorneys at Law | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/ross-logo.png';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div
      id="ross-page"
      style={{ fontFamily: 'Georgia, "Century Schoolbook", Baskerville, serif' }}
      className="min-h-screen bg-[#f7f4ee] text-[#17191f]"
    >
      {/* DEEP MAHOGANY-SLATE COURTROOM HERO */}
      <section className="relative h-screen min-h-[700px] w-full bg-[#121620] text-white">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/ross-bench.jpg"
            alt="Ross & Co. Mahogany Courtroom Bench"
            width={320}
            height={315}
            className="h-full w-full object-cover object-center [filter:brightness(0.48)_contrast(1.06)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(18,22,32,0.88) 0%, rgba(18,22,32,0.42) 45%, rgba(18,22,32,0.96) 100%)',
            }}
          />
        </div>

        {/* CENTERED 3-COLUMN NAVBAR */}
        <header
          style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
          className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]"
        >
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-[#c8a45d] focus-visible:outline-none"
          >
            <img
              src="/images/ross-logo.png"
              alt="Ross & Co. Courthouse Emblem"
              width={36}
              height={32}
              className="h-8 w-9 object-contain"
            />
            <span className="text-lg font-bold tracking-wide text-[#f5efe2]">
              ROSS &amp; CO.
            </span>
          </a>

          <nav
            aria-label="Ross & Co. Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-[#c8a45d]/30 bg-[#121620]/85 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <SubfactionsMenu currentPath="/subfactions/ross" />
            <a href="#ross-practice" className="transition-colors hover:text-[#e2c27f]">
              Practice Areas
            </a>
            <a href="#ross-divisions" className="transition-colors hover:text-[#e2c27f]">
              Divisions
            </a>
            <a href="#ross-contract" className="transition-colors hover:text-[#e2c27f]">
              FAD Contract
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/8SMBJ4xSyb"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#c8a45d]/35 bg-[#121620]/85 px-4 py-2 text-[13px] font-medium text-[#f5efe2] backdrop-blur-md transition-colors hover:bg-[#c8a45d]/20 focus-visible:ring-2 focus-visible:ring-[#c8a45d] focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-[#c8a45d]/30 bg-[#121620]/85 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-[#c8a45d]/20 focus-visible:ring-2 focus-visible:ring-[#c8a45d] focus-visible:outline-none sm:flex"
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

        {/* ARCHITECTURAL LAW FIRM HERO COPY */}
        <div className="relative z-20 mx-auto flex h-[calc(100%-96px)] max-w-[1400px] flex-col items-center justify-center px-6 text-center sm:px-12">
          <Scale className="mb-5 h-7 w-7 text-[#c8a45d]" aria-hidden="true" />
          <h1 className="text-5xl font-bold tracking-[0.06em] text-[#f7f4ee] uppercase sm:text-7xl md:text-8xl">
            Ross &amp; Co.
          </h1>
          <div className="my-5 h-px w-24 bg-[#c8a45d]/70" />
          <p className="max-w-2xl text-xl italic text-[#e5cfa0] sm:text-2xl">
            “Advocates of Your Interests. We defend your interests, we protect your rights.”
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://discord.gg/8SMBJ4xSyb"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#c8a45d] bg-[#c8a45d] px-7 py-3 text-xs font-bold tracking-[0.18em] text-[#121620] uppercase transition-colors hover:bg-[#dfc07b] focus-visible:ring-2 focus-visible:ring-[#c8a45d] focus-visible:outline-none"
            >
              Retain Counsel
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#ross-join"
              className="inline-flex items-center gap-2 border border-[#f7f4ee]/35 px-7 py-3 text-xs font-bold tracking-[0.18em] text-[#f7f4ee] uppercase transition-colors hover:border-[#c8a45d] hover:text-[#e5cfa0] focus-visible:ring-2 focus-visible:ring-[#c8a45d] focus-visible:outline-none"
            >
              Join Us
            </a>
          </div>
        </div>
      </section>

      {/* PRACTICE AREAS & FIRM MANDATE (WHITE-SHOE IVORY PARCHMENT) */}
      <section id="ross-practice" className="mx-auto max-w-[1320px] px-6 py-24 sm:px-12">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold tracking-tight text-[#121620] sm:text-5xl">
              Counsel Behind the Veil
            </h2>
            <p className="text-lg leading-relaxed text-[#2d313d]">
              Ross &amp; Co. is an independent law firm operating behind the Veil and specializing
              in Foundation Law. Dedicated to ensuring every individual receives a fair legal
              process, our attorneys represent Foundation personnel, external Groups of Interest,
              and Class-D personnel across Site-416.
            </p>
            <p className="text-[17px] leading-relaxed text-[#3d4352]">
              Under our standing Ethics Committee Foreign Affairs Division agreement, Foundation
              personnel receive a minimum 5% reduction on retainer contracts, while Class-D
              personnel receive legal representation entirely free of charge.
            </p>

            <div className="divide-y divide-[#121620]/15 border-t border-[#121620]/15 pt-2">
              {SERVICES.map((svc) => (
                <div key={svc.num} className="grid gap-2 py-5 sm:grid-cols-[48px_1fr]">
                  <span className="text-2xl font-bold text-[#9a763a]">{svc.num}</span>
                  <div>
                    <h3 className="text-base font-bold tracking-wide text-[#121620] uppercase">
                      {svc.title}
                    </h3>
                    <p className="mt-1.5 text-[17px] leading-relaxed text-[#3d4352]">{svc.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <figure className="overflow-hidden border border-[#121620]/15 bg-[#121620] p-1.5 shadow-sm">
              <img
                src="/images/ross-bettercall.jpg"
                alt="Better Call Ross & Co."
                width={640}
                height={384}
                className="h-auto w-full object-cover"
              />
            </figure>
            <figure className="overflow-hidden border border-[#121620]/15 bg-[#121620] p-1.5 shadow-sm">
              <img
                src="/images/ross-podium.jpg"
                alt="Ross & Co. Executive Podium Briefing"
                width={640}
                height={565}
                className="h-64 w-full object-cover object-center"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* DIVISIONS & ADMISSION REQUIREMENTS */}
      <section
        id="ross-divisions"
        className="mx-auto max-w-[1320px] space-y-20 border-t border-[#121620]/15 px-6 py-24 sm:px-12"
      >
        <div className="border-b border-[#121620]/15 pb-8">
          <h2 className="text-4xl font-bold tracking-tight text-[#121620] sm:text-5xl">
            Firm Divisions &amp; Admissions
          </h2>
        </div>

        {/* 1. LEGAL DEFENSE DEPARTMENT */}
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div className="space-y-4">
            <h3 className="text-3xl font-bold text-[#121620]">
              Legal Defense Department
            </h3>
            <p className="text-[17px] leading-relaxed text-[#2d313d]">
              The core legal body of Ross &amp; Co., composed of licensed attorneys who draft
              client contracts, advise personnel during questioning, and represent clients before
              Site-416 tribunals.
            </p>
            <div className="border-t border-[#121620]/15 pt-4">
              <p className="text-sm font-bold tracking-wider text-[#9a763a] uppercase">
                Admission Requirements
              </p>
              <ul className="mt-2.5 space-y-1.5 text-[16px] text-[#3d4352]">
                <li>13+ years old · Excellent grammar</li>
                <li>Commitment, professionalism, and document-drafting ability</li>
                <li>Submit written application in the Ross &amp; Co. Discord server</li>
              </ul>
            </div>
          </div>
          <figure className="overflow-hidden border border-[#121620]/15 bg-[#121620] p-1.5">
            <img
              src="/images/ross-courtroom.jpg"
              alt="Ross & Co. Courtroom Assembly across Legal Defense Department, Security and Compliance Bureau, and The Black Veil"
              width={640}
              height={398}
              className="h-auto w-full object-cover"
            />
          </figure>
        </div>

        {/* 2. SECURITY AND COMPLIANCE BUREAU (STAGGERED) */}
        <div className="grid gap-10 border-t border-[#121620]/15 pt-16 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <figure className="overflow-hidden border border-[#121620]/15 bg-[#121620] p-1.5 lg:order-1">
            <img
              src="/images/ross-scb.jpg"
              alt="Security and Compliance Bureau: When lawyers call for help, we deploy without a Second Thought"
              width={640}
              height={449}
              className="h-auto w-full object-cover"
            />
          </figure>
          <div className="space-y-4 lg:order-2">
            <h3 className="text-3xl font-bold text-[#121620]">
              Security and Compliance Bureau
            </h3>
            <p className="text-[17px] leading-relaxed text-[#2d313d]">
              Ross &amp; Co.’s private security division, protecting Legal Defense Department
              attorneys, guaranteeing the confidentiality of private client consultations, and
              supporting Site Security during escaped Class-D incidents, breaches, and raids.
            </p>
            <div className="border-t border-[#121620]/15 pt-4">
              <p className="text-sm font-bold tracking-wider text-[#9a763a] uppercase">
                Admission Requirements
              </p>
              <ul className="mt-2.5 space-y-1.5 text-[16px] text-[#3d4352]">
                <li>Prior experience in protection and close security</li>
                <li>Commitment and professionalism</li>
                <li>Pass the tryout or submit an application on the server</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 3. THE BLACK VEIL */}
        <div className="grid gap-10 border-t border-[#121620]/15 pt-16 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div className="space-y-4">
            <h3 className="text-3xl font-bold text-[#121620]">
              The Black Veil
            </h3>
            <p className="text-[17px] leading-relaxed text-[#2d313d]">
              An external affiliated intelligence and elite protective organization supporting Ross
              &amp; Co. counsel. The Black Veil conducts record-finding, witness protection and
              interviews, small-scale investigations, and rapid-response escorting for senior
              Legal Defense Department attorneys and leadership.
            </p>
            <div className="border-t border-[#121620]/15 pt-4">
              <p className="text-sm font-bold tracking-wider text-[#9a763a] uppercase">
                Admission Requirements
              </p>
              <ul className="mt-2.5 space-y-1.5 text-[16px] text-[#3d4352]">
                <li>Experience in espionage and intelligence gathering</li>
                <li>Commitment and discretion</li>
                <li>Pass a tryout or submit an application on the server</li>
              </ul>
            </div>
          </div>
          <div className="space-y-4">
            <figure className="overflow-hidden border border-[#121620]/15 bg-[#121620] p-1.5">
              <img
                src="/images/ross-tbv-lineup.jpg"
                alt="The Black Veil Full Tactical Deployment"
                width={1901}
                height={736}
                className="h-auto w-full object-cover"
              />
            </figure>
            <figure className="overflow-hidden border border-[#121620]/15 bg-[#121620] p-1.5">
              <img
                src="/images/ross-tbv-escort.jpg"
                alt="The Black Veil Close Escort Detail"
                width={640}
                height={336}
                className="h-auto w-full object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* FORMAL FOUNDATION FAD CONTRACT SCHEDULE */}
      <section
        id="ross-contract"
        className="border-t border-[#121620]/15 bg-[#efebe2] py-24"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-12">
          <div className="flex flex-col justify-between gap-4 border-b-2 border-[#121620] pb-6 md:flex-row md:items-end">
            <h2 className="text-4xl font-bold tracking-tight text-[#121620] sm:text-5xl">
              Foundation FAD Contract
            </h2>
            <button
              type="button"
              onClick={() => flipTo('/ec/fad')}
              className="inline-flex w-fit items-center gap-1.5 text-xs font-bold tracking-wider text-[#121620] uppercase transition-colors hover:text-[#9a763a]"
            >
              View Foreign Affairs Division
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="divide-y divide-[#121620]/15">
            {FAD_CONTRACT_CLAUSES.map((item) => (
              <div
                key={item.clause}
                className="grid gap-3 py-6 lg:grid-cols-[300px_1fr] lg:items-baseline"
              >
                <span className="text-sm font-bold tracking-wider text-[#9a763a] uppercase">
                  {item.clause}
                </span>
                <p className="text-[17px] leading-relaxed text-[#2d313d]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXECUTIVE COUNSEL FOOTER (DEEP MAHOGANY-SLATE) */}
      <footer id="ross-join" className="bg-[#121620] py-16 text-white">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-6 sm:px-12 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-[#f7f4ee] sm:text-4xl">
              Join or Retain Ross &amp; Co.
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed text-white/75">
              Join the official Ross &amp; Co. Discord server to retain legal defense, apply for
              the Legal Defense Department, or try out for the Security and Compliance Bureau and
              The Black Veil.
            </p>
            <a
              href="https://discord.gg/8SMBJ4xSyb"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 border border-[#c8a45d] bg-[#c8a45d] px-6 py-2.5 text-xs font-bold tracking-[0.16em] text-[#121620] uppercase transition-colors hover:bg-[#dfc07b] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Join Ross &amp; Co. Discord
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {FIRM_OFFERINGS.map((offer) => (
              <div key={offer} className="border-l-2 border-[#c8a45d]/70 pl-4">
                <p className="text-sm font-medium text-[#f7f4ee]">{offer}</p>
              </div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
