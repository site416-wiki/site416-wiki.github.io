import { useEffect } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { SubfactionsMenu } from '../components/SubfactionsMenu';

const ANGUS_DIVISIONS = [
  {
    name: 'Butchers',
    epithet: 'The Cleavers · Combative',
    motto: '“Clean cuts. Clear outcomes.”',
    clearance: 'Level 2 (Conditional)',
    formUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSewE6T3fM07ee8uArsNaBbWQ0IrEVjGc5N5XNWqWiesRbRpvg/viewform?usp=header',
    description:
      'Enforce ANGUS’s code of conduct and keep deployments running to plan. Acting as defensive units, Butchers escort and defend civil personnel on-site and support general site security when no civilians are deployed.',
  },
  {
    name: 'Ranchers',
    epithet: 'The Hooks · Diplomacy & Trade',
    motto: '“Markets are not accidental.”',
    clearance: 'Level 2 (Conditional)',
    formUrl:
      'https://docs.google.com/forms/d/1S0EyK47xDE4KfGCelErpb9r51B3dr3poB4frVjZWw7o/edit?chromeless=1',
    description:
      'Heavily roleplay-focused diplomats entrusted with handling and selling anomalous products in pristine condition. Escorted on deployments, Ranchers negotiate business dealings, contracts, and product sales with clients and allied factions.',
  },
  {
    name: 'Fleshers',
    epithet: 'The Scalpels · Research & Development',
    motto: '“Where Meat Meets Method.”',
    clearance: 'Level 2 (LR) · Level 3 (MR+)',
    formUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLScyLkx2mYeWQ9F1IyHa3o0Za4Zi4v7bHx02cniiwOIcCzYDDw/viewform?usp=header',
    description:
      'Skilled researchers formulating chemicals and clinical methods to render SCP-derived foods safe and edible. Specialized in meat-based and edible anomalous items while exploring new anomalies to expand ANGUS Corp.’s catalog.',
  },
  {
    name: 'Reavers',
    epithet: 'The Eyes · Intelligence & Inspection',
    motto: null,
    clearance: 'Level 2 (Conditional)',
    formUrl: null,
    description:
      'Semi-combatant intelligence and internal compliance subdivision. Reavers run correctional inspections on ANGUS personnel for quality control while logging site-wide intelligence on riots, raids, and containment breaches.',
  },
  {
    name: 'Enforcers',
    epithet: 'The Tanks · Elite Heavy Protection',
    motto: null,
    clearance: 'Level 2 (Conditional)',
    formUrl: null,
    description:
      'Elite heavy-artillery protection force responsible for enforcing the will of ANGUS Corporation, safeguarding high-ranking VIPs during high-risk tests, and assisting Site-416 defense during raids and riots.',
  },
];

const FAD_CONTRACT_TERMS = [
  {
    label: 'Clearance Grant',
    detail:
      'Level 2 clearance across ANGUS Corporation; Level 3 clearance granted to the Group Leader, High Command, and Middle-Rank+ Fleshers for anomalous testing.',
  },
  {
    label: 'Testing & Escort Oversight',
    detail:
      'All on-site tests require prior approval from DRI and the Ethics Committee, with Foundation escorts matching ANGUS combative escorts and mandatory inspection access when requested.',
  },
  {
    label: 'Foundation Royalty & Data Sharing',
    detail:
      'Negotiable 20% royalty on goods procured using Foundation assets, with all new anomalous research findings forwarded directly to the Foundation.',
  },
  {
    label: 'Contract Expiration',
    detail: '04/05/2027 14:50 GMT · Managed under the Ethics Committee Foreign Affairs Division.',
  },
];

export default function AngusPage() {
  const { flipTo } = usePageFlip();

  useEffect(() => {
    document.title = 'ANGUS Corporation | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/angus-logo.png';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#090606] text-white">
      {/* FULL-BLEED OXBLOOD & CHARCOAL HERO */}
      <section className="relative h-screen min-h-[700px] w-full bg-[#090606]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/angus-banquet.jpg"
            alt="ANGUS Corporation Anomalous Sustenance Hook Artwork"
            width={512}
            height={385}
            className="h-full w-full object-cover object-center [filter:brightness(0.75)_contrast(1.1)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(9,6,6,0.82) 0%, rgba(9,6,6,0.16) 30%, rgba(9,6,6,0.24) 72%, rgba(9,6,6,0.98) 100%)',
            }}
          />
        </div>

        {/* Monumental Display Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[15%] z-10 flex flex-col items-center px-4 text-center select-none"
        >
          <span className="bg-gradient-to-b from-[#f5efe6]/95 via-red-300/60 to-red-900/10 bg-clip-text text-[clamp(84px,19vw,270px)] leading-[0.86] font-black tracking-[0.05em] text-transparent uppercase">
            ANGUS
          </span>
        </div>

        {/* CENTERED 3-COLUMN NAVBAR */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="/images/angus-logo.png"
              alt="ANGUS Corporation Official Seal"
              width={34}
              height={34}
              className="h-8.5 w-8.5 rounded-full object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              ANGUS Corporation
            </span>
          </a>

          <nav
            aria-label="ANGUS Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-red-300/20 bg-[#1a0d0d]/75 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <SubfactionsMenu currentPath="/subfactions/angus" />
            <a href="#angus-overview" className="transition-colors hover:text-white">
              Overview
            </a>
            <a href="#angus-divisions" className="transition-colors hover:text-white">
              Divisions
            </a>
            <a href="#angus-contract" className="transition-colors hover:text-white">
              FAD Contract
            </a>
            <a href="#angus-join" className="transition-colors hover:text-white">
              Join
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/zN7VwqVJgv"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-red-300/20 bg-[#1a0d0d]/75 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-red-300/20 bg-[#1a0d0d]/75 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:flex"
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
            className="text-lg italic tracking-wide text-[#f5efe6]/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-2xl"
          >
            “Premium Anomalous Proteins, Delivered.”
          </p>
        </div>
      </section>

      {/* CORPORATE OVERVIEW & FIELD CAPTURES */}
      <section id="angus-overview" className="mx-auto max-w-[1400px] px-6 py-20 sm:px-12">
        <div className="grid gap-12 border-b border-red-300/15 pb-14 lg:grid-cols-[1fr_1.45fr] lg:items-start">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              ANGUS Corporation
            </h1>
            <p className="mt-3 text-xs font-medium text-red-300/80">
              Aberrant Nutritional Goods &amp; Unusual Sustenance Corporation
            </p>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-white/78">
            <p>
              <strong className="text-white">ANGUS Corp.</strong> (officially registered as{' '}
              <em>Aberrant Nutritional Goods &amp; Unusual Sustenance Corporation</em>) is a
              neutral Group of Interest working cooperatively with the Foundation to render
              SCP-derived sustenance forms safe and edible.
            </p>
            <p>
              Operating under the guise of a high-end exotic meat supplier, ANGUS Corporation
              trades anomalous sustenance behind the veil (typically raw product, alongside
              special-occasion banquet dinners) to partnered and rival Groups of Interest, elite
              bidders, and occasionally the Foundation itself.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <article>
            <div className="overflow-hidden rounded-2xl border border-red-300/15 bg-[#120b0b]">
              <img
                src="/images/angus-hero.jpg"
                alt="ANGUS Corporation On-Site Deployment Team"
                width={1024}
                height={627}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <h2 className="mt-3 text-base font-bold text-white">On-Site Escort &amp; Trade</h2>
            <p className="mt-1 text-xs text-white/60">
              ANGUS Corporation personnel deployed inside Site-416.
            </p>
          </article>

          <article>
            <div className="overflow-hidden rounded-2xl border border-red-300/15 bg-[#120b0b]">
              <img
                src="/images/angus-sota.jpg"
                alt="ANGUS Corporation and The Sons of The Allfather Joint Stand"
                width={1477}
                height={483}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <h2 className="mt-3 text-base font-bold text-white">ANGUS × Sons of The Allfather</h2>
            <p className="mt-1 text-xs text-white/60">
              Joint diplomatic stand serving Class-D refreshments on Site-416.
            </p>
          </article>
        </div>
      </section>

      {/* FIVE DIVISIONS */}
      <section
        id="angus-divisions"
        className="mx-auto max-w-[1400px] border-t border-red-300/15 px-6 py-20 sm:px-12"
      >
        <div className="border-b border-red-300/15 pb-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Divisions</h2>
        </div>

        <div className="divide-y divide-white/10">
          {ANGUS_DIVISIONS.map((div) => (
            <div
              key={div.name}
              className="grid gap-6 py-9 lg:grid-cols-[260px_1fr_210px] lg:items-start"
            >
              <div className="border-l-2 border-red-500/70 pl-4">
                <h3 className="text-xl font-bold text-white">{div.name}</h3>
                <p className="mt-1 text-xs font-medium text-red-300/80">{div.epithet}</p>
                {div.motto ? (
                  <p
                    style={{ fontFamily: '"Cormorant Garamond", serif' }}
                    className="mt-2 text-sm italic text-[#f5efe6]/75"
                  >
                    {div.motto}
                  </p>
                ) : null}
              </div>

              <div className="space-y-3">
                <p className="text-sm leading-relaxed text-white/78">{div.description}</p>
                <p className="text-xs font-medium text-white/50">Clearance: {div.clearance}</p>
              </div>

              <div className="lg:text-right">
                {div.formUrl ? (
                  <a
                    href={div.formUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-red-400/35 bg-red-500/10 px-4 py-2 text-xs font-semibold text-red-200 transition-colors hover:bg-red-500/20"
                  >
                    Apply ({div.name})
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-xs text-white/45">Internal Selection</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ETHICS COMMITTEE FAD CONTRACT */}
      <section
        id="angus-contract"
        className="mx-auto max-w-[1400px] border-t border-red-300/15 px-6 py-20 sm:px-12"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-red-300/15 pb-8 md:flex-row md:items-end">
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
              <span className="text-sm font-bold text-[#f5efe6]">{term.label}</span>
              <p className="text-sm leading-relaxed text-white/75">{term.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ICA-STYLE HOW TO JOIN FOOTER */}
      <footer
        id="angus-join"
        className="mx-auto max-w-[1400px] border-t border-red-300/15 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">Join ANGUS Corp.</h2>
            <p className="mt-3 text-sm text-white/65">
              Join the official ANGUS Corporation Discord server for applications and tryout
              announcements. Passing an official tryout skips the application phase entirely.
            </p>
            <a
              href="https://discord.gg/zN7VwqVJgv"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Join ANGUS Discord
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="border-l-2 border-red-500/70 pl-4">
              <p className="text-sm font-bold text-white">Fast-Track Tryouts</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Attend and pass an ANGUS Corporation tryout to bypass the written application
                phase.
              </p>
            </div>
            <div className="border-l-2 border-[#f5efe6]/40 pl-4">
              <p className="text-sm font-bold text-white">Direct Division Forms</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Apply directly to Butchers (Combative), Ranchers (Trade &amp; Diplomacy), or
                Fleshers (Anomalous R&amp;D) via the forms above.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
