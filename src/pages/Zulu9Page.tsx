import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';

interface SquadronRow {
  unit: string;
  physical: string;
  information: string;
  notes: string;
}

const SQUADRON_MATRIX: SquadronRow[] = [
  {
    unit: 'Sentinel Squadron (All Ranks)',
    physical: 'Level 3',
    information: 'Level 3',
    notes: 'Standard Security Clearance Access.',
  },
  {
    unit: 'Halo Squadron (All Ranks)',
    physical: 'Level 3',
    information: 'Level 3',
    notes: 'Standard Security Clearance Access.',
  },
  {
    unit: 'Vanguard Squadron (All Ranks)',
    physical: 'Restricted Level 4',
    information: 'Level 3',
    notes: 'Security-related areas only · Authorized portable keycard scanners.',
  },
  {
    unit: 'Nomad Squadron (All Ranks)',
    physical: 'Level 4',
    information: 'Level 4',
    notes: 'Authorized portable keycard scanners.',
  },
  {
    unit: 'All Divisions (HR / HC)',
    physical: 'Level 4',
    information: 'Level 4',
    notes: 'High-Rank and High Command divisional leadership.',
  },
  {
    unit: 'Co-FL / FL',
    physical: 'Level 5',
    information: 'Level 4',
    notes: 'Task Force leadership under Commander Klimiteuil.',
  },
];

const BYLAWS = [
  {
    code: 'Bylaw 14.02',
    title: 'Zulu-9 Command',
    text: 'The Site Director and any cabinet members are able to use Zulu-9 “Pax Praetoriana” at their own discretion, directing them to lead private investigations, operations, and asset protection without prior authorization, provided orders do not infringe upon the Code of Ethics or Foundation Law.',
  },
  {
    code: 'Bylaw 15.02',
    title: 'Military Honors & Continuity',
    text: 'Following the death of a Site Director or prior to an emergency election protocol, a week-long period of mourning is authorized. Zulu-9 carries out the official military honors funeral (or sea burial where a traditional land funeral is not possible).',
  },
];

export default function Zulu9Page() {
  const { flipTo } = usePageFlip();
  const [openMenu, setOpenMenu] = useState<'departments' | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Zulu-9 “Pax Praetoriana” | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/zulu9-logo.png';
  }, []);

  return (
    <div
      id="top"
      className="min-h-screen bg-[#09090b] text-white antialiased selection:bg-[#d4c5a9]/30 selection:text-white"
    >
      {/* =================================================================
          HERO: FULL-BLEED CAVERN SELECTION POSTER
      ================================================================== */}
      <section className="relative h-screen min-h-[680px] w-full bg-[#09090b]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/zulu9-hero.jpg"
            alt="Zulu-9 Pax Praetoriana selection trials inside subterranean cavern"
            width={1024}
            height={576}
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(9,9,11,0.72) 0%, rgba(9,9,11,0.12) 26%, rgba(9,9,11,0.14) 76%, rgba(9,9,11,0.96) 100%)',
            }}
          />
        </div>

        {/* Standard Centered 3-Column Navbar */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="/images/zulu9-logo.png"
              alt="Zulu-9 Pax Praetoriana Emblem"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Zulu-9 “Pax Praetoriana”
            </span>
          </a>

          <nav
            aria-label="Zulu-9 Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-[#d4c5a9]/15 bg-[#121114]/70 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'departments' ? null : 'departments')}
              className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Departments
              <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </button>
            <a href="#zulu9-mandate" className="transition-colors hover:text-white">
              Mandate
            </a>
            <a href="#zulu9-squadrons" className="transition-colors hover:text-white">
              Squadrons
            </a>
            <a href="#zulu9-bylaws" className="transition-colors hover:text-white">
              Bylaws
            </a>
            <a href="#zulu9-selection" className="transition-colors hover:text-white">
              Selection
            </a>

            {openMenu === 'departments' ? (
              <div className="absolute top-full left-1/2 mt-2.5 grid w-[440px] -translate-x-1/2 grid-cols-2 gap-1 rounded-2xl border border-[#d4c5a9]/15 bg-[#101013]/95 p-2.5 shadow-2xl backdrop-blur-xl">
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
                  onClick={() => {
                    setOpenMenu(null);
                    flipTo('/raisa');
                  }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-xs text-[#e8e4d5] hover:bg-white/10 hover:text-white"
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
                  onClick={() => setOpenMenu(null)}
                  className="block w-full rounded-xl bg-[#d4c5a9]/20 px-3 py-2 text-left text-xs font-semibold text-[#ede2cc]"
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
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-[#d4c5a9]/15 bg-[#121114]/70 px-3.5 py-1.5 text-[13px] font-medium text-white/90 backdrop-blur-md sm:flex transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none cursor-pointer"
            >
              <img
                src="/images/ec-official-seal.png"
                alt="Site-416 Seal"
                width={20}
                height={20}
                className="h-5 w-5 object-contain"
              />
              <span>Site-416</span>
            </button>
          </div>
        </header>
      </section>

      {/* =================================================================
          SECTION 1: MANDATE & EMBLEM
      ================================================================== */}
      <section
        id="zulu9-mandate"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-24 sm:px-12 md:py-28"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Zulu-9 “Pax Praetoriana”
            </h1>
            <p className="text-[15px] leading-relaxed text-white/80">
              Zulu-9 “Pax Praetoriana” operates as the personal guard of the Site Directorate and
              its assistants. Zulu-9 exists not only to protect their VIPs, but to safeguard the
              authority, continuity, and stability of the Site Director itself.
            </p>
            <p className="border-l-2 border-[#d4c5a9]/70 pl-4 text-sm leading-relaxed text-white/78">
              Granted Full-Site Universal Access and Administrative Wing authority alongside the
              Site Directorate. Operational reasons for sector roaming remain classified.
            </p>
            <div className="text-xs text-white/50">
              Commander: <span className="text-white/85">Klimiteuil</span> · Classification:{' '}
              <span className="text-white/85">Foundation MTF Department</span>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-4">
            <img
              src="/images/zulu9-logo.png"
              alt="Zulu-9 Pax Praetoriana Official Laurel and Shield Seal"
              width={260}
              height={260}
              className="h-52 w-52 object-contain drop-shadow-[0_0_28px_rgba(212,197,169,0.12)] sm:h-60 sm:w-60"
            />
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: SQUADRONS & CLEARANCE MATRIX (FROM CTR TAB 7)
      ================================================================== */}
      <section
        id="zulu9-squadrons"
        className="border-t border-white/10 bg-[#0d0d10] py-24 md:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-12">
          <h2 className="mb-12 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Squadrons &amp; Clearances
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/15 text-xs tracking-wider text-[#d4c5a9]/80 uppercase">
                  <th className="py-3.5 pr-6 font-semibold">Squadron / Tier</th>
                  <th className="py-3.5 pr-6 font-semibold">Physical</th>
                  <th className="py-3.5 pr-6 font-semibold">Information</th>
                  <th className="py-3.5 font-semibold">Operational Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {SQUADRON_MATRIX.map((row) => (
                  <tr key={row.unit} className="align-top">
                    <td className="py-4 pr-6 font-semibold text-white">{row.unit}</td>
                    <td className="py-4 pr-6 font-mono text-xs text-[#ede2cc]">{row.physical}</td>
                    <td className="py-4 pr-6 font-mono text-xs text-white/75">
                      {row.information}
                    </td>
                    <td className="py-4 text-xs leading-relaxed text-white/65">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 3: STATUTORY AUTHORITY (SITE DIRECTORATE BYLAWS)
      ================================================================== */}
      <section
        id="zulu9-bylaws"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-24 sm:px-12 md:py-28"
      >
        <h2 className="mb-12 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Directorate Bylaws
        </h2>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {BYLAWS.map((b) => (
            <div
              key={b.code}
              className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <div className="font-mono text-xs font-semibold text-[#d4c5a9]">{b.code}</div>
                <h3 className="mt-1 text-xl font-semibold text-white">{b.title}</h3>
              </div>
              <div className="md:col-span-8">
                <p className="text-[15px] leading-relaxed text-white/78">{b.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SELECTION FOOTER (ICA STYLE) */}
      <footer
        id="zulu9-selection"
        className="mx-auto max-w-[1400px] border-t border-[#d4c5a9]/15 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">Selection Process</h2>
            <p className="mt-3 text-sm text-white/60">
              Zulu-9 “Pax Praetoriana” is accessible by selection process only. Communications and
              internal rosters remain classified.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div className="border-l-2 border-[#d4c5a9]/60 pl-5">
              <h3 className="text-sm font-bold text-white">Closed Selection</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                Prospective operatives must pass official Zulu-9 selection trials to enter Sentinel,
                Halo, Vanguard, or Nomad Squadrons.
              </p>
            </div>
            <div className="border-l-2 border-[#d4c5a9]/40 pl-5">
              <h3 className="text-sm font-bold text-white">Directorate Continuity</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                Entrusted with VIP close protection, private cabinet operations, and military
                honors under the Site Directorate Bylaws.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
