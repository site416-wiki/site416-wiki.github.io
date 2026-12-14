import { useEffect, useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';

const CIVILIAN_DIVISIONS = [
  {
    num: '01',
    name: 'General Practitioner Division',
    subtitle: 'Primary Clinical Care & Pharmaceuticals',
    summary:
      'The main doctors of the department who handle all initial checkups and serve as the backbone of AMI, treating straightforward injuries, anomalous or not.',
    duties:
      'Handles general medical requests across Site-416, broad wound treatment, minor surgical procedures where necessary, routine checkups, and the pharmaceutical side of medical operations.',
  },
  {
    num: '02',
    name: 'Surgical Division',
    subtitle: 'Critical Life-or-Death Intervention',
    summary:
      'Highly skilled AMI staff tasked with performing all surgical operations needed on-site, regardless of injury severity or complexity.',
    duties:
      'Operates as Site-416’s sole means of full surgical intervention, from treating gunshot wounds and managing broken limbs to liaising directly with General Practitioners and Psychiatrists.',
  },
  {
    num: '03',
    name: 'Psychiatric Division',
    subtitle: 'Mental Wellbeing & Memetic Care',
    summary:
      'Knowledgeable AMI specialists tasked with psychiatric evaluations and psychological issues across Site-416, including therapy and memetic symptoms.',
    duties:
      'Monitors and treats personnel mental wellbeing, diagnoses mental illnesses, and builds treatment plans spanning therapy, medication, and lifestyle support.',
  },
];

export default function AmiPage() {
  const { flipTo } = usePageFlip();
  const [openMenu, setOpenMenu] = useState<'departments' | null>(null);

  useEffect(() => {
    document.title = 'Archangel Medical Institute | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = './images/ami-logo.png';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#08070d] text-white">
      {/* FULL-BLEED CLINICAL LAVENDER & OBSIDIAN HERO */}
      <section className="relative h-screen min-h-[700px] w-full overflow-hidden">
        {/* Natural Brightness AMI Team Lineup (Usernames Intact, Roblox UI Cropped) */}
        <img
          src="./images/ami-hero-clean.jpg"
          alt="Archangel Medical Institute Personnel"
          width={1024}
          height={527}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Subtle Top/Bottom Edge Blend Only (Does Not Darken Subjects) */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#08070d]/70 to-transparent"
          aria-hidden="true"
        />
        {/* Seamless Multi-Stop Blend into Below-the-Fold Content */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-56 bg-gradient-to-t from-[#08070d] via-[#08070d]/60 to-transparent"
          aria-hidden="true"
        />

        {/* Official Quote at the Top */}
        <div
          className="pointer-events-none absolute inset-x-0 top-24 z-20 flex flex-col items-center px-4 text-center select-none sm:top-28"
          aria-hidden="true"
        >
          <p
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
            className="max-w-2xl text-xl italic tracking-wide text-violet-100 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-2xl"
          >
            “We are the light that nurtures those who are to die in darkness.”
          </p>
        </div>

        {/* 3D Perspective-Warped "AMI" Flat on the Carpet in Front of the Team */}
        <div
          style={{ perspective: '420px' }}
          className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex flex-col items-center px-4 text-center select-none sm:bottom-6"
          aria-hidden="true"
        >
          <h1
            style={{
              transform: 'rotateX(56deg) scaleY(1.25)',
              transformOrigin: 'center bottom',
            }}
            className="font-sans text-[clamp(96px,19vw,270px)] font-extrabold leading-[0.8] tracking-[0.12em] bg-gradient-to-b from-violet-100/95 via-violet-300/75 to-violet-400/35 bg-clip-text text-transparent drop-shadow-[0_8px_24px_rgba(0,0,0,0.65)]"
          >
            AMI
          </h1>
        </div>

        {/* CENTERED 3-COLUMN FLOATING LAVENDER-GLASS PILL NAVBAR */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="./images/ami-logo.png"
              alt="Archangel Medical Institute Official Logo"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Archangel Medical Institute
            </span>
          </a>

          <nav
            aria-label="AMI Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-violet-200/15 bg-[#191526]/65 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'departments' ? null : 'departments')}
              className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Departments
              <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </button>
            <a href="#ami-divisions" className="transition-colors hover:text-white">
              Civilian Divisions
            </a>
            <a href="#ami-sentinels" className="transition-colors hover:text-white">
              Sentinels &amp; C.A.S.T.
            </a>
            <a href="#ami-join" className="transition-colors hover:text-white">
              Join AMI
            </a>

            {openMenu === 'departments' ? (
              <div className="absolute top-full left-1/2 mt-2.5 grid w-[440px] -translate-x-1/2 grid-cols-2 gap-1 rounded-2xl border border-violet-200/15 bg-[#110e1a]/95 p-2 shadow-2xl backdrop-blur-xl">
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
                  onClick={() => setOpenMenu(null)}
                  className="block w-full rounded-xl bg-violet-400/20 px-3 py-2 text-left text-xs font-semibold text-violet-200"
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
            <a
              href="https://discord.gg/uVWDxAZmjs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-violet-200/15 bg-[#191526]/65 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="flex items-center gap-2 rounded-full border border-violet-200/15 bg-[#191526]/65 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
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

      {/* OFFICIAL MANDATE & AUDITORIUM FEATURE */}
      <section className="relative z-20 mx-auto -mt-12 max-w-[1400px] px-6 pt-16 pb-20 sm:px-12">
        <div className="grid gap-10 border-b border-violet-200/10 pb-12 lg:grid-cols-[1fr_1.45fr] lg:items-start">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Archangel Medical Institute
            </h2>
            <p className="mt-3 text-xs text-violet-300/80">
              Official Medical Department of Site-416
            </p>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-white/75">
            <p>
              The <strong className="text-white">Archangel Medical Institute (AMI)</strong> is the
              official department handling all medical issues that arise across Site-416. From
              anomalous trauma to violent or accidental injuries, AMI personnel are prepared in the
              face of deadly emergencies and work tirelessly to ensure the best possible outcome no
              matter the injury.
            </p>
            <p>
              Alongside three core civilian divisions and a dedicated combative medical branch, AMI
              supports additional requestable medical sub-specialties tailored to the evolving
              clinical needs of Site-416.
            </p>
          </div>
        </div>

        {/* Full-Width Auditorium Showcase */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#100d18]">
          <img
            src="./images/ami-auditorium.jpg"
            alt="Archangel Medical Institute Briefing Auditorium"
            width={1024}
            height={422}
            loading="lazy"
            className="w-full object-cover"
          />
        </div>
      </section>

      {/* THREE CIVILIAN DIVISIONS */}
      <section id="ami-divisions" className="mx-auto max-w-[1400px] px-6 py-16 sm:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-violet-200/10 pb-8 md:flex-row md:items-end">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Civilian Divisions
          </h2>
          <p className="text-xs text-white/55">
            Plus requestable medical sub-specialties across Site-416
          </p>
        </div>

        <div className="divide-y divide-white/10">
          {CIVILIAN_DIVISIONS.map((div) => (
            <div
              key={div.num}
              className="grid gap-6 py-9 lg:grid-cols-[70px_280px_1fr] lg:items-start"
            >
              <span className="text-2xl font-extrabold text-violet-300/75 tabular-nums">
                {div.num}
              </span>
              <div>
                <h3 className="text-xl font-bold text-white">{div.name}</h3>
                <p className="mt-1 text-xs font-medium text-violet-300/75">{div.subtitle}</p>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-white/75">
                <p>{div.summary}</p>
                <p className="text-xs text-white/55">{div.duties}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COMBATIVE DIVISION: THE SENTINELS & C.A.S.T. */}
      <section
        id="ami-sentinels"
        className="mx-auto max-w-[1400px] border-t border-violet-200/10 px-6 py-20 sm:px-12"
      >
        <div className="grid gap-12 lg:grid-cols-[1.25fr_360px] lg:items-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                The Sentinels &amp; C.A.S.T.
              </h2>
              <p className="mt-2 text-xs text-sky-300/80">
                AMI Combative Medical &amp; Asset Security Branch
              </p>
            </div>

            <div className="space-y-6">
              <div className="border-l-2 border-sky-400/60 pl-5 space-y-2">
                <h3 className="text-lg font-bold text-white">Sentinels</h3>
                <p className="text-sm leading-relaxed text-white/75">
                  Tasked with frontline combat medical assistance for Mobile Task Forces and the
                  safeguarding of all AMI personnel and property. Sentinels are trained in both
                  security and advanced combat medicine so emergency care reaches even the
                  frontlines, patrolling and assisting other Foundation departments with critical
                  thinking and field first aid.
                </p>
              </div>

              <div className="border-l-2 border-violet-400/60 pl-5 space-y-2">
                <h3 className="text-lg font-bold text-white">
                  C.A.S.T. (Critical Asset Security Team)
                </h3>
                <p className="text-sm leading-relaxed text-white/75">
                  The elite protective unit within the Sentinels dedicated to shielding AMI
                  high-value personnel and critical patients during high-threat incidents across
                  Site-416.
                </p>
              </div>
            </div>
          </div>

          {/* Official Sentinels Recruitment Poster */}
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0c16] shadow-2xl">
            <img
              src="./images/ami-sentinels-poster.jpg"
              alt="Archangel Medical Institute Sentinels Poster"
              width={724}
              height={1024}
              loading="lazy"
              className="w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* JOIN AMI FOOTER */}
      <footer
        id="ami-join"
        className="mx-auto max-w-[1400px] border-t border-violet-200/10 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">Join AMI</h2>
            <p className="mt-3 text-sm text-white/65">
              All division applications (General Practitioner, Surgeon, Psychiatrist, and Sentinels)
              are handled directly inside the official AMI Discord server.
            </p>
            <a
              href="https://discord.gg/uVWDxAZmjs"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Join AMI Discord
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            <div className="border-l-2 border-violet-400/50 pl-4">
              <p className="text-sm font-bold text-white">Age 13+</p>
              <p className="mt-1 text-xs text-white/60">Minimum age requirement to apply</p>
            </div>
            <div className="border-l-2 border-violet-400/50 pl-4">
              <p className="text-sm font-bold text-white">Site-416 Standing</p>
              <p className="mt-1 text-xs text-white/60">
                Maintain a positive reputation within Site-416
              </p>
            </div>
            <div className="border-l-2 border-violet-400/50 pl-4">
              <p className="text-sm font-bold text-white">Clinical Readiness</p>
              <p className="mt-1 text-xs text-white/60">
                Willingness to learn clinical techniques and medical knowledge
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
