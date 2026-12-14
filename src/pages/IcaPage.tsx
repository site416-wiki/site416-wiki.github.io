import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, ExternalLink, Search } from 'lucide-react';
import colData from '../data/col-structured.json';
import { usePageFlip } from '../components/DiagonalTransition';

interface ColStatute {
  id: string;
  heading: string;
  paragraphs: string[];
}

interface ColAct {
  id: string;
  title: string;
  shortTitle: string;
  statutes: ColStatute[];
}

interface RankRow {
  rank: string;
  bracket: 'HC' | 'HR' | 'MR' | 'LR';
  cap: string;
  clearance: string;
  authority: string;
}

const ACTS = colData as ColAct[];

const ICA_RANKS: RankRow[] = [
  { rank: 'Director of Internal Compliance', bracket: 'HC', cap: '1', clearance: 'P L-5 | I L-5', authority: 'None' },
  { rank: 'Assistant Director of Internal Compliance', bracket: 'HC', cap: '1', clearance: 'P L-5 | I L-5', authority: 'None' },
  { rank: 'Sectoral Chief', bracket: 'HC', cap: '2', clearance: 'P L-5 | I L-5', authority: 'None' },
  { rank: 'Branch Controller', bracket: 'HR', cap: '1', clearance: 'P L-5 | I L-5', authority: 'AL-4' },
  { rank: 'Branch Deputy', bracket: 'HR', cap: '1', clearance: 'P L-5 | Conditional I', authority: 'AL-4' },
  { rank: 'Chief Inspector', bracket: 'HR', cap: '2', clearance: 'P L-5 | Conditional I', authority: 'AL-3' },
  { rank: 'Supervisory Inspector', bracket: 'MR', cap: '4', clearance: 'P L-4 | Conditional I', authority: 'AL-3' },
  { rank: 'General Inspector', bracket: 'MR', cap: '8', clearance: 'P L-4 | I L-4', authority: 'AL-3' },
  { rank: 'Auxiliary Inspector', bracket: 'MR', cap: '12', clearance: 'P L-4 | I L-4', authority: 'AL-2' },
  { rank: 'Specialized Agent', bracket: 'LR', cap: '#', clearance: 'P L-4 | I L-4', authority: 'AL-2' },
  { rank: 'Field Agent', bracket: 'LR', cap: '#', clearance: 'P L-4 | I L-4', authority: 'AL-1' },
  { rank: 'Intern', bracket: 'LR', cap: '#', clearance: 'P L-4 | Restricted I', authority: 'AL-1' },
];

const COTA_RANKS: RankRow[] = [
  { rank: 'Tribunal Legislator', bracket: 'HC', cap: '1', clearance: 'P L-5 | I L-5', authority: 'AL-4' },
  { rank: 'Judge', bracket: 'HR', cap: '3', clearance: 'P L-4 | Conditional I', authority: 'AL-4' },
  { rank: 'Prosecution Officer', bracket: 'MR', cap: '6', clearance: 'P L-4 | I L-4', authority: 'AL-3' },
  { rank: 'Senior Defence Attorney', bracket: 'MR', cap: '6', clearance: 'P L-4 | I L-4', authority: 'AL-3' },
  { rank: 'Prosecution Agent', bracket: 'LR', cap: '#', clearance: 'P L-4 | Restricted I', authority: 'AL-2' },
  { rank: 'Defence Attorney', bracket: 'LR', cap: '#', clearance: 'P L-4 | Restricted I', authority: 'AL-2' },
];

const BETA1_RANKS: RankRow[] = [
  { rank: 'Field Chief', bracket: 'HC', cap: '1', clearance: 'P L-5 | I L-5', authority: 'AL-5' },
  { rank: 'Field Major', bracket: 'HC', cap: '1', clearance: 'P L-5 | I L-5', authority: 'AL-5' },
  { rank: 'Field Captain', bracket: 'HC', cap: '2', clearance: 'P L-5 | I L-5', authority: 'AL-5' },
  { rank: 'Brigadier', bracket: 'HR', cap: '2', clearance: 'P L-5 | Conditional I', authority: 'AL-4' },
  { rank: 'Lieutenant', bracket: 'HR', cap: '2', clearance: 'P L-4 | I L-4', authority: 'AL-4' },
  { rank: 'Officer', bracket: 'HR', cap: '3', clearance: 'P L-4 | I L-4', authority: 'AL-3' },
  { rank: 'Warrant Officer', bracket: 'MR', cap: '4', clearance: 'P L-4 | I L-4', authority: 'AL-3' },
  { rank: 'Sergeant', bracket: 'MR', cap: '8', clearance: 'P L-4 | I L-4', authority: 'AL-3' },
  { rank: 'Corporal', bracket: 'MR', cap: '12', clearance: 'P L-4 | I L-4', authority: 'AL-2' },
  { rank: 'Specialist', bracket: 'LR', cap: '#', clearance: 'P L-4 | I L-4', authority: 'AL-2' },
  { rank: 'Operative', bracket: 'LR', cap: '#', clearance: 'P L-4 | I L-4', authority: 'AL-2' },
  { rank: 'Recruit', bracket: 'LR', cap: '#', clearance: 'P L-4 | Restricted I', authority: 'AL-1' },
];

const TRIBUNAL_STEPS = [
  '01. Crime Report',
  '02. Formal Investigation',
  '03. Detainment',
  '04. Interrogation',
  '05. Trial Request',
  '06. Trial Proceeding',
  '07. Sentencing',
];

const GALLERY = [
  {
    img: './images/ica-hero-clean.jpg',
    title: 'Internal Security Enforcement',
    meta: 'ICA Mainforce operatives stationed inside Site-416',
  },
  {
    img: './images/ica-agents.jpg',
    title: 'CoTA & ICA Personnel',
    meta: 'Prosecution Agents and Auxiliary Inspectors coordinating case files',
  },
  {
    img: './images/ica-beta1.jpg',
    title: 'Beta-1 “Cauterizers” Squad',
    meta: 'Combative counter-intelligence and high-power tactical support unit',
  },
];

function highlightText(text: string, query: string) {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="rounded bg-red-500/35 px-0.5 text-red-100">
        {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

function RankTable({
  rows,
  authorityHeader,
}: {
  rows: RankRow[];
  authorityHeader: string;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-xs">
        <thead className="border-b border-white/10 text-[11px] text-white/45 uppercase">
          <tr>
            <th className="py-3 pr-4">Rank</th>
            <th className="py-3 pr-4">Bracket</th>
            <th className="py-3 pr-4">Cap</th>
            <th className="py-3 pr-4">Clearance</th>
            <th className="py-3">{authorityHeader}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {rows.map((r) => (
            <tr key={r.rank} className="hover:bg-white/[0.02]">
              <td className="py-3 pr-4 font-medium text-white">{r.rank}</td>
              <td className="py-3 pr-4">
                <span
                  className={
                    r.bracket === 'HC'
                      ? 'font-semibold text-red-400'
                      : r.bracket === 'HR'
                        ? 'font-semibold text-amber-300'
                        : r.bracket === 'MR'
                          ? 'text-sky-300'
                          : 'text-white/60'
                  }
                >
                  {r.bracket}
                </span>
              </td>
              <td className="py-3 pr-4 tabular-nums text-white/75">{r.cap}</td>
              <td className="py-3 pr-4 text-white/75">{r.clearance}</td>
              <td className="py-3 tabular-nums text-white/70">{r.authority}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function IcaPage() {
  const { flipTo } = usePageFlip();
  const [openMenu, setOpenMenu] = useState<'departments' | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right'>('right');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedStatutes, setExpandedStatutes] = useState<Record<string, boolean>>({});
  const [rankTab, setRankTab] = useState<'ica' | 'beta1'>('ica');

  useEffect(() => {
    document.title = 'Internal Compliance Authority | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = './images/ica-logo.png';
    window.scrollTo(0, 0);
  }, []);

  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  useEffect(() => {
    const updatePill = () => {
      const btn = tabRefs.current[activeIdx];
      if (btn && tabListRef.current) {
        setPillStyle({ left: btn.offsetLeft, width: btn.offsetWidth });
      }
    };
    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [activeIdx]);

  const handleSelectAct = (idx: number) => {
    if (idx === activeIdx) return;
    setSwipeDir(idx > activeIdx ? 'right' : 'left');
    setActiveIdx(idx);
  };

  const toggleStatute = (key: string) => {
    setExpandedStatutes((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!trimmedQuery) return null;
    const matches: { act: ColAct; statute: ColStatute }[] = [];
    for (const act of ACTS) {
      for (const st of act.statutes) {
        if (
          act.title.toLowerCase().includes(trimmedQuery) ||
          st.heading.toLowerCase().includes(trimmedQuery) ||
          st.paragraphs.some((p) => p.toLowerCase().includes(trimmedQuery))
        ) {
          matches.push({ act, statute: st });
        }
      }
    }
    return matches;
  }, [trimmedQuery]);

  const activeAct = ACTS[activeIdx];

  return (
    <div id="top" className="min-h-screen bg-[#0a0708] text-white">
      {/* FULL-BLEED CRIMSON FORENSIC HERO */}
      <section className="relative h-screen min-h-[700px] w-full overflow-hidden">
        <img
          src="./images/ica-hero-clean.jpg"
          alt="Internal Compliance Authority Operatives"
          width={1024}
          height={674}
          className="absolute inset-0 h-full w-full scale-[1.09] -translate-x-[4%] object-cover object-center [filter:brightness(0.68)_contrast(1.12)_saturate(1.08)]"
        />

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b0607]/85 via-transparent to-[#0a0708]"
          aria-hidden="true"
        />

        {/* Monumental Display Title BEHIND Operatives' Heads */}
        <div
          className="pointer-events-none absolute inset-x-0 top-[15%] z-10 flex flex-col items-center px-4 text-center select-none"
          aria-hidden="true"
        >
          <h1 className="font-sans text-[clamp(110px,24vw,340px)] font-extrabold leading-[0.84] tracking-[0.04em] bg-gradient-to-b from-red-100/90 via-red-200/55 to-red-500/15 bg-clip-text text-transparent">
            ICA
          </h1>
        </div>

        {/* Layer 3: Foreground ICA Operatives Rising IN FRONT OF Display Title */}
        <img
          src="./images/ica-foreground.png"
          alt=""
          width={1024}
          height={674}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full scale-[1.09] -translate-x-[4%] object-cover object-center [filter:brightness(0.68)_contrast(1.12)_saturate(1.08)]"
        />

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-44 bg-gradient-to-t from-[#0a0708] via-[#0a0708]/65 to-transparent"
          aria-hidden="true"
        />

        {/* Motto */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-10 z-30 flex flex-col items-center px-4 text-center select-none"
          aria-hidden="true"
        >
          <p
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
            className="text-xl italic tracking-wide text-red-100/90 sm:text-2xl"
          >
            “Audacibus annue coeptis”
          </p>
          <p className="mt-1 text-xs tracking-[0.2em] text-white/60 uppercase">
            Look with favor upon a bold beginning
          </p>
        </div>

        {/* FLOATING CRIMSON-TINTED GLASS PILL NAVBAR */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="./images/ica-logo.png"
              alt="Internal Compliance Authority Official Logo"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Internal Compliance Authority
            </span>
          </a>

          <nav
            aria-label="ICA Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-red-200/15 bg-[#241215]/60 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'departments' ? null : 'departments')}
              className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Departments
              <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </button>
            <a href="#ica-divisions" className="transition-colors hover:text-white">
              Divisions
            </a>
            <a href="#ica-cota" className="transition-colors hover:text-white">
              CoTA
            </a>
            <a href="#ica-law" className="transition-colors hover:text-white">
              Code of Law
            </a>
            <a href="#ica-join" className="transition-colors hover:text-white">
              How to Join
            </a>

            {openMenu === 'departments' ? (
              <div className="absolute top-full left-1/2 mt-2.5 grid w-[440px] -translate-x-1/2 grid-cols-2 gap-1 rounded-2xl border border-red-200/15 bg-[#160c0e]/95 p-2 shadow-2xl backdrop-blur-xl">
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
                  onClick={() => setOpenMenu(null)}
                  className="block w-full rounded-xl bg-red-500/15 px-3 py-2 text-left text-xs font-semibold text-red-200"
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
              href="https://discord.gg/RkEmM6eZtG"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-red-200/15 bg-[#241215]/60 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="flex items-center gap-2 rounded-full border border-red-200/15 bg-[#241215]/60 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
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

      {/* OFFICIAL ICA MANDATE & PHOTO SHOWCASE */}
      <section className="mx-auto max-w-[1400px] px-6 py-20 sm:px-12">
        <div className="grid gap-10 border-b border-red-200/10 pb-12 lg:grid-cols-[1fr_1.45fr] lg:items-start">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Internal Compliance Authority
            </h2>
            <p className="mt-3 text-xs text-red-300/75">
              Internal documentation | Standards &amp; Policy Outline
            </p>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-white/75">
            <blockquote className="border-l-2 border-red-500/60 pl-5 text-base text-white/90">
              “The Internal Compliance Authority is the primary law enforcement and judicial affairs
              body throughout the Foundation. Employees are tasked with enforcing the law, ensuring
              compliance with Foundation mandates, and handling internal security.”
            </blockquote>
            <p>
              The Internal Compliance Authority is not tasked with handling the anomalous, nor the
              unethical. Instead,{' '}
              <strong className="text-white">
                the Internal Compliance Authority is entrusted with upholding compliance to
                Foundation mandates
              </strong>
              , be that by enforcing Code of Law, investigating personnel, or gathering intelligence
              pertaining to long-standing cases.
            </p>
            <p>
              To upkeep a reputation of exemplary adherence to policy, all those interested in
              joining the Internal Compliance Authority are to undergo rigorous background checks,
              an aptitude test, and an application or pipeline for the respective division. The
              Internal Compliance Authority operates across all Foundation sites, with its primary
              branch office stationed within Site-416.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {GALLERY.map((item) => (
            <article key={item.title} className="group">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#150c0e]">
                <img
                  src={item.img}
                  alt={item.title}
                  width={1024}
                  height={674}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-white/60">{item.meta}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ICA DIVISIONS: MAINFORCE & BETA-1 "CAUTERIZERS" + RANK STRUCTURES */}
      <section id="ica-divisions" className="mx-auto max-w-[1400px] space-y-14 px-6 py-16 sm:px-12">
        <div className="border-b border-red-200/10 pb-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            ICA Divisions &amp; Rank Structure
          </h2>
        </div>

        <div className="divide-y divide-white/10">
          {/* ICA Mainforce */}
          <div className="grid gap-6 py-8 lg:grid-cols-[110px_280px_1fr] lg:items-center">
            <img
              src="./images/ica-logo.png"
              alt="Internal Compliance Authority Mainforce Logo"
              width={76}
              height={76}
              className="h-18 w-18 object-contain"
            />
            <div>
              <h3 className="text-xl font-bold text-white">Internal Compliance Authority</h3>
              <p className="mt-1 text-xs font-medium text-red-300/75">Mainforce</p>
            </div>
            <div className="space-y-2 text-sm leading-relaxed text-white/75">
              <p>
                The largest division, the main force of agents are generally referred to by the same
                name as the department. These agents are semi-combative, and are tasked with
                discovering, stopping, and documenting violations of the Code of Law.
              </p>
              <p className="text-xs text-white/50">
                Entry: Pass the Internal Compliance Authority Aptitude Test (ICAAT) and complete the
                Mainforce application.
              </p>
            </div>
          </div>

          {/* Beta-1 "Cauterizers" */}
          <div className="grid gap-6 py-8 lg:grid-cols-[110px_280px_1fr] lg:items-center">
            <img
              src="./images/beta1-logo.png"
              alt="Beta-1 Cauterizers Official Logo"
              width={76}
              height={76}
              className="h-18 w-18 object-contain"
            />
            <div>
              <h3 className="text-xl font-bold text-white">Beta-1 “Cauterizers”</h3>
              <p className="mt-1 text-xs font-medium text-red-300/75">
                Combative Counter-Intelligence
              </p>
            </div>
            <div className="space-y-2 text-sm leading-relaxed text-white/75">
              <p>
                Beta-1 “Cauterizers” is the combative force of the ICA. Instead of acting as typical
                guards, these operatives specialize in counter-intelligence and high-power
                assistance to the ICA Mainforce when tensions run high to ensure the safest possible
                outcome.
              </p>
              <p>
                Led by the <strong className="text-white">Field Chief</strong> and closely supported
                by the <strong className="text-white">Field Major</strong>. Joining requires passing
                a rigorous multi-phase pipeline assessing combative skill, critical thinking, and
                Site-416 knowledge (announced in the main Site-416 Discord server).
              </p>
            </div>
          </div>
        </div>

        {/* Switchable ICA Mainforce & Beta-1 Rank Tables */}
        <div className="space-y-5 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-lg font-bold text-white">Rank Hierarchy &amp; Clearances</h3>
            <div className="inline-flex rounded-full border border-red-200/15 bg-white/[0.03] p-1">
              <button
                type="button"
                onClick={() => setRankTab('ica')}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  rankTab === 'ica' ? 'bg-red-500 text-white' : 'text-white/65 hover:text-white'
                }`}
              >
                ICA Mainforce (12)
              </button>
              <button
                type="button"
                onClick={() => setRankTab('beta1')}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  rankTab === 'beta1' ? 'bg-red-500 text-white' : 'text-white/65 hover:text-white'
                }`}
              >
                Beta-1 “Cauterizers” (12)
              </button>
            </div>
          </div>

          {rankTab === 'ica' ? (
            <RankTable rows={ICA_RANKS} authorityHeader="Overridden By" />
          ) : (
            <RankTable rows={BETA1_RANKS} authorityHeader="Authority" />
          )}
        </div>
      </section>

      {/* DEDICATED INDEPENDENT SECTION: COUNCIL OF TRIBUNAL AFFAIRS (CoTA) */}
      <section
        id="ica-cota"
        className="mx-auto max-w-[1400px] space-y-12 border-t border-amber-200/15 px-6 py-20 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[200px_1fr] lg:items-start">
          <div className="flex flex-col items-start gap-4">
            <img
              src="./images/cota-logo.png"
              alt="Council of Tribunal Affairs Official Seal"
              width={128}
              height={128}
              className="h-32 w-32 object-contain"
            />
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white">
                Council of Tribunal Affairs
              </h2>
              <p className="mt-1 text-xs font-medium text-amber-300/80">
                Justitia · Veritas · Tribunal
              </p>
            </div>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-white/75">
            <p className="border-l-2 border-amber-400/60 pl-5 text-white/90">
              The Internal Compliance Authority and the Council of Tribunal Affairs operate
              separately, though they work together in many ways. As such, employees are not
              permitted to join both ICA and CoTA; this can however be waived by a Sectoral Chief+.
            </p>
            <p>
              Whilst operating independently, the Council of Tribunal Affairs is where cases go
              after being reported. Once a crime has been found and the culprit apprehended, it is
              their responsibility to see it into a courtroom before a judge to decide. It bears the
              responsibility of providing legal advice, legal counsel and prosecution, and{' '}
              <strong className="text-white">
                it is the only entity that may sentence violators of Foundation Law on Foundation
                grounds.
              </strong>
            </p>
            <p>
              The <strong className="text-white">Tribunal Legislator</strong> is in charge of the
              Council of Tribunal Affairs, directly tied in with the ICA Directorate with executive
              powers. Passing the ICA Aptitude Test enables applicants to apply for CoTA with a
              choice between <strong className="text-white">prosecution</strong> or{' '}
              <strong className="text-white">defence</strong> (changeable later in coordination with
              the Tribunal Legislator).
            </p>
          </div>
        </div>

        {/* 7-Stage Tribunal Process */}
        <div>
          <h3 className="border-b border-white/10 pb-3 text-sm font-semibold text-white/85">
            The Tribunal Process
          </h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
            {TRIBUNAL_STEPS.map((step) => (
              <div key={step} className="border-l-2 border-amber-400/50 py-1 pl-3">
                <p className="text-xs font-semibold text-white/85">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CoTA Rank Table */}
        <div>
          <h3 className="border-b border-white/10 pb-3 text-sm font-semibold text-white/85">
            CoTA Rank Structure (6 Ranks)
          </h3>
          <div className="mt-2">
            <RankTable rows={COTA_RANKS} authorityHeader="Authority Level" />
          </div>
        </div>
      </section>

      {/* CODE OF LAW: SEARCHABLE + HIGHLIGHTED + SWIPEABLE + COLLAPSIBLE */}
      <section id="ica-law" className="mx-auto max-w-[1400px] border-t border-white/10 px-6 py-16 sm:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-red-200/10 pb-8 md:flex-row md:items-end">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Code of Law (Acts 1 to 13)
          </h2>

          <div className="relative w-full md:w-80">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-white/45"
              aria-hidden="true"
            />
            <label htmlFor="col-search" className="sr-only">
              Search Code of Law acts and statutes
            </label>
            <input
              id="col-search"
              type="search"
              autoComplete="off"
              spellCheck={false}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search statutes, crimes, tribunal…"
              className="w-full rounded-full border border-red-200/15 bg-white/[0.04] py-2.5 pr-4 pl-10 text-xs text-white placeholder:text-white/40 focus:border-red-400/50 focus:outline-none"
            />
          </div>
        </div>

        {!trimmedQuery ? (
          <div className="mt-6 overflow-x-auto pb-2">
            <div
              ref={tabListRef}
              role="tablist"
              aria-label="Code of Law Acts"
              className="relative inline-flex items-center gap-1 rounded-full border border-red-200/10 bg-white/[0.03] p-1"
            >
              <span
                aria-hidden="true"
                style={{
                  transform: `translateX(${pillStyle.left - 4}px)`,
                  width: `${pillStyle.width}px`,
                }}
                className="pointer-events-none absolute top-1 bottom-1 left-1 rounded-full bg-red-500 transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />

              {ACTS.map((act, idx) => {
                const selected = idx === activeIdx;
                return (
                  <button
                    key={act.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSelectAct(idx)}
                    className={`relative z-10 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none ${
                      selected ? 'text-white' : 'text-white/65 hover:text-white'
                    }`}
                  >
                    Act {act.id}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {searchResults ? (
          <div className="mt-8 space-y-4">
            <p className="text-xs text-white/55 tabular-nums">
              {searchResults.length} matching statutes for “{searchQuery}”
            </p>
            {searchResults.length === 0 ? (
              <p className="py-10 text-sm text-white/50">No statutes matched “{searchQuery}”.</p>
            ) : (
              <div className="divide-y divide-white/10">
                {searchResults.map(({ act, statute }) => (
                  <div key={`${act.id}-${statute.id}`} className="py-5 space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-[11px] font-semibold text-red-400 uppercase">
                        Act {act.id}
                      </span>
                      <h3 className="text-sm font-bold text-white">
                        {highlightText(statute.heading, searchQuery)}
                      </h3>
                    </div>
                    {statute.paragraphs.map((p, i) => (
                      <p key={i} className="max-w-4xl text-sm leading-relaxed text-white/70">
                        {highlightText(p, searchQuery)}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div
            key={activeAct.id}
            className={`mt-8 overflow-hidden ${
              swipeDir === 'right' ? 'animate-swipe-right' : 'animate-swipe-left'
            }`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4">
              <h3 className="text-2xl font-bold text-white">{activeAct.title}</h3>
              <span className="text-xs text-white/45 tabular-nums">
                {activeAct.statutes.length} statutes
              </span>
            </div>

            <div className="divide-y divide-white/10">
              {activeAct.statutes.map((st) => {
                const key = `${activeAct.id}-${st.id}`;
                const isOpen = !!expandedStatutes[key];
                return (
                  <div key={key}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleStatute(key)}
                      className="flex w-full items-center gap-3 py-4 text-left transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                    >
                      <ChevronRight
                        className={`h-4 w-4 shrink-0 text-red-400/70 transition-transform duration-200 ${
                          isOpen ? 'rotate-90 text-red-300' : ''
                        }`}
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold text-white">{st.heading}</span>
                    </button>
                    {isOpen ? (
                      <div className="space-y-2.5 pb-5 pl-7 pr-4">
                        {st.paragraphs.map((p, i) => (
                          <p key={i} className="max-w-4xl text-sm leading-relaxed text-white/70">
                            {p}
                          </p>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* HOW TO JOIN FOOTER */}
      <footer
        id="ica-join"
        className="mx-auto max-w-[1400px] border-t border-red-200/10 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">How to Join</h2>
            <p className="mt-3 text-sm text-white/60">
              Join the official ICA Discord server for aptitude testing, applications, and pipeline
              schedules.
            </p>
            <a
              href="https://discord.gg/RkEmM6eZtG"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Join ICA Discord
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div className="border-l-2 border-red-500/50 pl-5">
              <h3 className="text-sm font-bold text-white">ICA Mainforce &amp; CoTA</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/70">
                Pass the Internal Compliance Authority Aptitude Test (ICAAT) and complete the
                division-specific application (CoTA offers prosecution or defence). Employees cannot
                hold both ICA and CoTA without a Sectoral Chief+ waiver.
              </p>
            </div>
            <div className="border-l-2 border-red-500/50 pl-5">
              <h3 className="text-sm font-bold text-white">Beta-1 “Cauterizers”</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/70">
                Complete the multi-phase combative, critical thinking, and Site-416 knowledge
                pipeline (announced in the main Site-416 Discord server).
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
