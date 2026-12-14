import { useEffect } from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';

const PSYCHE_ROLES = [
  {
    code: 'OBS',
    name: 'Special Observers',
    desc: 'GOC diplomatic intelligence agents tasked with observing scientific, archaeological, and external investigations for possible emergent parathreats.',
  },
  {
    code: 'AMB',
    name: 'Ambassadors',
    desc: 'Official envoys maintaining diplomatic contacts, formal dialogue, and standing treaties with non-hostile occult powers and Groups of Interest.',
  },
];

const AFFILIATION_REQUIREMENTS = [
  {
    title: 'Site Handpick',
    items: [
      '500+ Members',
      'Professional Staff Members',
      'Completed Discord Server, custom map, and Factions Hub',
      'Full compliance with SCP:RP, Roblox, and Discord Terms of Service',
      'Adherence to Site and Factions Hub regulations',
      'Clean record with no SCP:RP Factions Hub punishments',
    ],
  },
  {
    title: 'Partnership Requirements',
    items: [
      'More than 100 members',
      'Professional leadership and finished Discord server',
      'Basic moderation and Bloxlink verification active',
      'Mutual benefit for both partnering organizations',
      'Full compliance with SCP:RP, Roblox, and Discord Terms of Service',
      'Clean record with no SCP:RP Factions Hub punishments',
    ],
  },
];

export default function UngocPsycheSubpage() {
  const { flipTo } = usePageFlip();

  useEffect(() => {
    document.title = 'PSYCHE Embassy | UN Global Occult Coalition · Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/ungoc-psyche.png';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div
      id="top"
      style={{ fontFamily: '"Chakra Petch", "Plus Jakarta Sans", sans-serif' }}
      className="min-h-screen bg-[#060a12] text-white"
    >
      {/* FULL-BLEED PSYCHE EMBASSY HERO */}
      <section className="relative h-screen min-h-[680px] w-full bg-[#060a12]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/ungoc-squad.jpg"
            alt="United Nations Global Occult Coalition PSYCHE Embassy"
            width={1024}
            height={515}
            className="h-full w-full object-cover object-center [filter:brightness(0.55)_contrast(1.12)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,10,18,0.85) 0%, rgba(6,10,18,0.22) 32%, rgba(6,10,18,0.28) 72%, rgba(6,10,18,0.98) 100%)',
            }}
          />
        </div>

        {/* Monumental Display Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[20%] z-10 flex flex-col items-center px-4 text-center select-none"
        >
          <span className="bg-gradient-to-b from-white/95 via-sky-200/60 to-blue-500/10 bg-clip-text text-[clamp(72px,16vw,230px)] leading-[0.86] font-bold tracking-[0.08em] text-transparent uppercase">
            PSYCHE
          </span>
        </div>

        {/* CENTERED 3-COLUMN SUBPAGE NAVBAR */}
        <header
          style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
          className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]"
        >
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="/images/ungoc-psyche.png"
              alt="PSYCHE Embassy Official Emblem"
              width={34}
              height={34}
              className="h-8.5 w-8.5 rounded-sm object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">PSYCHE Embassy</span>
          </a>

          <nav
            aria-label="PSYCHE Navigation"
            className="relative hidden items-center gap-6 rounded-full border border-sky-300/20 bg-[#0b1526]/75 px-6 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={() => flipTo('/subfactions/ungoc')}
              className="inline-flex items-center gap-1.5 text-sky-300 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              UN GOC
            </button>
            <a href="#psyche-mandate" className="transition-colors hover:text-white">
              Mandate
            </a>
            <a href="#psyche-diplomacy" className="transition-colors hover:text-white">
              Affiliations
            </a>
            <a href="#psyche-join" className="transition-colors hover:text-white">
              Apply
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.com/invite/hPbktHfQBM"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/20 bg-[#0b1526]/75 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Embassy
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-sky-300/20 bg-[#0b1526]/75 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:flex"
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

        <div className="pointer-events-none absolute inset-x-0 bottom-8 z-20 flex flex-col items-center px-6 text-center">
          <p
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
            className="text-xs tracking-[0.26em] text-sky-200/85 uppercase sm:text-sm"
          >
            EXTERNAL AFFAIRS &amp; PARANORMAL DIPLOMACY
          </p>
        </div>
      </section>

      {/* MANDATE & DIPLOMATIC ROLES */}
      <section id="psyche-mandate" className="mx-auto max-w-[1400px] px-6 py-20 sm:px-12">
        <div className="grid gap-12 border-b border-blue-400/20 pb-14 lg:grid-cols-[1fr_1.45fr] lg:items-start">
          <div>
            <p
              style={{ fontFamily: '"JetBrains Mono", monospace' }}
              className="text-[11px] tracking-[0.2em] text-sky-400 uppercase"
            >
              [ UNGOC · DIPLOMATIC ARM ]
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-white uppercase sm:text-5xl">
              PSYCHE Embassy
            </h1>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-white/80">
            <p>
              The <strong className="text-white">PSYCHE Embassy</strong> oversees the Coalition’s
              external relations, handling negotiations, partnerships, alliances, mergers, and
              offers from other Groups of Interest and organisations. Every diplomatic agreement is
              vetted to support the Coalition’s long-term strategic interests.
            </p>
            <p>
              Operating alongside PHYSICS and PTOLEMY, PSYCHE liaises directly with the paranormal
              community to maintain peace between humanity and non-hostile occult powers.
            </p>
          </div>
        </div>

        <div className="divide-y divide-white/10">
          {PSYCHE_ROLES.map((r) => (
            <div
              key={r.code}
              className="grid gap-4 py-8 lg:grid-cols-[100px_240px_1fr] lg:items-baseline"
            >
              <span
                style={{ fontFamily: '"JetBrains Mono", monospace' }}
                className="text-xs font-bold tracking-widest text-sky-400"
              >
                {r.code}
              </span>
              <h2 className="text-xl font-bold text-white uppercase">{r.name}</h2>
              <p className="text-sm leading-relaxed text-white/75">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AFFILIATION & PARTNERSHIP REQUIREMENTS */}
      <section
        id="psyche-diplomacy"
        className="mx-auto max-w-[1400px] border-t border-blue-400/20 px-6 py-20 sm:px-12"
      >
        <h2 className="text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl">
          Affiliations &amp; Partnerships
        </h2>
        <div className="mt-10 grid gap-12 md:grid-cols-2">
          {AFFILIATION_REQUIREMENTS.map((track) => (
            <div key={track.title} className="border-l-2 border-sky-400/60 pl-5">
              <h3
                style={{ fontFamily: '"JetBrains Mono", monospace' }}
                className="text-sm font-bold tracking-wider text-sky-300 uppercase"
              >
                {track.title}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                {track.items.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="text-sky-400" aria-hidden="true">
                      ·
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* APPLY TO PSYCHE FOOTER */}
      <footer
        id="psyche-join"
        className="mx-auto max-w-[1400px] border-t border-blue-400/20 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white uppercase">
              Join PSYCHE Division
            </h2>
            <p className="mt-3 text-sm text-white/65">
              Entry into PSYCHE is application-only. Join the official PSYCHE Embassy Discord
              server and submit the PSYCHE Entry Form.
            </p>
            <div
              style={{ fontFamily: '"JetBrains Mono", monospace' }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <a
                href="https://forms.gle/Sk4kp6LypMpeMShz6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-sky-400 px-5 py-2.5 text-xs font-bold tracking-wider text-[#060a12] uppercase transition-colors hover:bg-sky-300 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                PSYCHE Entry Form
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://discord.com/invite/hPbktHfQBM"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-sky-400/40 bg-sky-500/10 px-5 py-2.5 text-xs font-bold tracking-wider text-sky-200 uppercase transition-colors hover:bg-sky-500/25 focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:outline-none"
              >
                Embassy Discord
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="border-l-2 border-sky-400/60 pl-4">
              <p className="text-sm font-bold text-white uppercase">Requirements</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Must be 13+, professional, and skilled in diplomatic relations, negotiation, and
                bargaining.
              </p>
            </div>
            <div className="border-l-2 border-blue-400/60 pl-4">
              <p className="text-sm font-bold text-white uppercase">Embassy Presence</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Applicants and external envoys must be present in the PSYCHE External Affairs
                Embassy server.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
