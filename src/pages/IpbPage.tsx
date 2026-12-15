import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ExternalLink, FileText, Newspaper, Pencil, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { CORE_DEPARTMENTS } from '../components/DepartmentsDropdown';
import { useCms } from '../components/CmsProvider';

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

const MAX_NEWSLETTER_ISSUES = 4;
const IPB_NEWSLETTERS_KEY = '__ipb_newsletters__';

const DEFAULT_NEWSLETTERS: NewsletterIssue[] = [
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
];

/**
 * Converts a Google Drive share link (/file/d/ID/view or ?id=ID) into both
 * an embeddable /preview URL and a clean /view URL. Direct PDF URLs pass through as-is.
 */
function normalizeNewsletterUrls(rawUrl: string): { embedUrl: string; openUrl: string } {
  const trimmed = rawUrl.trim();
  const driveFileMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (driveFileMatch) {
    const id = driveFileMatch[1];
    return {
      embedUrl: `https://drive.google.com/file/d/${id}/preview`,
      openUrl: `https://drive.google.com/file/d/${id}/view?usp=sharing`,
    };
  }
  const driveIdMatch = trimmed.match(/drive\.google\.com\/(?:open|uc)\?.*id=([a-zA-Z0-9_-]+)/);
  if (driveIdMatch) {
    const id = driveIdMatch[1];
    return {
      embedUrl: `https://drive.google.com/file/d/${id}/preview`,
      openUrl: `https://drive.google.com/file/d/${id}/view?usp=sharing`,
    };
  }
  return { embedUrl: trimmed, openUrl: trimmed };
}

function formatTodayLabels(): { shortLabel: string; fullDate: string } {
  const now = new Date();
  const shortLabel = now.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  });
  const fullDate = now.toLocaleDateString('en-US', {
    month: 'long',
    day: '2-digit',
    year: 'numeric',
  });
  return { shortLabel, fullDate };
}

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
  const { activePage, editMode, isFmEditSession, canEditRoute, updateDraft } = useCms();
  const canManageNewsletters = editMode && isFmEditSession && canEditRoute('/ipb');

  const [openMenu, setOpenMenu] = useState<'departments' | null>(null);
  const [activeIssueIdx, setActiveIssueIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right' | null>(null);

  // IPB Weekly Newsletter Manager modal state (FM Edit Mode only)
  const [managerOpen, setManagerOpen] = useState(false);
  const [editingIssueId, setEditingIssueId] = useState<string | null>(null);
  const [formShortLabel, setFormShortLabel] = useState('');
  const [formDate, setFormDate] = useState('');
  const [formTitle, setFormTitle] = useState('416-IPB Newsletter');
  const [formUrl, setFormUrl] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Internal Press Bureau · Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/ipb-logo.png';
  }, []);

  const newsletters = useMemo<NewsletterIssue[]>(() => {
    const raw = activePage.text_overrides?.[IPB_NEWSLETTERS_KEY]?.text;
    if (!raw) return DEFAULT_NEWSLETTERS;
    try {
      const parsed = JSON.parse(raw) as NewsletterIssue[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.slice(0, MAX_NEWSLETTER_ISSUES);
      }
    } catch {
      // Fallback to default archive if corrupted
    }
    return DEFAULT_NEWSLETTERS;
  }, [activePage.text_overrides]);

  const safeIssueIdx = Math.min(activeIssueIdx, Math.max(0, newsletters.length - 1));
  const activeIssue = newsletters[safeIssueIdx] ?? DEFAULT_NEWSLETTERS[0];

  const saveNewsletterList = (nextList: NewsletterIssue[]) => {
    const trimmed = nextList.slice(0, MAX_NEWSLETTER_ISSUES);
    updateDraft((prev) => ({
      ...prev,
      text_overrides: {
        ...prev.text_overrides,
        [IPB_NEWSLETTERS_KEY]: {
          text: JSON.stringify(trimmed),
        },
      },
    }));
  };

  const openNewIssueForm = () => {
    const today = formatTodayLabels();
    setEditingIssueId(null);
    setFormShortLabel(today.shortLabel);
    setFormDate(today.fullDate);
    setFormTitle('416-IPB Newsletter');
    setFormUrl('');
    setFormError(null);
    setManagerOpen(true);
  };

  const openEditIssueForm = (issue: NewsletterIssue) => {
    setEditingIssueId(issue.id);
    setFormShortLabel(issue.shortLabel);
    setFormDate(issue.date);
    setFormTitle(issue.title);
    setFormUrl(issue.openUrl || issue.embedUrl);
    setFormError(null);
    setManagerOpen(true);
  };

  const handleSaveIssue = () => {
    const shortLabel = formShortLabel.trim();
    const date = formDate.trim() || shortLabel;
    const title = formTitle.trim() || '416-IPB Newsletter';
    const rawUrl = formUrl.trim();
    if (!shortLabel) {
      setFormError('Enter a tab date label (e.g. Dec 16, 2026).');
      return;
    }
    if (!rawUrl || !/^https?:\/\//i.test(rawUrl)) {
      setFormError('Enter a valid Google Drive share link or direct PDF URL (https://...).');
      return;
    }
    const { embedUrl, openUrl } = normalizeNewsletterUrls(rawUrl);

    if (editingIssueId) {
      const updated = newsletters.map((n) =>
        n.id === editingIssueId
          ? { ...n, shortLabel, date, title, embedUrl, openUrl }
          : n
      );
      saveNewsletterList(updated);
    } else {
      const newIssue: NewsletterIssue = {
        id: `issue-${Date.now().toString(36)}`,
        shortLabel,
        title,
        date,
        edition: 'Weekly Dispatch',
        embedUrl,
        openUrl,
      };
      // Prepend newest issue and drop the oldest so exactly 4 issues remain
      const next = [newIssue, ...newsletters].slice(0, MAX_NEWSLETTER_ISSUES);
      saveNewsletterList(next);
      setActiveIssueIdx(0);
    }
    setEditingIssueId(null);
    setFormUrl('');
    setFormError(null);
  };

  const handleDeleteIssue = (id: string) => {
    if (newsletters.length <= 1) return;
    const next = newsletters.filter((n) => n.id !== id);
    saveNewsletterList(next);
    setActiveIssueIdx(0);
    if (editingIssueId === id) {
      setEditingIssueId(null);
    }
  };

  const handleResetNewsletters = () => {
    updateDraft((prev) => {
      const nextOverrides = { ...prev.text_overrides };
      delete nextOverrides[IPB_NEWSLETTERS_KEY];
      return { ...prev, text_overrides: nextOverrides };
    });
    setActiveIssueIdx(0);
    setEditingIssueId(null);
  };

  const handleSelectIssue = (idx: number) => {
    if (idx === safeIssueIdx) return;
    setSwipeDir(idx > safeIssueIdx ? 'left' : 'right');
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
              <div className="absolute top-full left-1/2 mt-2.5 grid w-[490px] -translate-x-1/2 grid-cols-2 gap-1 rounded-2xl border border-[#e5d8c5]/15 bg-[#12100e]/95 p-2 shadow-2xl backdrop-blur-xl">
                {CORE_DEPARTMENTS.map((dept) => {
                  const isActive = dept.path === '/ipb';
                  return (
                    <button
                      key={dept.path}
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        if (!isActive) flipTo(dept.path);
                      }}
                      className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs transition-colors ${isActive ? dept.activeClass : dept.colorClass}`}>
                      <img src={dept.logo} alt="" width={20} height={20} className="h-5 w-5 shrink-0 rounded-sm object-contain" />
                      <span className="truncate">{dept.label}</span>
                    </button>
                  );
                })}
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

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
            {canManageNewsletters ? (
              <button
                type="button"
                data-cms-ui="true"
                onClick={openNewIssueForm}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white px-4 py-2 text-xs font-semibold text-[#0b0b0c] transition hover:bg-zinc-200"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Manage Weekly Issues ({newsletters.length}/{MAX_NEWSLETTER_ISSUES})</span>
              </button>
            ) : null}

            <a
              href={activeIssue.openUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#e5d8c5]/25 px-4 py-2 text-xs font-medium text-[#f3ece1] transition hover:border-[#d94e34] hover:bg-[#d94e34]/15"
            >
              <FileText className="h-3.5 w-3.5 text-[#e85d42]" aria-hidden="true" />
              <span>Open {activeIssue.shortLabel} PDF</span>
              <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Issue Selector Strip (Rolling 4-Issue Archive) */}
        <div
          role="tablist"
          aria-label="Published IPB Newsletters"
          className="mb-8 flex flex-wrap items-center gap-2 border-b border-[#e5d8c5]/15 pb-4"
        >
          {newsletters.map((issue, idx) => {
            const isSelected = idx === safeIssueIdx;
            return (
              <div key={issue.id} className="inline-flex items-center gap-1">
                <button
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
                {canManageNewsletters ? (
                  <button
                    type="button"
                    data-cms-ui="true"
                    onClick={() => openEditIssueForm(issue)}
                    title={`Edit ${issue.shortLabel}`}
                    className="rounded-full border border-white/15 bg-[#121214] p-1.5 text-zinc-300 transition hover:bg-white/15 hover:text-white"
                  >
                    <Pencil className="h-3 w-3" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            );
          })}
        </div>

        {/* FM Weekly Newsletter Manager Modal (Edit Mode Only) */}
        {canManageNewsletters && managerOpen ? (
          <div
            data-cms-ui="true"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setManagerOpen(false);
            }}
          >
            <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#121214] text-zinc-100 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    IPB Weekly Newsletter Manager
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    Keeps a rolling window of {MAX_NEWSLETTER_ISSUES} issues. Publishing a new week automatically rotates out the oldest issue.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setManagerOpen(false)}
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
                  aria-label="Close newsletter manager"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="max-h-[75vh] space-y-5 overflow-y-auto p-5">
                {/* Active Rolling 4 List */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                      Active Issues ({newsletters.length} / {MAX_NEWSLETTER_ISSUES})
                    </span>
                    <button
                      type="button"
                      onClick={handleResetNewsletters}
                      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] text-zinc-400 hover:bg-white/10 hover:text-white"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      Reset Defaults
                    </button>
                  </div>
                  <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-[#0b0b0c]">
                    {newsletters.map((issue, idx) => (
                      <div
                        key={issue.id}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-white">
                              {issue.shortLabel}
                            </span>
                            {idx === 0 ? (
                              <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-medium text-zinc-200">
                                Latest
                              </span>
                            ) : null}
                            {idx === MAX_NEWSLETTER_ISSUES - 1 && !editingIssueId ? (
                              <span className="rounded bg-red-500/15 px-1.5 py-0.5 text-[10px] font-medium text-red-300">
                                Next to rotate out
                              </span>
                            ) : null}
                          </div>
                          <div className="truncate text-[11px] text-zinc-400">
                            {issue.title} · {issue.date}
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() => openEditIssueForm(issue)}
                            className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
                            title="Edit issue"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            disabled={newsletters.length <= 1}
                            onClick={() => handleDeleteIssue(issue.id)}
                            className="rounded-lg p-1.5 text-zinc-400 hover:bg-red-500/15 hover:text-red-300 disabled:opacity-30"
                            title="Remove issue"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Add / Edit Form */}
                <div className="space-y-3 rounded-xl border border-white/10 bg-[#18181b] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white">
                      {editingIssueId ? 'Edit Issue' : "Add This Week's Issue"}
                    </span>
                    {editingIssueId ? (
                      <button
                        type="button"
                        onClick={openNewIssueForm}
                        className="text-[11px] text-zinc-400 hover:text-white"
                      >
                        Switch to Add New
                      </button>
                    ) : null}
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[11px] text-zinc-400">
                        Tab Date Label
                      </label>
                      <input
                        type="text"
                        value={formShortLabel}
                        onChange={(e) => setFormShortLabel(e.target.value)}
                        placeholder="Dec 16, 2026"
                        className="w-full rounded-lg border border-white/15 bg-[#0b0b0c] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-white/40 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] text-zinc-400">
                        Full Date
                      </label>
                      <input
                        type="text"
                        value={formDate}
                        onChange={(e) => setFormDate(e.target.value)}
                        placeholder="December 16, 2026"
                        className="w-full rounded-lg border border-white/15 bg-[#0b0b0c] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-white/40 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] text-zinc-400">
                      Issue Title
                    </label>
                    <input
                      type="text"
                      value={formTitle}
                      onChange={(e) => setFormTitle(e.target.value)}
                      placeholder="416-IPB Newsletter"
                      className="w-full rounded-lg border border-white/15 bg-[#0b0b0c] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-white/40 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] text-zinc-400">
                      Google Drive Share Link or Direct PDF URL
                    </label>
                    <input
                      type="url"
                      value={formUrl}
                      onChange={(e) => setFormUrl(e.target.value)}
                      placeholder="https://drive.google.com/file/d/.../view?usp=sharing"
                      className="w-full rounded-lg border border-white/15 bg-[#0b0b0c] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-white/40 focus:outline-none"
                    />
                    <p className="mt-1 text-[11px] text-zinc-500">
                      Google Drive share links are automatically converted into embedded reader previews.
                    </p>
                  </div>

                  {!editingIssueId && newsletters.length >= MAX_NEWSLETTER_ISSUES ? (
                    <div className="rounded-lg border border-white/10 bg-[#0b0b0c] px-3 py-2 text-[11px] text-zinc-300">
                      Adding this issue will automatically remove the oldest issue (
                      <strong className="text-white">
                        {newsletters[newsletters.length - 1]?.shortLabel}
                      </strong>
                      ) to keep {MAX_NEWSLETTER_ISSUES} active issues.
                    </div>
                  ) : null}

                  {formError ? (
                    <div className="text-xs text-red-400">{formError}</div>
                  ) : null}

                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setManagerOpen(false)}
                      className="rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-zinc-300 hover:bg-white/10"
                    >
                      Done
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveIssue}
                      className="rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#0b0b0c] hover:bg-zinc-200"
                    >
                      {editingIssueId ? 'Save Issue Changes' : 'Add Issue (Rotate Oldest)'}
                    </button>
                  </div>
                </div>

                <p className="text-[11px] text-zinc-500">
                  Changes are staged in your current draft. Click <strong className="text-zinc-300">Save &amp; Publish</strong> in the top editor bar when ready to push live.
                </p>
              </div>
            </div>
          </div>
        ) : null}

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
