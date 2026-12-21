import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronRight, ExternalLink, Search } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { CORE_DEPARTMENTS } from '../components/DepartmentsDropdown';
import { SubfactionsMenu } from '../components/SubfactionsMenu';
import mopData from '../data/manual-of-operations.json';

interface MopSubsection {
  id: string;
  heading: string;
  entries: string[];
}

interface DocSection {
  id: string;
  roman?: string;
  shortTitle: string;
  title: string;
  subsections: MopSubsection[];
}

const MOP_SECTIONS = mopData as DocSection[];

function highlightQuery(text: string, query: string) {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="rounded bg-white/25 px-0.5 text-white">
        {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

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
    heading: 'Administration & Oversight',
    items: [
      {
        path: '/ec',
        name: 'Ethics Committee',
        logo: '/images/ec-logo.png',
        accent: 'text-white',
        summary: 'Absolute authority on ethical oversight, accountability, MTF Omega-1, and the Foreign Affairs Division.',
      },
      {
        path: '/ica',
        name: 'Internal Compliance Authority',
        logo: '/images/ica-logo.png',
        accent: 'text-red-300',
        summary: 'Primary law enforcement and judicial affairs body enforcing the Code of Law alongside CoTA and Beta-1.',
      },
      {
        path: '/nrc',
        name: 'Nordic Regional Command',
        logo: '/images/nrc-logo.png',
        accent: 'text-[#8cd8c7]',
        summary: 'Primary executive administrative body overseeing Svalbard and Site-416 across AEED, FID, HRD, and SOD.',
      },
      {
        path: '/oota',
        name: 'Office of The Administrator',
        logo: '/images/tf416-logo.png',
        accent: 'text-white/90',
        summary: 'Apex Foundation governance protected by Task Force 416. Heavily redacted public dossier.',
      },
      {
        path: '/raisa',
        name: 'RAISA',
        logo: '/images/raisa-logo.png',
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
        logo: '/images/ssf-logo.png',
        accent: 'text-blue-300',
        summary: 'Frontline defense force guarding the CDC, LCZ patrols, escorts, CM, HS, BCD, EGD, and Military Police.',
      },
      {
        path: '/ettra',
        name: 'ETTRA',
        logo: '/images/ettra-logo.png',
        accent: 'text-orange-300',
        summary: 'Station 42 “Anchor-5” tactical response authority dissolving major threats across four platoons and five divisions.',
      },
      {
        path: '/mtf/lambda-88',
        name: 'λ-88 “The Bulwark”',
        logo: '/images/l88-logo.png',
        accent: 'text-amber-300',
        summary: 'Mobile Task Force dedicated to Sector 3 checkpoint security and Heavy Containment Zone order.',
      },
      {
        path: '/mtf/zulu-9',
        name: 'Zulu-9 “Pax Praetoriana”',
        logo: '/images/zulu9-logo.png',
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
        logo: '/images/dri-logo.png',
        accent: 'text-emerald-300',
        summary: 'Anomalous study, experimentation, and documentation supported by EIR and the Develon Security Division.',
      },
      {
        path: '/ami',
        name: 'Archangel Medical Institute',
        logo: '/images/ami-logo.png',
        accent: 'text-violet-300',
        summary: 'Site-416 medical authority across General Practice, Surgery, Psychiatry, and combative Sentinels / C.A.S.T.',
      },
      {
        path: '/cdrp',
        name: 'Class-D Reform Programme',
        logo: '/images/cdrp-logo.png',
        accent: 'text-amber-300',
        summary: 'Class-D rehabilitation, TYPE-I through TYPE-IV classification, Correctional Office, and Designation Registry.',
      },
      {
        path: '/et',
        name: 'Engineering & Technical Department',
        logo: '/images/et-logo.png',
        accent: 'text-yellow-300',
        summary: 'In-roleplay facility maintenance, generator repair, containment inspections, and OORP Site-416 map development.',
      },
      {
        path: '/ipb',
        name: 'Internal Press Bureau',
        logo: '/images/ipb-logo.png',
        accent: 'text-[#e85d42]',
        summary: 'Weekly Site-416 newsletter, interviews, event photojournalism, and broadcast coverage.',
      },
    ],
  },
  {
    heading: 'Subfactions',
    items: [
      {
        path: '/subfactions/ambrose',
        name: 'Ambrose Restaurants',
        logo: '/images/ambrose-logo.png',
        accent: 'text-amber-300',
        summary: 'Inter-dimensional anomalous fine-dining chain serving Site-416 across Front of House, Back of House, Security, and External Affairs.',
      },
      {
        path: '/subfactions/angus',
        name: 'ANGUS Corporation',
        logo: '/images/angus-logo.png',
        accent: 'text-red-300',
        summary: 'Aberrant Nutritional Goods & Unusual Sustenance Corporation. Premium Anomalous Proteins, Delivered.',
      },
      {
        path: '/subfactions/asc',
        name: 'Apex Stellar Control',
        logo: '/images/asc-logo.png',
        accent: 'text-purple-300',
        summary: 'NASA and SpaceX remnants partnering with Site-416 to operate the FEVC-01 Reactor Core and study extraterrestrial anomalies.',
      },
      {
        path: '/subfactions/awcy',
        name: 'Are We Cool Yet?',
        logo: '/images/awcy-logo.png',
        accent: 'text-red-400',
        summary: 'Art for Art’s Sake! Anomalous art movement operating Official Anartists, living-painting squadron RENA, and The High Art Council.',
      },
      {
        path: '/subfactions/conas',
        name: 'CONAS',
        logo: '/images/conas-logo.png',
        accent: 'text-sky-300',
        summary: 'Coalition of Nations for Anomalous Security. Sovereign-state benefactor operating ODA, Praetor-1 “Silent Watch,” and L&E.',
      },
      {
        path: '/subfactions/furoshiwa',
        name: 'Furoshiwa Inc.',
        logo: '/images/furoshiwa-logo.png',
        accent: 'text-sky-200',
        summary: 'Antarctic firearms manufacturer supplying the SCP Foundation across Icecore, Clearance, Coldframe, and The Knights of Furo.',
      },
      {
        path: '/subfactions/ungoc',
        name: 'Global Occult Coalition',
        logo: '/images/ungoc-logo.png',
        accent: 'text-blue-300',
        summary: 'Council of 108 Coalition operating PHYSICS, PSYCHE, and PTOLEMY from Ganzir Sector-09 to shield humanity.',
      },
      {
        path: '/subfactions/gcf',
        name: 'Grand Cicada Front',
        logo: '/images/gcf-logo.png',
        accent: 'text-emerald-300',
        summary: 'Private military collective forged after the Aurelian Collapse across Main Force and Cicada External Affairs.',
      },
      {
        path: '/subfactions/iota-4',
        name: 'Iota-4 “Veilrunners”',
        logo: '/images/iota4-logo.png',
        accent: 'text-violet-300',
        summary: '416-Exclusive special operations cult suppression unit hunting para-esoteric threats across the Veil.',
      },
      {
        path: '/subfactions/owl',
        name: 'Order of the White Lotus',
        logo: '/images/owl-logo.png',
        accent: 'text-zinc-200',
        summary: 'Established May 2022 to enlighten humanity across Ground Team, Iron Lotus Battalion, Mortician Wing, and The Masquerade.',
      },
      {
        path: '/subfactions/ross',
        name: 'Ross & Co.',
        logo: '/images/ross-logo.png',
        accent: 'text-[#e5cfa0]',
        summary: 'Advocates of Your Interests. Law firm behind the Veil operating Legal Defense, Security & Compliance Bureau, and The Black Veil.',
      },
      {
        path: '/subfactions/sota',
        name: 'The Sons of The Allfather',
        logo: '/images/sota-logo.png',
        accent: 'text-[#e89b48]',
        summary: 'Norse pagan cult worshipping The Wanderer across Mímisbrunnr, Mjölnir, Children of Loki, and Dragonbane. Valhöll Bíðr.',
      },
      {
        path: '/subfactions/virux',
        name: 'Virux Corporation & Associates',
        logo: '/images/virux-logo.png',
        accent: 'text-cyan-300',
        summary: 'Founded in 1930 to detect, contain, and neutralize Protocol-Resistant-Obfuscation-Parasites (PROPs) across PROPDA, A&AC, and CIF.',
      },
    ],
  },
];

const MOP_TAB_LABELS: Record<string, string> = {
  'section-i': 'I. Intro',
  'section-ii': 'II. Community',
  'section-iii': 'III. In-Game',
  'section-iv': 'IV. Moderation',
  'section-v': 'V. Resources',
  'section-vi': 'VI. Servers',
  'section-vii': 'VII. Management',
  'section-viii': 'VIII. Conclusion',
};

const QUICK_ARCHIVES = [
  { label: 'Code of Ethics', meta: '9 Articles · 119 Subarticles', path: '/ec#charter' },
  { label: 'Code of Law', meta: '13 Acts · 30 Statutes', path: '/ica#ica-law' },
  { label: 'Keycard Clearances (L0 to L5)', meta: 'CTR Tab 7 · Anti-Theft Rules', path: '/raisa#raisa-keycards' },
  { label: 'Class-D Designation Registry', meta: '1,747 Searchable Records', path: '/cdrp#cdrp-registry' },
  { label: 'SSF Handbooks & Commands', meta: '5 Manuals · 17-Slide Drills', path: '/ssf#ssf-handbooks' },
  { label: 'Foreign Affairs Division (FAD)', meta: '14-GoI Public Affairs Database', path: '/ec/fad#fad-database' },
  { label: 'NRC Divisional Handbooks', meta: '5-Tab Executive Reference', path: '/nrc#nrc-handbook' },
  { label: 'Site Directorate (SiD)', meta: 'Election & Directorate Bylaws · Cabinet · Succession', path: '/sid' },
  { label: 'Public Teams & Roleplay Credits', meta: '12 Public Teams · Cumulative Ranks · Item Store', path: '/pa' },
  { label: 'Hitchhiker’s Guide to OCs', meta: 'Submission Rules · Morphs · SCiPnet Format', path: '/oc-guide' },
];

const CORE_PRINCIPLES = [
  {
    title: 'Respect',
    body: 'Treat every member, roleplayer, and staff member with courtesy across Discord and in-game sessions.',
  },
  {
    title: 'Integrity',
    body: 'Follow site regulations in letter and spirit. No exploiting, metagaming, alt accounts, or falsified reports.',
  },
  {
    title: 'Cooperation',
    body: 'Work constructively across departments, subfactions, and staff branches to keep sessions organized.',
  },
];

const MANAGEMENT_TEAM = [
  { name: 'bettieblack', rank: 'Site Ownership', role: 'Management Supervisor', avatar: '/images/staff/bettieblack.png' },
  { name: 'alexlayden30', rank: 'Server Management', role: 'Internal Affairs', avatar: '/images/staff/alexlayden30.png' },
  { name: 'witrecx64', rank: 'Junior Management', role: 'Server Operations', avatar: '/images/staff/witrecx64.png' },
];

const STAFF_DIRECTORS = [
  { name: 'TheGloriousMonarch', role: 'Faction Management', avatar: '/images/staff/thegloriousmonarch.png' },
  { name: 'Batcat_416', role: 'Anomaly Actors', avatar: '/images/staff/batcat_416.png' },
  { name: 'jeffshu3', role: 'O4 Command', avatar: '/images/staff/jeffshu3.png' },
  { name: 'MichaelCool90s', role: 'OC Oversight', avatar: '/images/staff/michaelcool90s.png' },
  { name: 'NukeyTT', role: 'Engineering & Technical', avatar: '/images/staff/nukeytt.png' },
];

const SENIOR_MODS = [
  { name: 'SimplyyIndex', avatar: '/images/staff/simplyyindex.png' },
  { name: 'SukizuFox', avatar: '/images/staff/sukizufox.png' },
  { name: 'Geckoo_416', avatar: '/images/staff/geckoo_416.png' },
  { name: 'StarFireIce29', avatar: '/images/staff/starfireice29.png' },
  { name: 'mineturtle_416', avatar: '/images/staff/mineturtle_416.png' },
];

const STAFF_BRANCHES = [
  { name: 'Management', detail: 'Site Ownership, Senior/Server/Junior Management holding final supervisory authority.' },
  { name: 'Oversight', detail: 'Senior Moderators and Heads of FM, O4 Command, OC Oversight, Anomaly Acting, Lore Writers, and Map Dev.' },
  { name: 'Moderation', detail: 'Server Moderators and Trial Moderators enforcing Site-416 standards across Discord and in-game.' },
  { name: 'Faction Management', detail: 'Executive, Senior, Faction, and Trial Managers overseeing Departments, Subfactions, and the CTR.' },
  { name: 'In-Game Support', detail: 'Senior, Standard, and Trial IGS assisting moderators with morphs and live session support.' },
  { name: 'Specialized Staff', detail: 'O4 Command (events), Anomaly Actors (SCPs), Lore Writers, OC Oversight, and Election Directorate.' },
];

const SERVER_ECOSYSTEM = [
  { name: 'Site-416 Discord', detail: 'Primary community hub subject to all Manual of Operations policies and ticket support.' },
  { name: 'Staff Hub', detail: 'Private coordination server for verified staff and department, subfaction, and gang HRs with SSU mod perms.' },
  { name: 'Public Affairs Server', detail: 'Open roleplay forum and bulletin hub for department notices and regulation updates. No metagaming.' },
  { name: 'Ban Appeals Server', detail: 'Dedicated server where blacklisted members submit formal appeals after their required waiting period.' },
  { name: 'Department Servers', detail: 'Official Foundation department servers owned by Site-416 and governed under full primary moderation.' },
  { name: 'Exclusive 416 Subfactions', detail: 'Subfactions operating exclusively within Site-416, held to the same moderation standards as departments.' },
];

export default function HomePage() {
  const { flipTo } = usePageFlip();
  const [openMenu, setOpenMenu] = useState<'departments' | null>(null);
  const deptMenuRef = useRef<HTMLDivElement>(null);
  const [activeDoc, setActiveDoc] = useState<'mop' | 'ctr'>('mop');
  const [ctrSections, setCtrSections] = useState<DocSection[]>([]);
  const [activeSecIdx, setActiveSecIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right'>('left');
  const [mopQuery, setMopQuery] = useState('');
  const [expandedSubs, setExpandedSubs] = useState<Record<string, boolean>>({});
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (deptMenuRef.current && !deptMenuRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Site-416 Unofficial Wiki';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/ec-official-seal.png';

    let mounted = true;
    import('../data/custom-team-regulations.json').then((mod) => {
      if (mounted) {
        const all = mod.default as DocSection[];
        setCtrSections(all.slice(0, 9));
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const currentSections = activeDoc === 'mop' ? MOP_SECTIONS : ctrSections;

  useLayoutEffect(() => {
    const updatePill = () => {
      const btn = tabRefs.current[activeSecIdx];
      if (btn) {
        setPillStyle({ left: btn.offsetLeft, width: btn.offsetWidth });
      }
    };
    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [activeSecIdx, activeDoc, ctrSections.length]);

  const handleSwitchDoc = (nextDoc: 'mop' | 'ctr') => {
    if (nextDoc === activeDoc) return;
    setActiveDoc(nextDoc);
    setActiveSecIdx(0);
    setMopQuery('');
    setExpandedSubs({});
  };

  const handleSelectSection = (nextIdx: number) => {
    if (nextIdx === activeSecIdx) return;
    setSwipeDir(nextIdx > activeSecIdx ? 'left' : 'right');
    setActiveSecIdx(nextIdx);
  };

  const toggleSub = (id: string) => {
    setExpandedSubs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const mopSearchResults = useMemo(() => {
    const q = mopQuery.trim().toLowerCase();
    if (!q) return null;
    const matches: { sectionTitle: string; sub: MopSubsection }[] = [];
    for (const sec of currentSections) {
      for (const sub of sec.subsections) {
        if (
          sub.heading.toLowerCase().includes(q) ||
          sub.entries.some((e) => e.toLowerCase().includes(q))
        ) {
          matches.push({ sectionTitle: sec.shortTitle, sub });
        }
      }
    }
    return matches;
  }, [mopQuery, currentSections]);

  const activeSection = currentSections[activeSecIdx] ?? currentSections[0];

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
            src="/images/site416-hero.jpg"
            alt="Site-416 Containment Corridor"
            width={960}
            height={540}
            className="h-full w-full object-cover object-center [filter:brightness(0.72)_contrast(1.08)]"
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
              src="/images/ec-official-seal.png"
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
            <div ref={deptMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'departments' ? null : 'departments')}
                className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                Departments
                <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </button>

              {openMenu === 'departments' ? (
                <div className="absolute top-full left-1/2 mt-2.5 grid w-[490px] max-w-[92vw] -translate-x-1/2 grid-cols-2 gap-1 rounded-2xl border border-white/15 bg-[#101218]/95 p-2.5 shadow-2xl backdrop-blur-xl">
                  {CORE_DEPARTMENTS.map((dept) => {
                  const isActive = dept.path === '/';
                  return (
                    <button
                      key={dept.path}
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        if (!isActive) flipTo(dept.path);
                      }}
                      className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs transition-colors ${
                        isActive ? dept.activeClass : dept.colorClass
                      }`}
                    >
                      <img
                        src={dept.logo}
                        alt=""
                        width={20}
                        height={20}
                        className="h-5 w-5 shrink-0 rounded-sm object-contain"
                      />
                      <span className="truncate">{dept.label}</span>
                    </button>
                  );
                })}
                </div>
              ) : null}
            </div>
            <SubfactionsMenu onOpen={() => setOpenMenu(null)} />
            <a href="#site-overview" className="transition-colors hover:text-white">
              Overview
            </a>
            <a href="#site-directory" className="transition-colors hover:text-white">
              Directory
            </a>
            <a href="#site-manual" className="transition-colors hover:text-white">
              Manual
            </a>
            <a href="#site-archives" className="transition-colors hover:text-white">
              Archives
            </a>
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
              Site-416
            </h1>
          </div>
          <div className="space-y-4 text-[15px] leading-relaxed text-white/78 lg:col-span-7">
            <p>
              Whether you are joining <strong className="text-white">Site-416</strong> for the first
              time or are a long-standing member of the community, this hub brings together the
              departments, handbooks, and operational standards that keep the server organized,
              fair, secure, and enjoyable for everyone.
            </p>
            <p>
              Founded upon <strong className="text-white">Respect</strong>,{' '}
              <strong className="text-white">Integrity</strong>, and{' '}
              <strong className="text-white">Cooperation</strong>, Site-416 spans fourteen active
              Foundation departments, specialized task forces, research institutes, and oversight
              bodies. Browse any department below or search the Manual of Operations.
            </p>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 1B: SITE-416 PRINCIPLES & LEADERSHIP ROSTER
      ================================================================== */}
      <section
        id="site-governance"
        className="border-t border-white/10 bg-[#090b0f] py-24 md:py-28"
      >
        <div className="mx-auto max-w-[1280px] space-y-20 px-6 sm:px-12">
          {/* Core Principles */}
          <div>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Core Principles
              </h2>
              <div className="flex flex-wrap items-center gap-5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => flipTo('/sid')}
                  className="inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-white"
                >
                  Site Directorate (SiD)
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => flipTo('/oc-guide')}
                  className="inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-white"
                >
                  OC Creation Guide
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <a
                  href="https://discord.gg/WeQjnq6GgZ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white/60 transition-colors hover:text-white"
                >
                  Ban Appeals Server
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 border-y border-white/10 py-8 md:grid-cols-3">
              {CORE_PRINCIPLES.map((p) => (
                <div key={p.title} className="border-l-2 border-white/20 pl-5">
                  <h3 className="text-base font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{p.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Site-416 Leadership & Directors Roster (3-Tier Editorial Hierarchy) */}
          <div className="space-y-10">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Management &amp; Directors
            </h2>

            {/* Tier 1: Site Management (3-column) */}
            <div>
              <div className="mb-4 text-xs font-semibold tracking-[0.16em] text-white/45 uppercase">
                Site Management
              </div>
              <div className="grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
                {MANAGEMENT_TEAM.map((m) => (
                  <div
                    key={m.name}
                    className="flex items-center gap-4 px-5 py-5 transition-colors hover:bg-white/[0.025]"
                  >
                    <img
                      src={m.avatar}
                      alt={m.name}
                      width={52}
                      height={52}
                      loading="lazy"
                      className="h-13 w-13 shrink-0 rounded-full bg-white/5 object-cover ring-1 ring-white/20"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-base font-semibold text-white">{m.name}</div>
                      <div className="truncate text-xs font-medium text-white/80">{m.rank}</div>
                      <div className="truncate text-xs text-white/45">{m.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tier 2: Staff Directors (5-column, zero orphans) */}
            <div>
              <div className="mb-4 text-xs font-semibold tracking-[0.16em] text-white/45 uppercase">
                Staff Directors
              </div>
              <div className="grid grid-cols-2 divide-y divide-white/10 border-y border-white/10 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
                {STAFF_DIRECTORS.map((d) => (
                  <div
                    key={d.name}
                    className="flex items-center gap-3 px-4 py-4 transition-colors hover:bg-white/[0.025]"
                  >
                    <img
                      src={d.avatar}
                      alt={d.name}
                      width={40}
                      height={40}
                      loading="lazy"
                      className="h-10 w-10 shrink-0 rounded-full bg-white/5 object-cover ring-1 ring-white/15"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-white">{d.name}</div>
                      <div className="truncate text-xs text-white/55">{d.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tier 3: Senior Moderators (5-column, zero repeated role labels) */}
            <div>
              <div className="mb-4 flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold tracking-[0.16em] text-white/45 uppercase">
                  Senior Moderators
                </span>
                <span className="text-xs text-white/35">Moderation &amp; IGS Supervisors</span>
              </div>
              <div className="grid grid-cols-2 divide-y divide-white/10 border-y border-white/10 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
                {SENIOR_MODS.map((s) => (
                  <div
                    key={s.name}
                    className="flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-white/[0.025]"
                  >
                    <img
                      src={s.avatar}
                      alt={s.name}
                      width={36}
                      height={36}
                      loading="lazy"
                      className="h-9 w-9 shrink-0 rounded-full bg-white/5 object-cover ring-1 ring-white/15"
                    />
                    <div className="min-w-0 truncate text-sm font-medium text-white/90">
                      {s.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Staff Branches & Primary Server Ecosystem */}
          <div className="grid grid-cols-1 gap-12 border-t border-white/10 pt-14 lg:grid-cols-2">
            <div>
              <h3 className="mb-5 text-xl font-semibold tracking-tight text-white">
                Staff Branches
              </h3>
              <div className="divide-y divide-white/10 border-y border-white/10">
                {STAFF_BRANCHES.map((branch) => (
                  <div key={branch.name} className="py-3.5">
                    <div className="text-sm font-semibold text-white">{branch.name}</div>
                    <p className="mt-1 text-xs leading-relaxed text-white/60">{branch.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-5 text-xl font-semibold tracking-tight text-white">
                Primary Server Ecosystem
              </h3>
              <div className="divide-y divide-white/10 border-y border-white/10">
                {SERVER_ECOSYSTEM.map((srv) => (
                  <div key={srv.name} className="py-3.5">
                    <div className="text-sm font-semibold text-white">{srv.name}</div>
                    <p className="mt-1 text-xs leading-relaxed text-white/60">{srv.detail}</p>
                  </div>
                ))}
              </div>
            </div>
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
                {group.items.map((dept) => {
                  const href = `${dept.path.replace(/\/+$/, '')}/`;
                  return (
                    <a
                      key={dept.path}
                      href={href}
                      onClick={(e) => {
                        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                          e.preventDefault();
                          flipTo(dept.path);
                        }
                      }}
                      className="group grid w-full grid-cols-1 items-center gap-4 px-4 py-6 text-left transition-colors hover:bg-white/[0.03] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none md:grid-cols-12 md:gap-8"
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

                      <div className="flex justify-end pr-1.5 md:col-span-1">
                        <ArrowRight
                          className="h-4 w-4 text-white/40 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white"
                          aria-hidden="true"
                        />
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================================
          SECTION 3: MANUAL OF OPERATIONS & CUSTOM TEAM REGULATIONS
      ================================================================== */}
      <section
        id="site-manual"
        className="mx-auto max-w-[1280px] scroll-mt-24 border-t border-white/10 px-6 py-24 sm:px-12 md:py-28"
      >
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {activeDoc === 'mop' ? 'Manual of Operations' : 'Custom Team Regulations'}
            </h2>
            <div className="inline-flex rounded-full border border-white/15 bg-white/[0.03] p-1">
              <button
                type="button"
                onClick={() => handleSwitchDoc('mop')}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  activeDoc === 'mop'
                    ? 'bg-white text-[#0a0b0e]'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                Manual of Operations
              </button>
              <button
                type="button"
                onClick={() => handleSwitchDoc('ctr')}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  activeDoc === 'ctr'
                    ? 'bg-white text-[#0a0b0e]'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                Custom Team Regulations
              </button>
            </div>
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-white/45"
              aria-hidden="true"
            />
            <label htmlFor="mop-search" className="sr-only">
              Search {activeDoc === 'mop' ? 'Manual of Operations' : 'Custom Team Regulations'}
            </label>
            <input
              id="mop-search"
              type="search"
              autoComplete="off"
              spellCheck={false}
              value={mopQuery}
              onChange={(e) => setMopQuery(e.target.value)}
              placeholder={
                activeDoc === 'mop'
                  ? 'Search rules, appeals, staff…'
                  : 'Search CTR, raids, gangs, keycards…'
              }
              className="w-full rounded-full border border-white/15 bg-white/[0.04] py-2 pr-4 pl-9 text-xs text-white placeholder:text-white/40 focus:border-white/40 focus:outline-none"
            />
          </div>
        </div>

        {mopSearchResults ? (
          <div className="mt-8">
            <p className="mb-4 text-xs text-white/50 tabular-nums">
              {mopSearchResults.length} matching {mopSearchResults.length === 1 ? 'section' : 'sections'}
            </p>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {mopSearchResults.map(({ sectionTitle, sub }) => (
                <div key={`${sectionTitle}-${sub.id}`} className="py-6">
                  <div className="text-[11px] font-medium tracking-wider text-white/45 uppercase">
                    {sectionTitle}
                  </div>
                  <h3 className="mt-1 text-lg font-semibold text-white">
                    {highlightQuery(sub.heading, mopQuery)}
                  </h3>
                  <div className="mt-3 space-y-2 text-sm leading-relaxed text-white/75">
                    {sub.entries.map((entry, i) => (
                      <p key={i}>{highlightQuery(entry, mopQuery)}</p>
                    ))}
                  </div>
                </div>
              ))}
              {mopSearchResults.length === 0 ? (
                <p className="py-10 text-center text-sm text-white/50">
                  No matching entries found.
                </p>
              ) : null}
            </div>
          </div>
        ) : activeSection ? (
          <div className="mt-8">
            {/* Sliding Highlight Pill Tab Strip */}
            <div className="max-w-full overflow-x-auto pb-2">
              <div className="relative inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1 bottom-1 rounded-full bg-white transition-all duration-300 ease-out"
                  style={{ left: pillStyle.left, width: pillStyle.width }}
                />
                {currentSections.map((sec, idx) => (
                  <button
                    key={sec.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => handleSelectSection(idx)}
                    className={`relative z-10 shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      activeSecIdx === idx ? 'text-[#0a0b0e]' : 'text-white/65 hover:text-white'
                    }`}
                  >
                    {activeDoc === 'mop' ? (MOP_TAB_LABELS[sec.id] ?? sec.shortTitle) : sec.shortTitle}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Section Content with Directional Swipe + Collapsible Subsections */}
            <div
              key={`${activeDoc}-${activeSection.id}`}
              className={`mt-8 ${
                swipeDir === 'left' ? 'animate-swipe-left' : 'animate-swipe-right'
              }`}
            >
              <div className="divide-y divide-white/10 border-y border-white/10">
                {activeSection.subsections.map((sub) => {
                  const isOpen = !!expandedSubs[sub.id];
                  return (
                    <div key={sub.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleSub(sub.id)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                      >
                        <span className="text-base font-semibold text-white">{sub.heading}</span>
                        <ChevronRight
                          className={`h-4 w-4 shrink-0 text-white/50 transition-transform duration-200 ${
                            isOpen ? 'rotate-90 text-white' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen ? (
                        <div className="space-y-2.5 border-l-2 border-white/20 pb-6 pl-4 text-sm leading-relaxed text-white/75">
                          {sub.entries.map((entry, i) => (
                            <p key={i}>{entry}</p>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <p className="mt-8 text-sm text-white/50">Loading document…</p>
        )}
      </section>

      {/* =================================================================
          SECTION 4: KEY DOCUMENTATION
      ================================================================== */}
      <section
        id="site-archives"
        className="mx-auto max-w-[1280px] scroll-mt-24 border-t border-white/10 px-6 py-24 sm:px-12 md:py-28"
      >
        <h2 className="mb-12 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Key Documentation
        </h2>

        <div className="grid grid-cols-1 gap-x-12 gap-y-2 md:grid-cols-2">
          {QUICK_ARCHIVES.map((item) => {
            const [basePath, hashPart] = item.path.split('#');
            const href = `${basePath.replace(/\/+$/, '')}/${hashPart ? `#${hashPart}` : ''}`;
            return (
              <a
                key={item.label}
                href={href}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                    e.preventDefault();
                    flipTo(item.path);
                  }
                }}
                className="group flex items-center justify-between gap-4 border-b border-white/10 px-3 py-5 text-left transition-colors hover:border-white/30 hover:bg-white/[0.02] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                <div>
                  <div className="text-[15px] font-semibold text-white group-hover:text-white">
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-xs text-white/50">{item.meta}</div>
                </div>
                <ArrowRight
                  className="mr-1 h-4 w-4 shrink-0 text-white/35 transition-transform group-hover:translate-x-1 group-hover:text-white"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-14">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center sm:px-12">
          <div className="flex items-center gap-3">
            <img
              src="/images/ec-official-seal.png"
              alt=""
              width={24}
              height={24}
              className="h-6 w-6 object-contain opacity-85"
            />
            <span className="text-xs text-white/55">
              Site-416 Wiki
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => flipTo('/admin')}
              className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white/60 transition-colors hover:border-white/30 hover:text-white"
            >
              FM Portal
            </button>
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
        </div>
      </footer>
    </div>
  );
}
