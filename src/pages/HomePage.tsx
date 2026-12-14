import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, ExternalLink } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';

interface DirectoryEntry {
  path: string;
  name: string;
  logo: string;
  accent: string;
  summary: string;
}

interface DirectoryGroup {
  heading: string;
  items: DirectoryEntry[];
}

const DIRECTORY_GROUPS: DirectoryGroup[] = [
  {
    heading: 'Governance & Oversight',
    items: [
      {
        path: '/ec',
        name: 'Ethics Committee',
        logo: './images/ec-logo.png',
        accent: 'text-white',
        summary: 'Absolute authority on ethical oversight, accountability, MTF Omega-1, and the Foreign Affairs Division.',
      },
      {
        path: '/ica',
        name: 'Internal Compliance Authority',
        logo: './images/ica-logo.png',
        accent: 'text-red-300',
        summary: 'Primary law enforcement and judicial affairs body enforcing the Code of Law alongside CoTA and Beta-1.',
      },
      {
        path: '/nrc',
        name: 'Nordic Regional Command',
        logo: './images/nrc-logo.png',
        accent: 'text-[#8cd8c7]',
        summary: 'Primary executive administrative body overseeing Svalbard and Site-416 across AEED, FID, HRD, and SOD.',
      },
      {
        path: '/oota',
        name: 'Office of The Administrator',
        logo: './images/tf416-logo.png',
        accent: 'text-white/90',
        summary: 'Apex Foundation governance protected by Task Force 416. Heavily redacted public dossier.',
      },
      {
        path: '/raisa',
        name: 'RAISA',
        logo: './images/raisa-logo.png',
        accent: 'text-[#e8e4d5]',
        summary: 'Recordkeeping and Information Security Administration safeguarding Foundation databases and L0 to L5 keycards.',
      },
    ],
  },
  {
    heading: 'Security & Mobile Task Forces',
    items: [
      {
        path: '/ssf',
        name: 'Site Security Force',
        logo: './images/ssf-logo.png',
        accent: 'text-blue-300',
        summary: 'Frontline defense force guarding the CDC, LCZ patrols, escorts, CM, HS, BCD, EGD, and Military Police.',
      },
      {
        path: '/ettra',
        name: 'ETTRA',
        logo: './images/ettra-logo.png',
        accent: 'text-orange-300',
        summary: 'Station 42 “Anchor-5” tactical response authority dissolving major threats across four platoons and five divisions.',
      },
      {
        path: '/mtf/lambda-88',
        name: 'λ-88 “The Bulwark”',
        logo: './images/l88-logo.png',
        accent: 'text-amber-300',
        summary: 'Mobile Task Force dedicated to Sector 3 checkpoint security and Heavy Containment Zone order.',
      },
      {
        path: '/mtf/zulu-9',
        name: 'Zulu-9 “Pax Praetoriana”',
        logo: './images/zulu9-logo.png',
        accent: 'text-[#d4c5a9]',
        summary: 'Personal protective detail of the Site Directorate safeguarding VIPs, continuity, and cabinet operations.',
      },
    ],
  },
  {
    heading: 'Research, Medical & Operations',
    items: [
      {
        path: '/dri',
        name: 'Develon Research Institute',
        logo: './images/dri-logo.png',
        accent: 'text-emerald-300',
        summary: 'Anomalous study, experimentation, and documentation supported by EIR and the Develon Security Division.',
      },
      {
        path: '/ami',
        name: 'Archangel Medical Institute',
        logo: './images/ami-logo.png',
        accent: 'text-violet-300',
        summary: 'Site-416 medical authority across General Practice, Surgery, Psychiatry, and combative Sentinels / C.A.S.T.',
      },
      {
        path: '/cdrp',
        name: 'Class-D Reform Programme',
        logo: './images/cdrp-logo.png',
        accent: 'text-amber-300',
        summary: 'Class-D rehabilitation, TYPE-I through TYPE-IV classification, Correctional Office, and Designation Registry.',
      },
      {
        path: '/et',
        name: 'Engineering & Technical Department',
        logo: './images/et-logo.png',
        accent: 'text-yellow-300',
        summary: 'In-roleplay facility maintenance, generator repair, containment inspections, and OORP Site-416 map development.',
      },
      {
        path: '/ipb',
        name: 'Internal Press Bureau',
        logo: './images/ipb-logo.png',
        accent: 'text-[#e85d42]',
        summary: 'Weekly Site-416 newsletter, interviews, event photojournalism, and broadcast coverage.',
      },
    ],
  },
];

const QUICK_ARCHIVES = [
  { label: 'Code of Ethics', meta: '9 Articles · 119 Subarticles', path: '/ec' },
  { label: 'Code of Law', meta: '13 Acts · 30 Statutes', path: '/ica' },
  { label: 'Keycard Clearances (L0 to L5)', meta: 'CTR Tab 7 · Anti-Theft Rules', path: '/raisa' },
  { label: 'Class-D Designation Registry', meta: '2,032 Searchable Records', path: '/cdrp' },
  { label: 'SSF Handbooks & Commands', meta: '5 Manuals · 17-Slide Drills', path: '/ssf' },
  { label: 'Foreign Affairs Division (FAD)', meta: '14-GoI Public Affairs Database', path: '/ec/fad' },
  { label: 'Military Police (MP)', meta: 'Internal SSF Law Enforcement', path: '/ssf/mp' },
  { label: 'NRC Divisional Handbooks', meta: '5-Tab Executive Reference', path: '/nrc' },
];

export default function HomePage() {
  const { flipTo } = usePageFlip();
  const [openMenu, setOpenMenu] = useState<'departments' | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Site-416 · Operations & Governance Wiki';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = './images/ec-official-seal.png';
  }, []);

  return (
    <div
      id="top"
      className="min-h-screen bg-[#08090c] text-white antialiased selection:bg-white/20 selection:text-white"
    >
      {/* =================================================================
          HERO: FULL-BLEED SITE-416 FACILITY SHOWCASE
      ================================================================== */}
      <section className="relative h-screen min-h-[680px] w-full bg-[#08090c]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="./images/ec-sector.jpg"
            alt="Site-416 Subterranean Facility Sector"
            width={1024}
            height={576}
            className="h-full w-full object-cover object-center [filter:brightness(0.55)_contrast(1.12)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,9,12,0.78) 0%, rgba(8,9,12,0.18) 32%, rgba(8,9,12,0.24) 70%, rgba(8,9,12,0.98) 100%)',
            }}
          />
        </div>

        {/* Giant Editorial Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[20%] z-10 flex flex-col items-center px-4 text-center select-none"
        >
          <span className="bg-gradient-to-b from-white/90 via-white/55 to-white/10 bg-clip-text text-[clamp(76px,17vw,250px)] leading-[0.88] font-black tracking-[0.04em] text-transparent uppercase">
            SITE-416
          </span>
        </div>

        {/* Standard Mathematically Centered 3-Column Navbar */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="./images/ec-official-seal.png"
              alt="Site-416 Official Seal"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">Site-416</span>
          </a>

          <nav
            aria-label="Site-416 Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-white/15 bg-[#12141a]/70 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'departments' ? null : 'departments')}
              className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Departments
              <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </button>
            <a href="#site-overview" className="transition-colors hover:text-white">
              Overview
            </a>
            <a href="#site-directory" className="transition-colors hover:text-white">
              Directory
            </a>
            <a href="#site-archives" className="transition-colors hover:text-white">
              Archives
            </a>

            {openMenu === 'departments' ? (
              <div className="absolute top-full left-1/2 mt-2.5 grid w-[440px] -translate-x-1/2 grid-cols-2 gap-1 rounded-2xl border border-white/15 bg-[#101218]/95 p-2.5 shadow-2xl backdrop-blur-xl">
                {DIRECTORY_GROUPS.flatMap((g) => g.items).map((dept) => (
                  <button
                    key={dept.path}
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      flipTo(dept.path);
                    }}
                    className={`block w-full rounded-xl px-3 py-2 text-left text-xs ${dept.accent} hover:bg-white/10 hover:text-white`}
                  >
                    {dept.name}
                  </button>
                ))}
              </div>
            ) : null}
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/site416"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#12141a]/70 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <div className="hidden items-center gap-2 rounded-full border border-white/15 bg-[#12141a]/70 px-3.5 py-1.5 text-[13px] font-medium text-white/90 backdrop-blur-md sm:flex">
              <img
                src="./images/ec-official-seal.png"
                alt="Site-416 Seal"
                width={20}
                height={20}
                className="h-5 w-5 object-contain"
              />
              <span>Svalbard</span>
            </div>
          </div>
        </header>

        {/* Pure Centered Motto */}
        <div className="pointer-events-none absolute inset-x-0 bottom-10 z-20 flex flex-col items-center gap-3 px-6 text-center">
          <p
            className="text-lg tracking-[0.22em] text-white/80 uppercase sm:text-xl"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Secure · Contain · Protect
          </p>
        </div>
      </section>

      {/* =================================================================
          SECTION 1: FACILITY OVERVIEW
      ================================================================== */}
      <section
        id="site-overview"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-24 sm:px-12 md:py-28"
      >
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Site-416 Facility Dossier
            </h1>
            <p className="mt-3 text-sm text-white/55">
              Svalbard, Northern Europe · Nordic Regional Command Jurisdiction
            </p>
          </div>
          <div className="space-y-4 text-[15px] leading-relaxed text-white/78 lg:col-span-7">
            <p>
              Welcome to the official operations and governance index for{' '}
              <strong className="text-white">Site-416</strong>. Situated on Svalbard under the
              regional administration of the Nordic Regional Command, Site-416 coordinates fourteen
              active Foundation departments, specialized mobile task forces, research institutes,
              and oversight bodies.
            </p>
            <p>
              Select any department below to inspect its mandate, internal divisions, leadership,
              and searchable official handbooks.
            </p>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: 14-DEPARTMENT VISUAL DIRECTORY
      ================================================================== */}
      <section
        id="site-directory"
        className="border-t border-white/10 bg-[#0b0d12] py-24 md:py-28"
      >
        <div className="mx-auto max-w-[1280px] space-y-20 px-6 sm:px-12">
          {DIRECTORY_GROUPS.map((group) => (
            <div key={group.heading}>
              <h2 className="mb-8 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {group.heading}
              </h2>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {group.items.map((dept) => (
                  <button
                    key={dept.path}
                    type="button"
                    onClick={() => flipTo(dept.path)}
                    className="group grid w-full grid-cols-1 items-center gap-4 py-6 text-left transition-colors hover:bg-white/[0.03] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none md:grid-cols-12 md:gap-8"
                  >
                    <div className="flex items-center gap-4 md:col-span-4">
                      <img
                        src={dept.logo}
                        alt=""
                        width={36}
                        height={36}
                        className="h-9 w-9 shrink-0 object-contain"
                      />
                      <span className={`text-lg font-semibold ${dept.accent} group-hover:text-white`}>
                        {dept.name}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-white/65 md:col-span-7">
                      {dept.summary}
                    </p>

                    <div className="flex justify-end md:col-span-1">
                      <ArrowRight
                        className="h-4 w-4 text-white/40 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================================
          SECTION 3: CORE CHARTERS, HANDBOOKS & SUBPAGES
      ================================================================== */}
      <section
        id="site-archives"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-24 sm:px-12 md:py-28"
      >
        <h2 className="mb-12 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Charters, Registries &amp; Subpages
        </h2>

        <div className="grid grid-cols-1 gap-x-12 gap-y-2 md:grid-cols-2">
          {QUICK_ARCHIVES.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => flipTo(item.path)}
              className="group flex items-center justify-between gap-4 border-b border-white/10 py-5 text-left transition-colors hover:border-white/30 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              <div>
                <div className="text-[15px] font-semibold text-white group-hover:text-white">
                  {item.label}
                </div>
                <div className="mt-0.5 text-xs text-white/50">{item.meta}</div>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-white/35 transition-transform group-hover:translate-x-1 group-hover:text-white"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-14">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center sm:px-12">
          <div className="flex items-center gap-3">
            <img
              src="./images/ec-official-seal.png"
              alt=""
              width={24}
              height={24}
              className="h-6 w-6 object-contain opacity-85"
            />
            <span className="text-xs text-white/55">
              Site-416 Operations &amp; Governance Wiki · 14 Active Departments · 2 Dedicated
              Subpages
            </span>
          </div>
          <a
            href="https://discord.gg/site416"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            Join Site-416 Discord
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}
