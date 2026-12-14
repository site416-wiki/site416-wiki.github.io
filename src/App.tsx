import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ArrowRight, ChevronDown, ChevronRight, ExternalLink, Search } from 'lucide-react';
import coeData from './data/coe-structured.json';
import FadSubpage from './pages/FadSubpage';
import IcaPage from './pages/IcaPage';
import CdrpPage from './pages/CdrpPage';
import TsbSubpage from './pages/TsbSubpage';
import TbbSubpage from './pages/TbbSubpage';
import TprSubpage from './pages/TprSubpage';
import DriPage from './pages/DriPage';
import AmiPage from './pages/AmiPage';
import RaisaPage from './pages/RaisaPage';
import IpbPage from './pages/IpbPage';
import EttraPage from './pages/EttraPage';
import NrcPage from './pages/NrcPage';
import OotaPage from './pages/OotaPage';
import SsfPage from './pages/SsfPage';
import SsfMpSubpage from './pages/SsfMpSubpage';
import Lambda88Page from './pages/Lambda88Page';
import Zulu9Page from './pages/Zulu9Page';
import EtPage from './pages/EtPage';
import Iota4Page from './pages/Iota4Page';
import UngocPage from './pages/UngocPage';
import UngocPsycheSubpage from './pages/UngocPsycheSubpage';
import HomePage from './pages/HomePage';
import { DiagonalTransitionProvider, usePageFlip } from './components/DiagonalTransition';

function highlightMatch(text: string, query: string) {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="rounded bg-amber-300/30 px-0.5 text-amber-100">
        {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

interface CoeSubarticle {
  id: string;
  level: number;
  heading: string;
  strike: string | null;
  paragraphs: string[];
}

interface CoeArticle {
  id: string;
  title: string;
  shortTitle: string;
  subarticles: CoeSubarticle[];
}

const ARTICLES = coeData as CoeArticle[];

const COUNCIL_SEATS = [
  { seat: 'E5C-1', codename: '“Adytum”', role: 'Chairpersonship' },
  { seat: 'E5C-2', codename: '“Rubrix”', role: 'Chairpersonship' },
  { seat: 'E5C-3', codename: '“Archivist”', role: 'Ethics Council' },
  { seat: 'E5C-4', codename: '“Seiðr”', role: 'Ethics Council' },
  { seat: 'E5C-5', codename: '[REDACTED]', role: 'Ethics Council' },
];

const GALLERY_ITEMS = [
  {
    img: '/images/ec-hero-escort.jpg',
    title: 'Omega-1 “Law’s Left Hand” Escort',
    meta: 'Close protection detail flanking Ethics Committee personnel on Site-416',
  },
  {
    img: '/images/ec-briefing-clean.jpg',
    title: 'Tribunal & Briefing Chamber',
    meta: 'Independent inquiries, ethical reviews & high-ranking personnel audits',
  },
  {
    img: '/images/ec-sector.jpg',
    title: 'Subterranean Sector Oversight',
    meta: 'Unannounced site-wide observation authority under Subarticle I-E.2',
  },
];

function getMaxStrike(strike: string | null): 1 | 2 | 3 | null {
  if (!strike) return null;
  const nums = strike.match(/[1-3]/g);
  if (!nums || nums.length === 0) return null;
  const max = Math.max(...nums.map(Number));
  return (max >= 3 ? 3 : max === 2 ? 2 : 1) as 1 | 2 | 3;
}

function MaxStrikeIndicator({ strike }: { strike: string | null }) {
  const max = getMaxStrike(strike);
  if (!max) return null;

  const dotColor =
    max === 3 ? 'bg-red-400' : max === 2 ? 'bg-amber-400' : 'bg-white/75';
  const textColor =
    max === 3 ? 'text-red-300' : max === 2 ? 'text-amber-300' : 'text-white/65';

  return (
    <span
      title={`Maximum severity: Strike ${max}`}
      className={`inline-flex items-center gap-2 text-[11px] font-medium tracking-wide ${textColor}`}
    >
      <span className="inline-flex items-center gap-1" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className={`h-1.5 w-1.5 rounded-full ${n <= max ? dotColor : 'bg-white/15'}`}
          />
        ))}
      </span>
      <span>Max Strike {max}</span>
    </span>
  );
}

function EthicsCommitteeHome() {
  const { flipTo } = usePageFlip();
  const [openMenu, setOpenMenu] = useState<'departments' | 'divisions' | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right'>('right');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSubs, setExpandedSubs] = useState<Record<string, boolean>>({});

  // Restore EC favicon & title
  useEffect(() => {
    document.title = 'Ethics Committee | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/ec-logo.png';
  }, []);

  // Sliding pill highlight measurement
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  useEffect(() => {
    const updatePill = () => {
      const btn = tabRefs.current[activeIdx];
      const container = tabListRef.current;
      if (btn && container) {
        setPillStyle({
          left: btn.offsetLeft,
          width: btn.offsetWidth,
        });
      }
    };
    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [activeIdx]);

  const handleSelectArticle = (idx: number) => {
    if (idx === activeIdx) return;
    setSwipeDir(idx > activeIdx ? 'right' : 'left');
    setActiveIdx(idx);
  };

  const toggleSub = (key: string) => {
    setExpandedSubs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!trimmedQuery) return null;
    const matches: { article: CoeArticle; sub: CoeSubarticle }[] = [];
    for (const art of ARTICLES) {
      for (const sub of art.subarticles) {
        const inHeading = sub.heading.toLowerCase().includes(trimmedQuery);
        const inStrike = sub.strike?.toLowerCase().includes(trimmedQuery) ?? false;
        const inBody = sub.paragraphs.some((p) => p.toLowerCase().includes(trimmedQuery));
        if (inHeading || inStrike || inBody) {
          matches.push({ article: art, sub });
        }
      }
    }
    return matches;
  }, [trimmedQuery]);

  const activeArticle = ARTICLES[activeIdx];

  return (
    <div id="top" className="min-h-screen bg-[#0a0b0e] text-white">
      {/* FULL-BLEED CINEMATIC HERO */}
      <section className="relative h-screen min-h-[700px] w-full overflow-hidden">
        <img
          src="/images/ec-briefing-clean.jpg"
          alt="Site-416 Ethics Committee Briefing Chamber"
          width={1024}
          height={489}
          className="absolute inset-0 h-full w-full object-cover object-center [filter:brightness(0.58)_contrast(1.14)_saturate(0.95)]"
        />

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07090d]/80 via-transparent to-[#0a0b0e]"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute inset-x-0 top-[14%] z-10 flex flex-col items-center select-none px-4 text-center"
          aria-hidden="true"
        >
          <h1 className="font-sans text-[clamp(86px,18vw,265px)] font-extrabold leading-[0.86] tracking-[0.03em] bg-gradient-to-b from-white/80 via-white/45 to-white/10 bg-clip-text text-transparent">
            ETHICS
          </h1>
          <p className="mt-4 max-w-2xl text-sm font-medium tracking-[0.18em] text-white/75 uppercase sm:text-base">
            “Ex conscientia sapientia, in discretione iudicum.”
          </p>
        </div>

        {/* TOP FLOATING FROSTED GLASS PILL NAVBAR */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="/images/ec-logo.png"
              alt="Ethics Committee Emblem"
              width={32}
              height={32}
              className="h-8 w-8 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Ethics Committee
            </span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-white/15 bg-[#262a30]/55 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'departments' ? null : 'departments')}
              className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Departments
              <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'divisions' ? null : 'divisions')}
              className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Divisions
              <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </button>
            <a href="#council" className="transition-colors hover:text-white">
              Council
            </a>
            <a href="#charter" className="transition-colors hover:text-white">
              Code of Ethics
            </a>
            <a href="#signatories" className="transition-colors hover:text-white">
              Signatories
            </a>

            {openMenu ? (
              <div
                className={
                  openMenu === 'departments'
                    ? 'absolute top-full left-1/2 mt-2.5 grid w-[440px] -translate-x-1/2 grid-cols-2 gap-1 rounded-2xl border border-white/15 bg-[#12151b]/95 p-2.5 shadow-2xl backdrop-blur-xl'
                    : 'absolute top-full left-24 mt-2.5 w-64 rounded-2xl border border-white/15 bg-[#12151b]/95 p-2 shadow-2xl backdrop-blur-xl'
                }
              >
                {openMenu === 'departments' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setOpenMenu(null)}
                      className="block w-full rounded-xl bg-white/10 px-3 py-2 text-left text-xs font-semibold text-white"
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
                      onClick={() => {
                        setOpenMenu(null);
                        flipTo('/et');
                      }}
                      className="block w-full rounded-xl px-3 py-2 text-left text-xs text-yellow-300 hover:bg-white/10 hover:text-yellow-200"
                    >
                      Engineering &amp; Technical
                    </button>
                  </>
                ) : (
                  <>
                    <a
                      href="#omega-1"
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-xl px-3 py-2 text-xs text-white/85 hover:bg-white/10 hover:text-white"
                    >
                      MTF Omega-1 “Law’s Left Hand”
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        flipTo('/ec/fad');
                      }}
                      className="block w-full rounded-xl px-3 py-2 text-left text-xs text-teal-300 hover:bg-white/10 hover:text-teal-200"
                    >
                      Foreign Affairs Division (FAD)
                    </button>
                  </>
                )}
              </div>
            ) : null}
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/NbjSxZmSg6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#262a30]/55 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-white/15 bg-[#262a30]/55 px-3.5 py-1.5 text-[13px] font-medium text-white/90 backdrop-blur-md sm:flex transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none cursor-pointer"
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

      {/* EDITORIAL GALLERY & MANDATE */}
      <section className="mx-auto max-w-[1400px] space-y-12 px-6 py-20 sm:px-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              The Ethics Committee
            </h2>
            <p className="mt-3 text-sm text-white/55">
              Principal authority on ethical oversight, accountability, and enforcement across
              Site-416.
            </p>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-white/75">
            <p>
              The Ethics Committee is an internal governing body of the SCP Foundation, tasked with
              maintaining and enforcing ethical integrity, especially among the upper echelons of
              the Foundation, countermanding the authority of the O5 Council. It acts as an
              oversight department, reviewing and logging ethical violations by all personnel,
              preventing the Foundation from committing unnecessary evils for the sake of Mankind.
            </p>
            <p>
              Its purpose is not solely enforcement, but upholding ethical principles, identifying
              deficiencies, encouraging responsible conduct, and ensuring those entrusted with
              authority remain accountable. Its judgement on matters of morality and ethical conduct
              is absolute in the Foundation.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {GALLERY_ITEMS.map((item) => (
            <figure key={item.title} className="group">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#12141a]">
                <img
                  src={item.img}
                  alt={item.title}
                  width={1024}
                  height={576}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3">
                <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                <p className="mt-1 text-xs text-white/55">{item.meta}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* DIVISIONS: OMEGA-1 & FOREIGN AFFAIRS SUBPAGE LINK */}
      <section id="divisions" className="mx-auto max-w-[1400px] space-y-16 px-6 py-16 sm:px-12">
        <div className="border-b border-white/10 pb-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Divisions</h2>
        </div>

        {/* Omega-1 "Law's Left Hand" */}
        <div
          id="omega-1"
          className="grid gap-10 border-b border-white/10 pb-14 lg:grid-cols-[240px_1fr] lg:items-start"
        >
          <div className="flex flex-col items-start gap-4">
            <img
              src="/images/o1-logo.png"
              alt="Mobile Task Force Omega-1 Law's Left Hand Logo"
              width={128}
              height={128}
              className="h-32 w-32 object-contain"
            />
            <div>
              <h3 className="text-xl font-bold text-white">MTF Omega-1</h3>
              <p className="text-sm text-white/60">“Law’s Left Hand”</p>
            </div>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-white/75">
            <p>
              <strong className="text-emerald-400">Omega-1</strong>, also known as{' '}
              <strong className="text-emerald-400">“Law’s Left Hand”</strong>, is a counterpart of
              the Mobile Task Force Alpha-1 “Red Right Hand” and is constructed under the serving
              and protection of <strong className="text-emerald-400">the Ethics Committee</strong>.
              Omega-1 is entrusted with upholding ethical integrity and ensuring accountability in
              the Foundation.
            </p>
            <p>
              Omega-1 operates beyond conventional oversight. It serves as the Ethics Committee’s
              enforcement arm, tasked with investigating, judging and, where necessary, correcting
              those whose actions threaten the Foundation’s ethical standards or undermine its
              principles from within. It is responsible for ensuring that ethical authority is
              upheld, institutional misconduct is addressed, and{' '}
              <strong className="text-red-400">
                no individual is exempt from accountability, regardless of their position or
                authority.
              </strong>
            </p>
            <p className="pt-1 text-xs font-medium text-white/60">
              Recruitment Method: Exclusively through a rigorous selection process (Pipeline) ·
              Identity &amp; Roster: Classified
            </p>
          </div>
        </div>

        {/* Foreign Affairs Division (FAD) — Gateway to Dedicated Subpage */}
        <div id="fad" className="grid gap-10 lg:grid-cols-[240px_1fr] lg:items-center">
          <div className="flex flex-col items-start gap-4">
            <img
              src="/images/fad-logo.png"
              alt="Foreign Affairs Division Official Emblem"
              width={128}
              height={128}
              className="h-32 w-32 object-contain"
            />
            <div>
              <h3 className="text-xl font-bold text-white">Foreign Affairs Division</h3>
              <p className="text-sm text-teal-300/75">“Disciplina et aequitas.”</p>
            </div>
          </div>

          <div className="space-y-5 text-sm leading-relaxed text-white/75">
            <p>
              The <strong className="text-white">Foreign Affairs Division (FAD)</strong> oversees
              all Group of Interest contracts, Reliability Index (1 to 10) evaluations, Keycard
              Clearances V.2, SCiPnet &amp; Special Testing Perks, and Class-D Type-Set Evaluation
              Meetings across Site-416.
            </p>
            <button
              type="button"
              onClick={() => flipTo('/ec/fad')}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Open Foreign Affairs Division Page
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* THE ETHICS COUNCIL (BORDERLESS, CODENAMES ONLY FOR SECRECY) */}
      <section id="council" className="mx-auto max-w-[1400px] px-6 py-16 sm:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            The Ethics Council
          </h2>
          <p className="text-xs tracking-wider text-white/45 uppercase">
            Personnel Identities Classified
          </p>
        </div>

        <div className="divide-y divide-white/10">
          {COUNCIL_SEATS.map((seat) => (
            <div
              key={seat.seat}
              className="grid grid-cols-3 items-baseline gap-4 py-5"
            >
              <span className="text-xs font-semibold tracking-widest text-white/45">
                {seat.seat}
              </span>
              <span className="text-xl font-bold text-white">{seat.codename}</span>
              <span className="text-right text-xs text-white/50">{seat.role}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CODE OF ETHICS: SEARCHABLE + SWIPEABLE + COLLAPSIBLE SUBARTICLES */}
      <section id="charter" className="mx-auto max-w-[1400px] px-6 py-16 sm:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Code of Ethics
          </h2>

          <div className="relative w-full md:w-80">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-white/45"
              aria-hidden="true"
            />
            <label htmlFor="coe-search" className="sr-only">
              Search Code of Ethics articles and subarticles
            </label>
            <input
              id="coe-search"
              type="search"
              autoComplete="off"
              spellCheck={false}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, subarticles, strikes…"
              className="w-full rounded-full border border-white/15 bg-white/[0.04] py-2.5 pr-4 pl-10 text-xs text-white placeholder:text-white/40 focus:border-white/40 focus:outline-none"
            />
          </div>
        </div>

        {/* Sliding Highlight Tab Strip */}
        {!trimmedQuery ? (
          <div className="mt-6 overflow-x-auto pb-2">
            <div
              ref={tabListRef}
              role="tablist"
              aria-label="Code of Ethics Articles"
              className="relative inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1"
            >
              <span
                aria-hidden="true"
                style={{
                  transform: `translateX(${pillStyle.left - 4}px)`,
                  width: `${pillStyle.width}px`,
                }}
                className="pointer-events-none absolute top-1 bottom-1 left-1 rounded-full bg-white transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />

              {ARTICLES.map((art, idx) => {
                const selected = idx === activeIdx;
                return (
                  <button
                    key={art.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSelectArticle(idx)}
                    className={`relative z-10 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none ${
                      selected ? 'text-[#111111]' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    Article {art.id}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* Search Mode (auto-expanded matches) OR Swipeable Collapsible Subarticles */}
        {searchResults ? (
          <div className="mt-8 space-y-4">
            <p className="text-xs text-white/55 tabular-nums">
              {searchResults.length} matching subarticles for “{searchQuery}”
            </p>
            {searchResults.length === 0 ? (
              <p className="py-10 text-sm text-white/50">
                No subarticles matched “{searchQuery}”.
              </p>
            ) : (
              <div className="divide-y divide-white/10">
                {searchResults.map(({ article, sub }) => (
                  <div key={`${article.id}-${sub.id}`} className="py-5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-[11px] font-semibold text-white/45 uppercase">
                          Article {article.id}
                        </span>
                        <h3 className="text-sm font-bold text-white">
                          {highlightMatch(sub.heading, searchQuery)}
                        </h3>
                      </div>
                      <MaxStrikeIndicator strike={sub.strike} />
                    </div>
                    {sub.paragraphs.map((p, i) => (
                      <p key={i} className="max-w-4xl text-sm leading-relaxed text-white/70">
                        {highlightMatch(p, searchQuery)}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div
            key={activeArticle.id}
            className={`mt-8 overflow-hidden ${
              swipeDir === 'right' ? 'animate-swipe-right' : 'animate-swipe-left'
            }`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4">
              <h3 className="text-2xl font-bold text-white">{activeArticle.title}</h3>
              <span className="text-xs text-white/45 tabular-nums">
                {activeArticle.subarticles.length} subarticles
              </span>
            </div>

            <div className="divide-y divide-white/10">
              {activeArticle.subarticles.map((sub) => {
                const subKey = `${activeArticle.id}-${sub.id}`;
                const isOpen = !!expandedSubs[subKey];
                return (
                  <div
                    key={subKey}
                    className={sub.level >= 4 ? 'pl-4 border-l border-white/15' : ''}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleSub(subKey)}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <ChevronRight
                          className={`h-4 w-4 shrink-0 text-white/50 transition-transform duration-200 ${
                            isOpen ? 'rotate-90 text-white' : ''
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={`truncate font-semibold ${
                            sub.level === 3 ? 'text-sm text-white' : 'text-xs text-white/85'
                          }`}
                        >
                          {sub.heading}
                        </span>
                      </span>
                      <span className="shrink-0">
                        <MaxStrikeIndicator strike={sub.strike} />
                      </span>
                    </button>

                    {isOpen ? (
                      <div className="space-y-2.5 pb-5 pl-7 pr-4">
                        {sub.paragraphs.length > 0 ? (
                          sub.paragraphs.map((p, i) => (
                            <p key={i} className="max-w-4xl text-sm leading-relaxed text-white/70">
                              {p}
                            </p>
                          ))
                        ) : (
                          <p className="text-xs text-white/45">
                            See nested subarticles below.
                          </p>
                        )}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* AUTHENTIC RATIFICATION & SIGNATORIES PLAQUE (NO ROBLOX USERNAMES) */}
      <footer
        id="signatories"
        className="mx-auto max-w-[1400px] border-t border-white/10 px-6 py-20 sm:px-12"
      >
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Ratified August 7, 2026
          </h2>
          <p className="mt-2 text-xs text-white/50">
            Revised 05/12/26 · Property of Site-416 Ethics Committee
          </p>
        </div>

        {/* Authentic Pyramid Signature Layout matching official Code of Ethics */}
        <div className="mx-auto mt-14 max-w-4xl space-y-12 text-center">
          {/* Row 1: Chairperson E5C-1 */}
          <div className="mx-auto max-w-xs">
            <p
              style={{ fontFamily: '"Great Vibes", cursive' }}
              className="text-4xl text-white/95"
            >
              “Adytum”
            </p>
            <div className="mx-auto mt-2 h-px w-56 bg-white/30" />
            <p className="mt-2 text-xs tracking-wider text-white/60">[ E5C-1 ]</p>
          </div>

          {/* Row 2: ADC & E5C-2 */}
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <p
                style={{ fontFamily: '"Cormorant Garamond", serif' }}
                className="text-3xl italic text-white/90"
              >
                Ms. Bennett Wood
              </p>
              <div className="mx-auto mt-2 h-px w-56 bg-white/30" />
              <p className="mt-2 text-xs tracking-wider text-white/60">[ ADC ]</p>
            </div>
            <div>
              <p
                style={{ fontFamily: '"Great Vibes", cursive' }}
                className="text-4xl text-white/95"
              >
                “Rubrix”
              </p>
              <div className="mx-auto mt-2 h-px w-56 bg-white/30" />
              <p className="mt-2 text-xs tracking-wider text-white/60">[ E5C-2 ]</p>
            </div>
          </div>

          {/* Row 3: E5C-3, E5C-4, E5C-5 */}
          <div className="grid gap-10 sm:grid-cols-3">
            <div>
              <p className="font-sans text-2xl font-medium tracking-tight text-white/90">
                “Archivist”
              </p>
              <div className="mx-auto mt-2 h-px w-44 bg-white/30" />
              <p className="mt-2 text-xs tracking-wider text-white/60">[ E5C-3 ]</p>
            </div>
            <div>
              <p
                style={{ fontFamily: '"Great Vibes", cursive' }}
                className="text-4xl text-white/95"
              >
                “Seiðr”
              </p>
              <div className="mx-auto mt-2 h-px w-44 bg-white/30" />
              <p className="mt-2 text-xs tracking-wider text-white/60">[ E5C-4 ]</p>
            </div>
            <div>
              <p className="font-sans text-xl tracking-widest text-white/40">[REDACTED]</p>
              <div className="mx-auto mt-3 h-px w-44 bg-white/20" />
              <p className="mt-2 text-xs tracking-wider text-white/45">[ E5C-5 ]</p>
            </div>
          </div>

          {/* Row 4: Departmental Cosignatories */}
          <div className="grid gap-8 pt-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p
                style={{ fontFamily: '"Caveat", cursive' }}
                className="text-2xl text-white/90"
              >
                Ava Vinch
              </p>
              <div className="mx-auto mt-2 h-px w-40 bg-white/25" />
              <p className="mt-2 text-[11px] text-white/55">AMI Chief Medical Director</p>
            </div>
            <div>
              <p
                style={{ fontFamily: '"Dancing Script", cursive' }}
                className="text-2xl text-white/90"
              >
                Dr. Gabriel Z. Vance
              </p>
              <div className="mx-auto mt-2 h-px w-40 bg-white/25" />
              <p className="mt-2 text-[11px] text-white/55">CDRP Project Executive</p>
            </div>
            <div>
              <p
                style={{ fontFamily: '"Great Vibes", cursive' }}
                className="text-3xl text-white/90"
              >
                Devon R. Roy
              </p>
              <div className="mx-auto mt-2 h-px w-40 bg-white/25" />
              <p className="mt-2 text-[11px] text-white/55">CDRP Project Executive</p>
            </div>
            <div>
              <p className="font-sans text-lg font-medium text-white/90">DRI Overseer</p>
              <div className="mx-auto mt-3 h-px w-40 bg-white/25" />
              <p className="mt-2 text-[11px] text-white/55">DRI Overseer of Research</p>
            </div>
          </div>

          <p
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
            className="pt-8 text-lg italic text-white/65"
          >
            “Ne parcas nec spernas.” Adytum, E5C-1
          </p>
        </div>
      </footer>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <DiagonalTransitionProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/ec" element={<EthicsCommitteeHome />} />
          <Route path="/ec/fad" element={<FadSubpage />} />
          <Route path="/ica" element={<IcaPage />} />
          <Route path="/cdrp" element={<CdrpPage />} />
          <Route path="/cdrp/tsb" element={<TsbSubpage />} />
          <Route path="/cdrp/tbb" element={<TbbSubpage />} />
          <Route path="/cdrp/tpr" element={<TprSubpage />} />
          <Route path="/dri" element={<DriPage />} />
          <Route path="/ami" element={<AmiPage />} />
          <Route path="/raisa" element={<RaisaPage />} />
          <Route path="/ipb" element={<IpbPage />} />
          <Route path="/ettra" element={<EttraPage />} />
          <Route path="/nrc" element={<NrcPage />} />
          <Route path="/oota" element={<OotaPage />} />
          <Route path="/ssf" element={<SsfPage />} />
          <Route path="/ssf/mp" element={<SsfMpSubpage />} />
          <Route path="/mtf/lambda-88" element={<Lambda88Page />} />
          <Route path="/mtf/zulu-9" element={<Zulu9Page />} />
          <Route path="/et" element={<EtPage />} />
          <Route path="/subfactions/iota-4" element={<Iota4Page />} />
          <Route path="/subfactions/ungoc" element={<UngocPage />} />
          <Route path="/subfactions/ungoc/psyche" element={<UngocPsycheSubpage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </DiagonalTransitionProvider>
    </BrowserRouter>
  );
}

export default App;
