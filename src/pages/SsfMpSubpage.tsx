import { useEffect } from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';

const MP_CHAIN_OF_COMMAND = [
  { rank: 'Central Security Command', tier: 'Oversight Authority' },
  { rank: 'Chief Enforcer', tier: 'Senior MP Command' },
  { rank: 'Warrant Officer', tier: 'Command Staff' },
  { rank: 'Senior Enforcer', tier: 'Senior Investigator' },
  { rank: 'Enforcer', tier: 'Active Enforcer' },
  { rank: 'Junior Enforcer', tier: 'Field Enforcer' },
  { rank: 'Trial Enforcer', tier: 'Probationary' },
];

const MP_POWERS = [
  {
    title: 'Internal Law Enforcement',
    detail:
      'Operates as the internal law of the Site Security Force both in-game and out, handling warnings, strikes, bans, handbook violations, and loophole reports.',
  },
  {
    title: 'Deployment Scope',
    detail:
      'Military Police deploy specifically to issue disciplinary action or oversee active SSF operations.',
  },
  {
    title: 'Emergency Operational Authority',
    detail:
      'An MP may assume control over an operation only when strictly necessary, such as when decisions violate the SSF Handbook or when intervention is required to enforce High Command orders.',
  },
  {
    title: 'Bodycam & Evidence Audits',
    detail:
      'Authorized by Central Security Command to request access to operational bodycam recordings during investigations and compliance reviews.',
  },
];

export default function SsfMpSubpage() {
  const { flipTo } = usePageFlip();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Military Police · Site Security Force | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = './images/ssf-logo.png';
  }, []);

  return (
    <div
      id="top"
      className="min-h-screen bg-[#0b0a08] text-white antialiased selection:bg-amber-400/30 selection:text-white"
    >
      {/* =================================================================
          HERO: EXACT FAD SUBPAGE ARCHITECTURE WITH FULL-BLEED MP POSTER
      ================================================================== */}
      <section className="relative h-screen min-h-[680px] w-full bg-[#0b0a08]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="./images/ssf-mp.jpg"
            alt="Site Security Force Military Police — Without US, Rules Would Be Suggestions"
            width={1024}
            height={560}
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,10,8,0.72) 0%, rgba(11,10,8,0.12) 26%, rgba(11,10,8,0.14) 76%, rgba(11,10,8,0.96) 100%)',
            }}
          />
        </div>

        {/* Exact FAD Subpage 3-Column Header */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <div className="flex items-center gap-2.5">
            <img
              src="./images/ssf-logo.png"
              alt="Site Security Force Military Police Emblem"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Military Police
            </span>
          </div>

          <nav
            aria-label="Military Police Navigation"
            className="hidden items-center gap-7 rounded-full border border-amber-200/15 bg-[#14110c]/65 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={() => flipTo('/ssf')}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Site Security Force
            </button>
            <a href="#mp-mandate" className="transition-colors hover:text-white">
              Mandate
            </a>
            <a href="#mp-coc" className="transition-colors hover:text-white">
              Chain of Command
            </a>
            <a href="#mp-join" className="transition-colors hover:text-white">
              Join MP
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/FFACxgSwgj"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#14110c]/65 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/ssf')}
              className="hidden items-center gap-2 rounded-full border border-white/15 bg-[#14110c]/65 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 sm:flex"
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

      {/* =================================================================
          SECTION 1: MANDATE & POWERS
      ================================================================== */}
      <section
        id="mp-mandate"
        className="mx-auto max-w-[1400px] scroll-mt-24 px-6 py-20 sm:px-12"
      >
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Military Police
            </h1>
            <p
              className="mt-2 text-lg text-amber-200/90 italic"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              “Without us, rules would be suggestions.”
            </p>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-white/75">
            <p>
              Operating as a specialized internal enforcement subdivision of the Site Security
              Force, Military Police is led by <strong className="text-white">Commander MSG_Bubix</strong>{' '}
              and <strong className="text-white">Colonel Enzogam</strong>.
            </p>
            <p className="border-l-2 border-red-500/70 pl-4 text-xs text-white/60">
              Military Police Handbook access is restricted to active Military Police members only.
            </p>
          </div>
        </div>

        <div className="divide-y divide-white/10">
          {MP_POWERS.map((item) => (
            <div
              key={item.title}
              className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:gap-8"
            >
              <h2 className="text-sm font-semibold text-amber-200 md:col-span-4">{item.title}</h2>
              <p className="text-sm leading-relaxed text-white/75 md:col-span-8">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================================
          SECTION 2: MILITARY POLICE CHAIN OF COMMAND
      ================================================================== */}
      <section
        id="mp-coc"
        className="border-t border-white/10 bg-[#100e0b] py-20"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-12">
          <h2 className="mb-10 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Chain of Command
          </h2>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {MP_CHAIN_OF_COMMAND.map((row, idx) => (
              <div
                key={row.rank}
                className="flex flex-wrap items-center justify-between gap-4 py-4 text-sm"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-amber-300/80 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="font-semibold text-white">{row.rank}</span>
                </div>
                <span className="text-xs text-white/50">{row.tier}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW TO JOIN FOOTER (ICA STYLE) */}
      <footer
        id="mp-join"
        className="mx-auto max-w-[1400px] border-t border-amber-200/10 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">How to Join</h2>
            <p className="mt-3 text-sm text-white/60">
              Join the official Military Police Discord server for application cycles, handbook
              violation reports, and internal appeals.
            </p>
            <a
              href="https://discord.gg/FFACxgSwgj"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Join MP Discord
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div className="border-l-2 border-amber-400/60 pl-5">
              <h3 className="text-sm font-bold text-white">Rank Prerequisite</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                Prospective Military Police enforcers must hold the rank of Sergeant First Class+
                within the Site Security Force.
              </p>
            </div>
            <div className="border-l-2 border-red-500/50 pl-5">
              <h3 className="text-sm font-bold text-white">Application Only</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                Entry into the Military Police is strictly via formal application reviewed by
                Central Security Command.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
