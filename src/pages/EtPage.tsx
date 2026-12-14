import { useEffect, useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';

const ET_TEAMS = [
  {
    name: 'Technicians',
    track: 'Role-Play',
    summary:
      'Maintain the physical condition of Site-416 in-roleplay: repairing broken equipment and damaged sectors, restoring generators during electrical outages, and inspecting containment chambers for structural flaws.',
  },
  {
    name: 'Engineers',
    track: 'Builders',
    summary:
      'Primary map-makers and developers behind every building in Site-416, constructing environments ranging from live session maps to dedicated inspection facilities.',
  },
  {
    name: 'Coders',
    track: 'Scripts',
    summary:
      'Handle scripting and interactive technical systems supporting facility infrastructure, MCA operations, and O4 / Lore Team events.',
  },
  {
    name: 'Decals Creator',
    track: 'Photoshop & Graphics',
    summary:
      'Design facility signage, sector markings, posters, and graphic decals deployed throughout Site-416.',
  },
  {
    name: 'Meshes Creator',
    track: 'Blender & 3D Assets',
    summary:
      'Model custom 3D meshes, machinery, props, and architectural components used across Site-416 builds.',
  },
];

const CLEARANCE_TIERS = [
  { ranks: 'Intern Engineer -> Junior Engineer', physical: 'Level 2', info: 'Level 2' },
  { ranks: 'Intern Technician -> Facility Technician', physical: 'Level 2', info: 'Level 2' },
  { ranks: 'Engineer -> Senior Facility Engineer', physical: 'Level 3', info: 'Level 3' },
  { ranks: 'Senior Technician -> Chief Facility Technician', physical: 'Level 3', info: 'Level 3' },
  { ranks: 'PaST: Intern Technician -> Technician', physical: 'Level 3', info: 'Level 3' },
  { ranks: 'Chief Facility Engineer -> Engineering Supervisor', physical: 'Level 4', info: 'Level 4' },
  { ranks: 'Technician Manager -> Technician Supervisor', physical: 'Level 4', info: 'Level 4' },
  { ranks: 'Technical Associate Director -> Technical Overseer', physical: 'Level 4', info: 'Level 4' },
];

export default function EtPage() {
  const { flipTo } = usePageFlip();
  const [openMenu, setOpenMenu] = useState<'departments' | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Engineering & Technical Department | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/et-logo.png';
  }, []);

  return (
    <div
      id="top"
      className="min-h-screen bg-[#0b0c0e] text-white antialiased selection:bg-yellow-400/30 selection:text-white"
    >
      {/* =================================================================
          HERO: FULL-BLEED E&T CREW SHOWCASE
      ================================================================== */}
      <section className="relative h-screen min-h-[680px] w-full bg-[#0b0c0e]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/et-hero.jpg"
            alt="Engineering and Technical Department Technicians and Engineers Lineup"
            width={1024}
            height={405}
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,12,14,0.72) 0%, rgba(11,12,14,0.14) 28%, rgba(11,12,14,0.18) 74%, rgba(11,12,14,0.96) 100%)',
            }}
          />
        </div>

        {/* Giant Editorial E&T Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[14%] z-10 flex justify-center select-none"
        >
          <span className="bg-gradient-to-b from-white/85 via-yellow-100/55 to-yellow-400/10 bg-clip-text text-[22vw] leading-none font-black tracking-[0.06em] text-transparent uppercase sm:text-[17vw]">
            E&amp;T
          </span>
        </div>

        {/* Standard Centered 3-Column Navbar */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="/images/et-logo.png"
              alt="Engineering and Technical Department Seal"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Engineering &amp; Technical
            </span>
          </a>

          <nav
            aria-label="Engineering and Technical Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-yellow-300/15 bg-[#121316]/70 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'departments' ? null : 'departments')}
              className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Departments
              <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </button>
            <a href="#et-mandate" className="transition-colors hover:text-white">
              Mandate
            </a>
            <a href="#et-teams" className="transition-colors hover:text-white">
              Teams
            </a>
            <a href="#et-clearances" className="transition-colors hover:text-white">
              Clearances
            </a>
            <a href="#et-join" className="transition-colors hover:text-white">
              Join
            </a>

            {openMenu === 'departments' ? (
              <div className="absolute top-full left-1/2 mt-2.5 grid w-[440px] -translate-x-1/2 grid-cols-2 gap-1 rounded-2xl border border-yellow-300/15 bg-[#101114]/95 p-2.5 shadow-2xl backdrop-blur-xl">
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
                  onClick={() => setOpenMenu(null)}
                  className="block w-full rounded-xl bg-yellow-400/20 px-3 py-2 text-left text-xs font-semibold text-yellow-200"
                >
                  Engineering &amp; Technical
                </button>
              </div>
            ) : null}
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/duGKGZBnVM"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-yellow-300/15 bg-[#121316]/70 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-yellow-300/15 bg-[#121316]/70 px-3.5 py-1.5 text-[13px] font-medium text-white/90 backdrop-blur-md sm:flex transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none cursor-pointer"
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
          SECTION 1: MANDATE & BETTER CALL POSTER
      ================================================================== */}
      <section
        id="et-mandate"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-24 sm:px-12 md:py-28"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Engineering &amp; Technical Department
            </h1>
            <p className="text-[15px] leading-relaxed text-white/80">
              The Engineering &amp; Technical Department (E&amp;T) is composed of engineers and
              technicians who maintain the SCP Foundation at its finest condition. They handle
              site-wide maintenance, repairing damaged areas and equipment, restoring generators
              during electricity outages, and identifying flaws in anomaly containment chambers.
            </p>
            <p className="text-[15px] leading-relaxed text-white/80">
              E&amp;T is also responsible for all map-making in Site-416. They are the main
              developers of every building across the facility, ranging from live session maps to
              dedicated inspection complexes.
            </p>
            <p className="border-l-2 border-yellow-400/75 pl-4 text-sm leading-relaxed text-white/80">
              Operating both In-Roleplay and Out-Of-Roleplay, E&amp;T supports MCA and helps host
              events alongside O4 and the Lore Team. Directed by{' '}
              <strong className="text-white">NukeyTT</strong>.
            </p>
          </div>

          <figure className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#121316]">
              <img
                src="/images/et-poster.jpg"
                alt="Better Call Engineering and Technician Dept. Poster"
                width={1024}
                height={422}
                className="h-auto w-full"
              />
            </div>
          </figure>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: FIVE E&T TEAMS (BORDERLESS EDITORIAL LIST)
      ================================================================== */}
      <section
        id="et-teams"
        className="border-t border-white/10 bg-[#0f1013] py-24 md:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-12">
          <h2 className="mb-12 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            E&amp;T Teams
          </h2>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {ET_TEAMS.map((team) => (
              <div
                key={team.name}
                className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-4">
                  <h3 className="text-xl font-semibold text-white">{team.name}</h3>
                  <div className="mt-1 text-xs font-medium text-yellow-300/85">{team.track}</div>
                </div>
                <div className="md:col-span-8">
                  <p className="text-[15px] leading-relaxed text-white/78">{team.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 3: IN-ROLEPLAY CLEARANCES (FROM CTR TAB 7)
      ================================================================== */}
      <section
        id="et-clearances"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-24 sm:px-12 md:py-28"
      >
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Clearance Tiers
          </h2>
          <p className="text-xs text-yellow-300/85">
            Engineer keycards are partially OORP and cannot be stolen.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/15 text-xs tracking-wider text-yellow-300/80 uppercase">
                <th className="py-3.5 pr-6 font-semibold">Rank Bracket</th>
                <th className="py-3.5 pr-6 font-semibold">Physical</th>
                <th className="py-3.5 font-semibold">Information</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {CLEARANCE_TIERS.map((row) => (
                <tr key={row.ranks}>
                  <td className="py-4 pr-6 font-medium text-white">{row.ranks}</td>
                  <td className="py-4 pr-6 font-mono text-xs text-yellow-200">{row.physical}</td>
                  <td className="py-4 font-mono text-xs text-white/75">{row.info}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* HOW TO JOIN FOOTER (ICA STYLE) */}
      <footer
        id="et-join"
        className="mx-auto max-w-[1400px] border-t border-yellow-200/10 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">How to Join</h2>
            <p className="mt-3 text-sm text-white/60">
              Join the official Engineering &amp; Technical Department Discord server to apply for
              in-roleplay Technician duty or OORP development teams.
            </p>
            <a
              href="https://discord.gg/duGKGZBnVM"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Join E&amp;T Discord
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div className="border-l-2 border-yellow-400/60 pl-5">
              <h3 className="text-sm font-bold text-white">In-Roleplay Maintenance</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                Join the Technicians team for on-site electrical repair, generator restoration, and
                containment chamber inspections.
              </p>
            </div>
            <div className="border-l-2 border-yellow-400/40 pl-5">
              <h3 className="text-sm font-bold text-white">Site-416 Development</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                Join Engineers (Builders), Coders (Scripts), Decals Creators, or Meshes Creators to
                build Site-416 maps and event facilities.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
