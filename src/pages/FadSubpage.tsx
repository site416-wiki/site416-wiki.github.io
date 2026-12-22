import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ExternalLink, Search } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';

const FAD_LEADERSHIP = [
  { role: 'Secretary of Foreign Affairs', name: 'Sigrun F. Engen' },
  { role: 'Councillor / Ambassador', name: 'Alcazar Frankenstein' },
  { role: 'Ambassador', name: '“Rubrix”' },
  { role: 'Senior Intermediate', name: 'Dr. Alexander Davenport' },
  { role: 'Intermediate', name: 'Theodore Graves' },
  { role: 'Intermediate', name: 'Ms. Lyra B. Valentina' },
  { role: 'Leader of DAR', name: 'E. Moore' },
];

interface FadGoiEntry {
  name: string;
  status: 'Foundation Aligned' | 'Neutral' | 'Hostile';
  ri: string;
  points: string;
  strikes: string;
  clearance: string;
  path?: string;
}

const FAD_GOI_DATABASE: FadGoiEntry[] = [
  // Foundation Aligned
  { name: 'Coalition of Nations for Anomalous Security', status: 'Foundation Aligned', ri: 'Trusted', points: '10/10', strikes: '0 Strikes', clearance: 'L1 / L2 / L3', path: '/subfactions/conas' },
  { name: 'Virux Corporation & Associates', status: 'Foundation Aligned', ri: 'Trusted', points: '10/10', strikes: '0 Strikes', clearance: 'L2 (Info L1-L2)', path: '/subfactions/virux' },
  { name: 'Apex Stellar Control', status: 'Foundation Aligned', ri: 'Reliable', points: '8/10', strikes: '0 Strikes', clearance: 'L1 / L2 / L3', path: '/subfactions/asc' },
  { name: 'Global Occult Coalition', status: 'Foundation Aligned', ri: 'Questionable', points: '3/10', strikes: '0 Strikes', clearance: 'L1 / L2', path: '/subfactions/ungoc' },
  // Neutral
  { name: 'Ross & Co.', status: 'Neutral', ri: 'Reliable', points: '8/10', strikes: '0 Strikes', clearance: 'L1 / L2', path: '/subfactions/ross' },
  { name: 'Ambrose Restaurants', status: 'Neutral', ri: 'Credible', points: '8/10', strikes: '0 Strikes', clearance: 'L1', path: '/subfactions/ambrose' },
  { name: 'ANGUS Corporation', status: 'Neutral', ri: 'Credible', points: '7/10', strikes: '0 Strikes', clearance: 'L1 / L2 (L3 HC)', path: '/subfactions/angus' },
  { name: 'The Sons of The Allfather', status: 'Neutral', ri: 'Credible', points: '6/10', strikes: 'Strike 1', clearance: 'L1 / L2', path: '/subfactions/sota' },
  { name: 'Order of the White Lotus', status: 'Neutral', ri: 'Credible', points: '5/10', strikes: 'Strike 1', clearance: 'L1 / L2', path: '/subfactions/owl' },
  { name: 'Are We Cool Yet?', status: 'Neutral', ri: 'Questionable', points: '4/10', strikes: '0 Strikes', clearance: 'L1 (Info L2)', path: '/subfactions/awcy' },
  { name: 'Grand Cicada Front', status: 'Neutral', ri: 'Questionable', points: '3/10', strikes: '0 Strikes', clearance: 'L1 / L2', path: '/subfactions/gcf' },
  { name: 'Furoshiwa Incorporated', status: 'Neutral', ri: 'Questionable', points: '3/10', strikes: '0 Strikes', clearance: 'L1 / L2', path: '/subfactions/furoshiwa' },
  { name: 'The Elysian Institute', status: 'Neutral', ri: 'Questionable', points: '2/10', strikes: '0 Strikes', clearance: 'L1 / L2' },
  // Hostile
  { name: 'Ordo Divinus', status: 'Hostile', ri: 'Unreliable', points: '0/10', strikes: 'Strike 1', clearance: 'Revoked / Hostile', path: '/subfactions/ordo-divinus' },
  { name: 'Children of the Scarlet King', status: 'Hostile', ri: 'Hostile', points: '0/10', strikes: 'N/A', clearance: 'None / Hostile', path: '/subfactions/cotsk' },
  { name: 'GRU Division “P”', status: 'Hostile', ri: 'Hostile', points: '0/10', strikes: 'N/A', clearance: 'None / Hostile', path: '/subfactions/gru-p' },
  { name: 'Rho-12 “The Grace”', status: 'Hostile', ri: 'Hostile', points: '0/10', strikes: 'N/A', clearance: 'None / Hostile', path: '/subfactions/rho-12' },
  { name: 'The Serpent’s Hand', status: 'Hostile', ri: 'Hostile', points: '0/10', strikes: 'N/A', clearance: 'None / Hostile', path: '/subfactions/serpents-hand' },
];

export default function FadSubpage() {
  const { flipTo } = usePageFlip();
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.title = 'Foreign Affairs Division | Ethics Committee';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/fad-logo.png';
    window.scrollTo(0, 0);
  }, []);

  const filteredGois = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAD_GOI_DATABASE;
    return FAD_GOI_DATABASE.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        g.status.toLowerCase().includes(q) ||
        g.ri.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-[#070c0f] text-white">
      {/* FULL-BLEED TEAL / SLATE FAD HERO */}
      <section className="relative h-[86vh] min-h-[620px] w-full overflow-hidden">
        <img
          src="/images/ec-sector.jpg"
          alt="Site-416 Foreign Affairs Sector"
          width={429}
          height={379}
          className="absolute inset-0 h-full w-full object-cover object-center [filter:brightness(0.45)_contrast(1.15)_saturate(0.75)]"
        />

        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(19,78,94,0.45),rgba(7,12,15,0.88)_72%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070c0f]/80 via-transparent to-[#070c0f]"
          aria-hidden="true"
        />

        {/* Top Floating Glass Pill Navbar */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <div className="flex w-fit items-center gap-3">
            <img
              src="/images/fad-logo.png"
              alt="Foreign Affairs Division Emblem"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Foreign Affairs Division
            </span>
          </div>

          <nav
            aria-label="FAD Navigation"
            className="hidden items-center gap-7 rounded-full border border-teal-200/15 bg-[#102127]/60 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={() => flipTo('/ec')}
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Ethics Committee
            </button>
            <a href="#fad-clearances" className="hover:text-white">
              Clearances &amp; Perks
            </a>
            <a href="#fad-officials" className="hover:text-white">
              Officials
            </a>
            <a href="#fad-database" className="hover:text-white">
              GoI Database
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/NbjSxZmSg6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#102127]/60 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md hover:bg-white/15"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-[#102127]/60 py-1.5 pr-4 pl-2 backdrop-blur-md hover:bg-white/15"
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

        {/* Centered Monumental Typography + Official FAD Emblem */}
        <div className="relative z-10 flex h-[calc(100%-88px)] flex-col items-center justify-center px-4 text-center">
          <img
            src="/images/fad-logo.png"
            alt="Official Seal of the Foreign Affairs Division"
            width={150}
            height={150}
            className="h-32 w-32 object-contain drop-shadow-[0_18px_40px_rgba(0,0,0,0.85)] sm:h-40 sm:w-40"
          />
          <h1 className="mt-4 font-sans text-[clamp(56px,12vw,170px)] font-extrabold leading-[0.88] tracking-[0.03em] bg-gradient-to-b from-teal-100/90 via-teal-200/55 to-teal-400/15 bg-clip-text text-transparent">
            FOREIGN AFFAIRS
          </h1>
          <p className="mt-4 text-sm font-medium tracking-[0.2em] text-teal-100/75 uppercase">
            “Disciplina et aequitas.”
          </p>
          <button
            type="button"
            onClick={() => flipTo('/ec')}
            className="mt-6 inline-flex items-center gap-1.5 text-xs text-teal-200/75 hover:text-white md:hidden"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Ethics Committee
          </button>
        </div>
      </section>

      {/* MANDATE, KEYCARD CLEARANCES V.2 & PERKS */}
      <section id="fad-clearances" className="mx-auto max-w-[1400px] px-6 py-20 sm:px-12">
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Mandate, Clearances &amp; Perks
          </h2>
          <p className="text-sm leading-relaxed text-white/75">
            Operating as a subdivision of the Ethics Committee, the Foreign Affairs Division (FAD)
            governs all Group of Interest contracts, authorized visits, Reliability Index (1 to 10)
            evaluations, and Class-D Type-Set Evaluation Meetings (TSEMs) across Site-416.
          </p>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-3">
          <div className="border-l border-teal-400/40 pl-5">
            <h3 className="text-base font-bold text-white">Keycard Clearances (V.2)</h3>
            <p className="mt-2 text-xs leading-relaxed text-white/65">
              Foundation-Aligned GoIs customarily hold Level-2 Clearance; Neutral GoIs hold Level-1
              Clearance. Conditional Research (Level-2) and Technical (Level-1 or Reactor Level-3)
              Sub-Clearances may be granted via active contract.
            </p>
          </div>
          <div className="border-l border-teal-400/40 pl-5">
            <h3 className="text-base font-bold text-teal-300">SCiPnet Access (RI 5+)</h3>
            <p className="mt-2 text-xs leading-relaxed text-white/65">
              Conditional registration on the RAISA SCiPnet Communications System, enabling
              contracted GoIs to contact RAISA Technical Support, FAD, and partnered Foundation
              departments.
            </p>
          </div>
          <div className="border-l border-teal-400/40 pl-5">
            <h3 className="text-base font-bold text-teal-300">Special Testing (RI 7+)</h3>
            <p className="mt-2 text-xs leading-relaxed text-white/65">
              Allows GoIs with specialized research divisions to conduct SCP tests within their
              clearance without prior EC or DRI approval, provided mandatory post-test reports and
              escort rules are followed.
            </p>
          </div>
        </div>
      </section>

      {/* FAD OFFICIALS (BORDERLESS LIST, IN-CHARACTER NAMES ONLY) */}
      <section id="fad-officials" className="mx-auto max-w-[1400px] px-6 py-14 sm:px-12">
        <div className="border-b border-white/10 pb-6">
          <h2 className="text-3xl font-bold tracking-tight text-white">FAD Officials</h2>
        </div>
        <div className="divide-y divide-white/10">
          {FAD_LEADERSHIP.map((off) => (
            <div
              key={off.name}
              className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline"
            >
              <span className="text-base font-semibold text-white">{off.name}</span>
              <span className="text-xs text-teal-200/70">{off.role}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PUBLIC AFFAIRS GROUP OF INTEREST DATABASE */}
      <section id="fad-database" className="mx-auto max-w-[1400px] px-6 py-16 sm:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <h2 className="text-3xl font-bold tracking-tight text-white">
            Public Affairs Group of Interest Database
          </h2>
          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-white/45"
              aria-hidden="true"
            />
            <label htmlFor="fad-goi-search" className="sr-only">
              Search Groups of Interest
            </label>
            <input
              id="fad-goi-search"
              type="search"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search GoI, status, or reliability…"
              className="w-full rounded-full border border-white/15 bg-white/[0.04] py-2 pr-4 pl-10 text-xs text-white placeholder:text-white/40 focus:border-teal-300/50 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="border-b border-white/10 text-[11px] text-white/45 uppercase">
              <tr>
                <th className="py-3.5 pr-4">Group of Interest</th>
                <th className="py-3.5 pr-4">Status</th>
                <th className="py-3.5 pr-4">Reliability Index</th>
                <th className="py-3.5 pr-4">Strikes</th>
                <th className="py-3.5">Clearance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filteredGois.map((goi) => (
                <tr key={goi.name} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 pr-4 font-medium text-white">
                    {goi.path ? (
                      <a
                        href={`${goi.path}/`}
                        onClick={(e) => {
                          if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                            e.preventDefault();
                            flipTo(goi.path!);
                          }
                        }}
                        className="transition-colors hover:text-teal-300 hover:underline"
                      >
                        {goi.name}
                      </a>
                    ) : (
                      goi.name
                    )}
                  </td>
                  <td className="py-3.5 pr-4">
                    <span
                      className={
                        goi.status === 'Hostile'
                          ? 'font-semibold text-red-400'
                          : goi.status === 'Foundation Aligned'
                            ? 'font-semibold text-emerald-400'
                            : 'text-white/75'
                      }
                    >
                      {goi.status}
                    </span>
                  </td>
                  <td className="py-3.5 pr-4 tabular-nums text-white/80">
                    {goi.ri} ({goi.points})
                  </td>
                  <td className="py-3.5 pr-4 text-white/65">{goi.strikes}</td>
                  <td className="py-3.5 text-white/65">{goi.clearance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
