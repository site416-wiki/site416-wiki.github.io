import { useEffect, useState } from 'react';
import { ChevronDown, ExternalLink, FileText, Newspaper } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';

interface IpbRole {
  title: string;
  tag: string;
  description: string;
}

const IPB_ROLES: IpbRole[] = [
  {
    title: 'Intern Reporter',
    tag: 'Entry Role',
    description:
      'An introductory role when one first gets accepted into IPB. Intern Reporters may self-deploy and produce written articles and photos for approval that go into the newsletter. Duties include interviewing, taking photos, and making connections.',
  },
  {
    title: 'Reporter',
    tag: 'Primary Field Role',
    description:
      'The primary role in IPB for those who have proven themselves by consistently producing well-written content for the community. Duties include deploying on-site, attending official Site-416 O4, Lore, Department, and Faction events, chasing INRP stories, interviewing, writing articles for the Site-416 Newsletter, and guiding Intern Reporters.',
  },
  {
    title: 'Photojournalist',
    tag: 'Visual Coverage',
    description:
      'A support role specialising solely in capturing photos and videos on-site, including assisting Reporters during interviews or recording O4 and Lore Team events for News Anchors. Captures are used for the newsletter, IPB video content, and sharing extra content with the Site-416 community OORP.',
  },
  {
    title: 'Editor',
    tag: 'Editorial Desk · Non-Deploying',
    description:
      'Responsible for proofreading all drafts as well as the final newsletter before release. Editors have special access to CANVA, where the final newsletters are assembled and typeset. Editors do not deploy on-site.',
  },
  {
    title: 'News Anchor',
    tag: 'Broadcast & Video',
    description:
      'The face of IPB and the main force behind video creation and editing. News Anchors report on current events through breaking news-style videos and produce short vlogs covering Site-416 events.',
  },
];

const BUREAU_LEADERSHIP = [
  { role: 'Bureau Director', handle: 'NominalMetal' },
  { role: 'Assistant Director', handle: 'Penguinistrator' },
  { role: 'Editor in Chief', handle: 'Shadowlight9231' },
];

interface NewsletterIssue {
  id: string;
  shortLabel: string;
  title: string;
  date: string;
  edition: string;
  embedUrl: string;
  openUrl: string;
}

const NEWSLETTERS: NewsletterIssue[] = [
  {
    id: 'dec-09-2026',
    shortLabel: 'Dec 09, 2026',
    title: '416-IPB Newsletter',
    date: 'December 09, 2026',
    edition: 'Weekly Dispatch',
    embedUrl: 'https://drive.google.com/file/d/1hNQYrz0at4FlH_GIZ8yW4-_TX9OV7pi7/preview',
    openUrl: 'https://drive.google.com/file/d/1hNQYrz0at4FlH_GIZ8yW4-_TX9OV7pi7/view?usp=sharing',
  },
  {
    id: 'nov-28-2026',
    shortLabel: 'Nov 28, 2026',
    title: '416-IPB Newsletter',
    date: 'November 28, 2026',
    edition: 'Weekly Dispatch',
    embedUrl: 'https://drive.google.com/file/d/1mC9vTJd1kE_Du4Ie8V8BAtrNi4kvxUZK/preview',
    openUrl: 'https://drive.google.com/file/d/1mC9vTJd1kE_Du4Ie8V8BAtrNi4kvxUZK/view?usp=sharing',
  },
  {
    id: 'nov-11-2026',
    shortLabel: 'Nov 11, 2026',
    title: '416-IPB Newsletter',
    date: 'November 11, 2026',
    edition: 'Weekly Dispatch',
    embedUrl: 'https://drive.google.com/file/d/1JQswPvUTCbAP8NNx9E7V7WgdVof1KyLk/preview',
    openUrl: 'https://drive.google.com/file/d/1JQswPvUTCbAP8NNx9E7V7WgdVof1KyLk/view?usp=sharing',
  },
  {
    id: 'feb-16-2026',
    shortLabel: 'Feb 16, 2026',
    title: 'Site-416 IPB Issue #2',
    date: 'February 16, 2026',
    edition: '2nd Issue Archive',
    embedUrl: 'https://site416ipb.github.io/416IPB/IPB160226.pdf',
    openUrl: 'https://site416ipb.github.io/416IPB/IPB160226.pdf',
  },
  {
    id: 'feb-02-2026',
    shortLabel: 'Feb 02, 2026',
    title: 'Site-416 IPB Pilot Issue',
    date: 'February 02, 2026',
    edition: 'Initial Pilot Issue',
    embedUrl: 'https://site416ipb.github.io/416IPB/IPB010226.pdf',
    openUrl: 'https://site416ipb.github.io/416IPB/IPB010226.pdf',
  },
];

const PRESS_GALLERY = [
  {
    img: '/images/ipb-interview.jpg',
    title: 'So this is art?',
    caption: 'Senior Reporter FrizzledFrites pressing “The Tall Man” in the Medical Wing Lobby.',
    aspect: 'aspect-[4/3]',
  },
  {
    img: '/images/ipb-codegreen.jpg',
    title: '“Code Green | All Clear”',
    caption: 'IPB photojournalism documenting completely normal surface conditions.',
    aspect: 'aspect-[16/9]',
  },
  {
    img: '/images/ipb-gala.jpg',
    title: 'Site-416 Halloween Party',
    caption: 'Full-room photojournalist coverage of the Site-416 Halloween party.',
    aspect: 'aspect-[16/9]',
  },
  {
    img: '/images/ipb-desk.jpg',
    title: 'Forward Press Desk',
    caption: 'Holding down the improvised corridor desk while waiting on a scoop.',
    aspect: 'aspect-[16/9]',
  },
];

const RECRUITMENT_PREREQS = [
  'Known member of Site-416',
  'Positive reputation within Site-416',
  'Decent grammar',
  'Genuine interest in writing about lore',
];

export default function IpbPage() {
  const { flipTo } = usePageFlip();
  const [openMenu, setOpenMenu] = useState<'departments' | null>(null);
  const [activeIssueIdx, setActiveIssueIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right' | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Internal Press Bureau · Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/ipb-logo.png';
  }, []);

  const activeIssue = NEWSLETTERS[activeIssueIdx];

  const handleSelectIssue = (idx: number) => {
    if (idx === activeIssueIdx) return;
    setSwipeDir(idx > activeIssueIdx ? 'left' : 'right');
    setActiveIssueIdx(idx);
  };

  return (
    <div className="min-h-screen bg-[#0c0b09] text-[#f3ece1] antialiased selection:bg-[#d94e34]/30 selection:text-[#f3ece1]">
      {/* =================================================================
          HERO: FULL-BLEED EDITORIAL BROADSHEET COVER (kryptos_s "Cheese!")
      ================================================================== */}
      <section className="relative h-screen min-h-[640px] w-full bg-[#0c0b09]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/ipb-hero.jpg"
            alt="IPB Intern Reporter kryptos_s holding a mug in front of a chain-link fence saying Indeed I am / Cheese!"
            width={906}
            height={762}
            className="h-full w-full object-cover object-[center_20%]"
          />

          {/* Subtle editorial vignette: keeps kryptos_s & chat bubbles completely clear */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(12,11,9,0.72) 0%, rgba(12,11,9,0.08) 26%, rgba(12,11,9,0.12) 60%, rgba(12,11,9,0.94) 100%)',
            }}
          />
        </div>

        {/* Top Navbar — Identical Standard to All Other Department Pages */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="/images/ipb-logo.png"
              alt="Internal Press Bureau Emblem"
              width={34}
              height={34}
              className="h-8.5 w-8.5 rounded-full object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Internal Press Bureau
            </span>
          </a>

          <nav
            aria-label="Internal Press Bureau Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-[#e5d8c5]/15 bg-[#141210]/65 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'departments' ? null : 'departments')}
              className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Departments
              <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </button>
            <a href="#dispatch" className="transition-colors hover:text-white">
              Dispatch
            </a>
            <a href="#roles" className="transition-colors hover:text-white">
              Roles
            </a>
            <a href="#newsletters" className="transition-colors hover:text-white">
              Newsletters
            </a>
            <a href="#gallery" className="transition-colors hover:text-white">
              Gallery
            </a>
            <a href="#join" className="transition-colors hover:text-white">
              Join
            </a>

            {openMenu === 'departments' ? (
              <div className="absolute top-full left-1/2 mt-2.5 grid w-[440px] -translate-x-1/2 grid-cols-2 gap-1 rounded-2xl border border-[#e5d8c5]/15 bg-[#12100e]/95 p-2 shadow-2xl backdrop-blur-xl">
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
                  onClick={() => setOpenMenu(null)}
                  className="block w-full rounded-xl bg-[#d94e34]/20 px-3 py-2 text-left text-xs font-semibold text-[#f3ece1]"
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
              href="https://discord.gg/xG4hQ6Rjpe"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e5d8c5]/15 bg-[#141210]/65 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-[#e5d8c5]/15 bg-[#141210]/65 px-3.5 py-1.5 text-[13px] font-medium text-white/90 backdrop-blur-md sm:flex transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none cursor-pointer"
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

        {/* Bottom Broadsheet Masthead */}
        <div className="absolute inset-x-0 bottom-0 z-20 mx-auto max-w-[1440px] px-6 pb-12 md:px-10 md:pb-16">
          <div className="flex flex-col justify-between gap-6 border-t border-[#e5d8c5]/25 pt-6 md:flex-row md:items-end">
            <div>
              <h1
                className="text-5xl leading-[0.92] font-semibold tracking-tight text-[#f3ece1] sm:text-7xl md:text-8xl"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Internal Press Bureau
              </h1>
            </div>

            <blockquote className="max-w-md border-l-2 border-[#d94e34] pl-4 text-sm leading-relaxed text-[#f3ece1]/85 italic md:text-base">
              “We report with precision, frame with discretion, and preserve stability through
              controlled knowledge.”
            </blockquote>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 1: EDITORIAL MANDATE & NEWSROOM MASTHEAD
      ================================================================== */}
      <section
        id="dispatch"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-24 md:px-10 md:py-28"
      >
        {/* Double-rule newspaper dateline */}
        <div className="mb-14 flex flex-wrap items-center justify-between gap-4 border-y border-[#e5d8c5]/20 py-3 text-[11px] font-medium tracking-[0.2em] text-[#e5d8c5]/60 uppercase">
          <span>Site-416 Internal Press Bureau</span>
          <span className="text-[#e85d42]">Authentic Stories · Weekly</span>
          <span>Civil Communications Division</span>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial Copy & Leadership */}
          <div className="lg:col-span-6">
            <h2
              className="text-4xl leading-tight font-semibold tracking-tight text-[#f3ece1] md:text-5xl"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Revealing the truth under Foundation communication standards.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#f3ece1]/80">
              The Internal Press Bureau is responsible for collecting and publishing authentic
              stories weekly within Site-416. IPB serves a critical internal role in revealing the
              truth while complying with Foundation communication standards.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#f3ece1]/75">
              We cover stories ranging from incident summaries, exclusive interviews, operation
              updates, and investigating rumours across the facility.
            </p>

            {/* Bureau Leadership — Borderless Ruled List */}
            <div className="mt-12">
              <div className="mb-4 text-[11px] font-semibold tracking-[0.2em] text-[#e85d42] uppercase">
                Editorial Masthead
              </div>
              <dl className="divide-y divide-[#e5d8c5]/15 border-y border-[#e5d8c5]/15">
                {BUREAU_LEADERSHIP.map((leader) => (
                  <div
                    key={leader.role}
                    className="flex items-center justify-between py-3.5 text-sm"
                  >
                    <dt className="text-[#f3ece1]/60">{leader.role}</dt>
                    <dd className="font-mono text-[#f3ece1]">{leader.handle}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right: Featured Newsroom Candid ("we have um pizza//") */}
          <figure className="lg:col-span-6">
            <div className="overflow-hidden border border-[#e5d8c5]/15 bg-[#141210]">
              <img
                src="/images/ipb-pizza.jpg"
                alt="FrizzledFrites, 1Callumzz, and Nominalmetal at the counter saying we have um pizza//"
                width={788}
                height={664}
                className="h-auto w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 border-b border-[#e5d8c5]/15 pb-3 text-xs text-[#f3ece1]/60">
              <strong className="font-semibold text-[#f3ece1]/90">Newsroom Briefing:</strong>{' '}
              Bureau Director NominalMetal delivering critical catering updates to Lead &amp; Senior
              Reporters.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: NEWSROOM ROLES (BORDERLESS EDITORIAL LIST)
      ================================================================== */}
      <section
        id="roles"
        className="border-t border-[#e5d8c5]/12 bg-[#100e0c] py-24 md:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-14">
            <h2
              className="text-4xl font-semibold tracking-tight text-[#f3ece1] md:text-5xl"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Bureau Roles
            </h2>
          </div>

          <div className="divide-y divide-[#e5d8c5]/15 border-y border-[#e5d8c5]/15">
            {IPB_ROLES.map((role) => (
              <div
                key={role.title}
                className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-4">
                  <h3
                    className="text-2xl font-semibold text-[#f3ece1]"
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  >
                    {role.title}
                  </h3>
                  <div className="mt-1 text-[11px] font-medium tracking-[0.14em] text-[#e5d8c5]/50 uppercase">
                    {role.tag}
                  </div>
                </div>

                <div className="md:col-span-8">
                  <p className="text-[15px] leading-relaxed text-[#f3ece1]/80">
                    {role.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 3: NEWSLETTER ARCHIVE & LIVE READER
      ================================================================== */}
      <section
        id="newsletters"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-24 md:px-10 md:py-28"
      >
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#e85d42] uppercase">
              <Newspaper className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Site-416 Weekly Archive</span>
            </div>
            <h2
              className="text-4xl font-semibold tracking-tight text-[#f3ece1] md:text-5xl"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Published Newsletters
            </h2>
          </div>

          <a
            href={activeIssue.openUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#e5d8c5]/25 px-4 py-2 text-xs font-medium text-[#f3ece1] transition hover:border-[#d94e34] hover:bg-[#d94e34]/15 md:self-auto"
          >
            <FileText className="h-3.5 w-3.5 text-[#e85d42]" aria-hidden="true" />
            <span>Open {activeIssue.shortLabel} PDF</span>
            <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
          </a>
        </div>

        {/* Issue Selector Strip */}
        <div
          role="tablist"
          aria-label="Published IPB Newsletters"
          className="mb-8 flex flex-wrap gap-2 border-b border-[#e5d8c5]/15 pb-4"
        >
          {NEWSLETTERS.map((issue, idx) => {
            const isSelected = idx === activeIssueIdx;
            return (
              <button
                key={issue.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectIssue(idx)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d94e34] ${
                  isSelected
                    ? 'bg-[#f3ece1] text-[#0c0b09]'
                    : 'border border-[#e5d8c5]/15 bg-transparent text-[#f3ece1]/70 hover:border-[#e5d8c5]/35 hover:text-[#f3ece1]'
                }`}
              >
                {issue.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Embedded Newsletter Reader */}
        <div
          key={activeIssue.id}
          className={
            swipeDir === 'left'
              ? 'animate-swipe-left'
              : swipeDir === 'right'
                ? 'animate-swipe-right'
                : ''
          }
        >
          <div className="mb-4 text-xs font-medium text-[#f3ece1]">
            {activeIssue.title} · {activeIssue.date}
          </div>

          <div className="overflow-hidden border border-[#e5d8c5]/20 bg-[#141210]">
            <iframe
              src={activeIssue.embedUrl}
              title={`${activeIssue.title} - ${activeIssue.date}`}
              className="h-[680px] w-full bg-[#181614]"
              allow="autoplay"
            />
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: FIELD DISPATCHES & PHOTOJOURNALISM GALLERY
      ================================================================== */}
      <section
        id="gallery"
        className="border-t border-[#e5d8c5]/12 bg-[#100e0c] py-24 md:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2
              className="text-4xl font-semibold tracking-tight text-[#f3ece1] md:text-5xl"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Field Deployments
            </h2>
            <p className="text-sm text-[#f3ece1]/60">
              Unfiltered captures from Site-416 interviews, events, and totally routine days.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            {PRESS_GALLERY.map((item) => (
              <figure key={item.title} className="group">
                <div className="overflow-hidden border border-[#e5d8c5]/15 bg-[#141210]">
                  <img
                    src={item.img}
                    alt={item.title}
                    width={1024}
                    height={575}
                    className={`${item.aspect} w-full object-cover transition duration-500 group-hover:scale-[1.02]`}
                  />
                </div>
                <figcaption className="mt-3.5 border-b border-[#e5d8c5]/12 pb-4">
                  <h3
                    className="text-xl font-semibold text-[#f3ece1]"
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#f3ece1]/65">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 5: RECRUITMENT & EDITORIAL FOOTER
      ================================================================== */}
      <section
        id="join"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-24 md:px-10 md:py-28"
      >
        <div className="grid grid-cols-1 gap-12 border-t border-[#e5d8c5]/20 pt-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="mb-2 text-[11px] font-semibold tracking-[0.2em] text-[#e85d42] uppercase">
              Intern Program
            </div>
            <h2
              className="text-4xl font-semibold tracking-tight text-[#f3ece1] md:text-5xl"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Join the Press Bureau
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#f3ece1]/75">
              Have a story to submit, or want to join as an Intern Reporter? Connect with IPB
              management in the official Discord server.
            </p>
            <p className="mt-3 max-w-lg text-xs leading-relaxed text-[#f3ece1]/50">
              Note: Expressing interest is not a guaranteed admission. Members of IPB management
              reserve the right to refuse entry to the internship program.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="https://discord.gg/xG4hQ6Rjpe"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#f3ece1] px-6 py-3 text-xs font-semibold text-[#0c0b09] transition hover:bg-[#e5d8c5]"
              >
                <span>Join IPB Discord</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="mb-4 text-[11px] font-semibold tracking-[0.2em] text-[#e5d8c5]/55 uppercase">
              Prerequisites
            </div>
            <ul className="divide-y divide-[#e5d8c5]/15 border-y border-[#e5d8c5]/15">
              {RECRUITMENT_PREREQS.map((req) => (
                <li key={req} className="py-4 text-sm text-[#f3ece1]/85">
                  {req}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#e5d8c5]/12 py-10">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-6 text-xs text-[#f3ece1]/50 sm:flex-row md:px-10">
          <div className="flex items-center gap-3">
            <img
              src="/images/ipb-logo.png"
              alt=""
              width={24}
              height={24}
              className="h-6 w-6 rounded-full object-contain opacity-85"
            />
            <span>Site-416 · Internal Press Bureau</span>
          </div>
          <span>Published under Foundation communication standards</span>
        </div>
      </footer>
    </div>
  );
}
