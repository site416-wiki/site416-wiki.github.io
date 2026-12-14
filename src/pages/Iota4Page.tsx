import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ChevronRight,
  ExternalLink,
  Maximize,
  Pause,
  Play,
  Search,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { SubfactionsMenu } from '../components/SubfactionsMenu';

interface IotaSub {
  id: string;
  heading: string;
  entries: string[];
}

interface IotaTab {
  id: string;
  shortTitle: string;
  title: string;
  subsections: IotaSub[];
}

const PRIMARY_DUTIES = [
  'Infiltration and dismantling of anomalous cults and religious Groups of Interest',
  'Suppression of occult rituals and memetic weaponization',
  'Seizure of artifacts, codices, and high-risk persons of interest',
  'Elimination of cult leaders and ritual architects',
  'Field deployment with minimal oversight, prioritizing results over visibility',
];

const IOTA_DIVISIONS = [
  {
    code: 'CORE',
    tabId: 'core',
    name: 'Core Division',
    subtitle: 'Primary Cult Suppression & Thaumaturgic Operations',
    img: '/images/iota4-squad.jpg',
    width: 1024,
    height: 587,
    alt: 'Task Force Iota-4 Core Division Five-Operative Formation',
    description:
      'The operational backbone of Task Force Iota-4. Core personnel execute pre-emptive cult suppression, black-ops field deployments, ritual disruption, and thaumaturgic containment using TYPE-S Scranton Reality Anchors, Asheworth-Rivera Conduits, and VERITAS imagers under organisation-wide SOP and Codex doctrine.',
  },
  {
    code: 'COTV',
    tabId: 'cotv',
    name: 'Council Of The Veil',
    subtitle: 'Diplomatic Representation & External Relations',
    img: '/images/iota4-fog.jpg',
    width: 1280,
    height: 497,
    alt: 'Council Of The Veil Silhouetted Lineup in Fog',
    description:
      'Task Force Iota-4’s specialized diplomatic support subdivision, representing the Veil during formal discussions, negotiations, and allied engagements. COTV maintains records of external organisations, diplomatic relations, and official communications in direct support of the Co-ordination Bureau.',
  },
  {
    code: 'IOD',
    tabId: 'iod',
    name: 'Internal Oversight Division',
    subtitle: 'Confidential Investigations & Policy Compliance',
    img: '/images/iota4-huddle.jpg',
    width: 640,
    height: 568,
    alt: 'Internal Oversight Division Briefing Huddle',
    description:
      'Born from Operation Oversight, the Internal Oversight Division operates independently of routine field work to safeguard organisational integrity. Organized across IOD Control, IOD Regulators, and IOD Observers, the branch conducts impartial internal investigations, protects classified intelligence, and enforces operational security.',
  },
  {
    code: 'VG',
    tabId: 'vg',
    name: 'Veil Guard',
    subtitle: 'Elite Internal Close-Protection Corps',
    img: '/images/iota4-shields.jpg',
    width: 1324,
    height: 794,
    alt: 'Veil Guard Ballistic Shield Protection Detail',
    description:
      'Established after high-risk convoy ambushes exposed vulnerabilities around command movements, Veil Guard is an elite close-protection corps structured across Veil Guard Control, Veil Guard Lead, and Veil Guard Foundation. Operatives specialize in protective escorts, access enforcement, and defensive intervention for designated leadership.',
  },
];

const LEADERSHIP_TIERS = [
  {
    branch: 'Veil Command (VC)',
    accent: 'border-violet-400/70 text-violet-300',
    roles: ['Warden Of The Veil', 'Commander Of The Veil'],
  },
  {
    branch: 'Coordination Bureau (CB)',
    accent: 'border-purple-400/60 text-purple-300',
    roles: ['Drift Overseer', 'Drift Coordinator', 'Drift Controller'],
  },
  {
    branch: 'Mission Control (MC)',
    accent: 'border-fuchsia-400/50 text-fuchsia-300',
    roles: ['Veer Executor', 'Veer Striker', 'Veer Threader'],
  },
];

const CANDIDATE_PROFILE = [
  {
    title: 'Level 3+ Clearance',
    detail: 'Proven field experience operating across high-risk Foundation environments.',
  },
  {
    title: 'Psychological Resilience',
    detail: 'Verified composure under esoteric, cognitohazardous, and occult pressure.',
  },
  {
    title: 'Esoteric Contact',
    detail: 'Prior exposure to cultic anomalies or SCP-related religious phenomena.',
  },
  {
    title: 'Blackout Autonomy',
    detail: 'The ability to operate alone, unseen, and without hesitation.',
  },
];

const RECRUITMENT_POSTERS = [
  {
    img: '/images/iota4-poster-see.jpg',
    width: 301,
    height: 512,
    title: 'We See You',
    caption: 'Surveillance and pre-emptive identification of occult networks.',
  },
  {
    img: '/images/iota4-poster-last.jpg',
    width: 321,
    height: 512,
    title: 'Built To Last',
    caption: 'Conditioned to endure blackout deployments without backup.',
  },
  {
    img: '/images/iota4-poster-alone.jpg',
    width: 768,
    height: 476,
    title: 'No. You Aren’t Alone.',
    caption: 'Operating along the edge of the Veil wherever anomalies stir.',
  },
];

function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function CustomVeilVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    const next = Number(e.target.value);
    if (v && Number.isFinite(next)) {
      v.currentTime = next;
      setCurrentTime(next);
    }
  };

  const handleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen?.().catch(() => {});
    }
  };

  const pct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      ref={containerRef}
      className="group relative overflow-hidden rounded-2xl border border-violet-300/20 bg-black shadow-2xl"
    >
      <video
        ref={videoRef}
        playsInline
        preload="metadata"
        poster="/images/iota4-mountains.jpg"
        onClick={togglePlay}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
        className="aspect-video w-full cursor-pointer object-cover"
      >
        <source src="/media/iota4-video.mov" type="video/quicktime" />
        <source src="/media/iota4-video.mov" type="video/mp4" />
      </video>

      {/* Center Play Overlay when paused */}
      {!playing ? (
        <button
          type="button"
          onClick={togglePlay}
          aria-label="Play Iota-4 field video"
          className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-violet-300/40 bg-[#140e24]/80 text-white backdrop-blur-md transition-transform hover:scale-105 hover:bg-violet-500/80 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
        >
          <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
        </button>
      ) : null}

      {/* Sleek Custom Ultraviolet Control Bar */}
      <div
        className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07050c]/95 via-[#07050c]/65 to-transparent px-4 pt-8 pb-3 transition-opacity duration-200 ${
          playing ? 'opacity-0 group-hover:opacity-100 focus-within:opacity-100' : 'opacity-100'
        }`}
      >
        {/* Progress Scrubber */}
        <div className="relative mb-2.5 flex items-center">
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-300"
              style={{ width: `${pct}%` }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            aria-label="Seek video"
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </div>

        <div className="flex items-center justify-between gap-3 text-xs text-white/90">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? 'Pause video' : 'Play video'}
              className="rounded-full p-1 transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              {playing ? (
                <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              )}
            </button>
            <span className="text-[11px] font-medium text-violet-100/85 tabular-nums">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute video' : 'Mute video'}
              className="rounded-full p-1 transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              {muted ? (
                <VolumeX className="h-4 w-4 text-white/70" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4 text-violet-200" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={handleFullscreen}
              aria-label="Fullscreen video"
              className="rounded-full p-1 transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              <Maximize className="h-3.5 w-3.5 text-white/80" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function highlightViolet(text: string, query: string) {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="rounded bg-violet-400/30 px-0.5 text-violet-100">
        {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

export default function Iota4Page() {
  const { flipTo } = usePageFlip();
  const [tabs, setTabs] = useState<IotaTab[]>([]);
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right'>('left');
  const [query, setQuery] = useState('');
  const [expandedSubs, setExpandedSubs] = useState<Record<string, boolean>>({});
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  useEffect(() => {
    document.title = 'Iota-4 “Veilrunners” | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/iota4-logo.png';
    window.scrollTo(0, 0);

    let mounted = true;
    import('../data/iota4-handbook.json').then((mod) => {
      if (mounted) setTabs(mod.default as IotaTab[]);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useLayoutEffect(() => {
    const updatePill = () => {
      const btn = tabRefs.current[activeTabIdx];
      if (btn) {
        setPillStyle({ left: btn.offsetLeft, width: btn.offsetWidth });
      }
    };
    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [activeTabIdx, tabs.length]);

  const handleSelectTab = (idx: number) => {
    if (idx === activeTabIdx) return;
    setSwipeDir(idx > activeTabIdx ? 'left' : 'right');
    setActiveTabIdx(idx);
  };

  const jumpToDivisionRecords = (tabId: string) => {
    const idx = tabs.findIndex((t) => t.id === tabId);
    if (idx !== -1) {
      setQuery('');
      handleSelectTab(idx);
    }
    const el = document.getElementById('iota4-records');
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const toggleSub = (id: string) => {
    setExpandedSubs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    const matches: { tabTitle: string; sub: IotaSub }[] = [];
    for (const tab of tabs) {
      for (const sub of tab.subsections) {
        if (
          sub.heading.toLowerCase().includes(q) ||
          sub.entries.some((e) => e.toLowerCase().includes(q))
        ) {
          matches.push({ tabTitle: tab.shortTitle, sub });
        }
      }
    }
    return matches;
  }, [query, tabs]);

  const activeTab = tabs[activeTabIdx] ?? tabs[0];

  return (
    <div id="top" className="min-h-screen bg-[#07050c] text-white">
      {/* FULL-BLEED ULTRAVIOLET BLACK-OPS HERO */}
      <section className="relative h-screen min-h-[700px] w-full bg-[#07050c]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/iota4-hero.jpg"
            alt="Task Force Iota-4 Veilrunners Command Formation"
            width={1024}
            height={613}
            className="h-full w-full object-cover object-center [filter:brightness(0.76)_contrast(1.08)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(7,5,12,0.82) 0%, rgba(7,5,12,0.12) 32%, rgba(7,5,12,0.22) 72%, rgba(7,5,12,0.98) 100%)',
            }}
          />
        </div>

        {/* Monumental Display Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[14%] z-10 flex flex-col items-center px-4 text-center select-none"
        >
          <span className="bg-gradient-to-b from-white/95 via-violet-200/65 to-violet-500/10 bg-clip-text text-[clamp(80px,18vw,255px)] leading-[0.86] font-black tracking-[0.04em] text-transparent uppercase">
            IOTA-4
          </span>
        </div>

        {/* CENTERED 3-COLUMN NAVBAR */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="/images/iota4-logo.png"
              alt="Task Force Iota-4 Official Emblem"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Iota-4 “Veilrunners”
            </span>
          </a>

          <nav
            aria-label="Iota-4 Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-violet-300/20 bg-[#140e24]/70 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <SubfactionsMenu currentPath="/subfactions/iota-4" />
            <a href="#iota4-divisions" className="transition-colors hover:text-white">
              Divisions
            </a>
            <a href="#iota4-leadership" className="transition-colors hover:text-white">
              Leadership
            </a>
            <a href="#iota4-records" className="transition-colors hover:text-white">
              Records
            </a>
            <a href="#iota4-join" className="transition-colors hover:text-white">
              Apply
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/SFp9GfMmdX"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/20 bg-[#140e24]/70 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-violet-300/20 bg-[#140e24]/70 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:flex"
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

        {/* Centered Motto */}
        <div className="pointer-events-none absolute inset-x-0 bottom-10 z-20 flex flex-col items-center px-6 text-center">
          <p
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
            className="text-lg italic tracking-wide text-violet-100/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-2xl"
          >
            “If you want to matter, step into the Veil…”
          </p>
        </div>
      </section>

      {/* MANDATE, PRIMARY DUTIES & COMPACT ANIMATED BANNER */}
      <section id="iota4-mandate" className="mx-auto max-w-[1400px] px-6 py-20 sm:px-12">
        <div className="grid gap-12 border-b border-violet-300/10 pb-14 lg:grid-cols-[1fr_1.45fr] lg:items-start">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Task Force Iota-4 “Veilrunners”
            </h1>
            <p className="mt-4 text-xs font-semibold tracking-wider text-violet-300/80 uppercase">
              Special Operations Cult Suppression Unit
            </p>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-white/78">
            <p>
              <strong className="text-white">Task Force Iota-4</strong> is a black-ops Mobile Task
              Force unit operating on the fringe of the unexplained with one directive: seek out
              and destroy para-esoteric threats before they breach containment. From the Children
              of the Scarlet King to emerging thaumaturgic sects, Iota-4 hunts cults that threaten{' '}
              <strong className="text-violet-300">“The Veil”</strong> and destabilize reality.
            </p>
            <p>
              This is not a reaction force. Iota-4 strikes pre-emptively to erase the rot before it
              festers, running in hostile zones under blackout conditions against entities that do
              not follow any training manual.
            </p>
            <p className="border-l-2 border-violet-400/60 pl-4 text-xs font-medium text-violet-200/90">
              We don’t wear insignia. We don’t file mission reports in triplicate. We don’t call
              for backup.
            </p>
          </div>
        </div>

        {/* Primary Duties Paired Beside Compact Veilrunners GIF */}
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.2fr_420px]">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">Primary Duties</h2>
            <div className="mt-5 divide-y divide-white/10 border-y border-white/10">
              {PRIMARY_DUTIES.map((duty) => (
                <div key={duty} className="py-3.5 text-sm text-white/80">
                  {duty}
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-violet-300/20 bg-[#0e0a18]">
            <img
              src="/images/iota4-banner.gif"
              alt="Task Force Iota-4 Veilrunners Animated Transmission"
              width={480}
              height={270}
              loading="lazy"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* FOUR DIVISIONS (STAGGERED EDITORIAL PAIRS WITH HQ IMAGERY) */}
      <section
        id="iota4-divisions"
        className="mx-auto max-w-[1400px] border-t border-violet-300/10 px-6 py-20 sm:px-12"
      >
        <div className="border-b border-violet-300/10 pb-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Divisions</h2>
        </div>

        <div className="divide-y divide-white/10">
          {IOTA_DIVISIONS.map((div, idx) => (
            <div
              key={div.code}
              className={`grid items-center gap-10 py-12 lg:gap-14 ${
                idx % 2 === 1 ? 'lg:grid-cols-[1fr_520px]' : 'lg:grid-cols-[520px_1fr]'
              }`}
            >
              <div
                className={`overflow-hidden rounded-2xl border border-violet-300/15 bg-[#0e0a18] ${
                  idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <img
                  src={div.img}
                  alt={div.alt}
                  width={div.width}
                  height={div.height}
                  loading="lazy"
                  className="h-auto w-full object-cover"
                />
              </div>

              <div
                className={`border-l-2 border-violet-400/60 pl-5 ${
                  idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <span className="text-xs font-extrabold tracking-widest text-violet-300">
                  {div.code}
                </span>
                <h3 className="mt-1 text-2xl font-bold text-white">{div.name}</h3>
                <p className="mt-1 text-xs font-medium text-violet-200/70">{div.subtitle}</p>
                <p className="mt-4 text-sm leading-relaxed text-white/75">{div.description}</p>
                <button
                  type="button"
                  onClick={() => jumpToDivisionRecords(div.tabId)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 transition-colors hover:text-violet-200 focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:outline-none"
                >
                  View {div.code} Documentation
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FIELD BROADCAST VIDEO & RECRUITMENT POSTERS */}
      <section className="mx-auto max-w-[1400px] space-y-12 border-t border-violet-300/10 px-6 py-20 sm:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.35fr]">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Field Broadcasts &amp; Dispatches
            </h2>
            <p className="text-sm leading-relaxed text-white/75">
              Official deployment footage and internal visual dispatches from Task Force Iota-4
              operations across Site-416 and surrounding anomalous zones.
            </p>
            <div className="overflow-hidden rounded-2xl border border-violet-300/15 bg-[#0e0a18]">
              <img
                src="/images/iota4-veilrunners.jpg"
                alt="Veil Runners Glowing Violet Banner"
                width={916}
                height={266}
                loading="lazy"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          <CustomVeilVideo />
        </div>

        <div className="grid items-start gap-8 border-t border-white/10 pt-12 md:grid-cols-[1fr_1fr_1.55fr]">
          {RECRUITMENT_POSTERS.map((p) => (
            <article key={p.title}>
              <div className="overflow-hidden rounded-2xl border border-violet-300/15 bg-[#0e0a18]">
                <img
                  src={p.img}
                  alt={p.title}
                  width={p.width}
                  height={p.height}
                  loading="lazy"
                  className="h-auto w-full object-cover"
                />
              </div>
              <h3 className="mt-3 text-base font-bold text-white">{p.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-white/60">{p.caption}</p>
            </article>
          ))}
        </div>
      </section>

      {/* LEADERSHIP STRUCTURE */}
      <section
        id="iota4-leadership"
        className="mx-auto max-w-[1400px] border-t border-violet-300/10 px-6 py-20 sm:px-12"
      >
        <div className="border-b border-violet-300/10 pb-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Leadership Structure
          </h2>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {LEADERSHIP_TIERS.map((tier) => (
            <div key={tier.branch} className={`border-l-2 pl-5 ${tier.accent}`}>
              <h3 className="text-lg font-bold">{tier.branch}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                {tier.roles.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* SEARCHABLE RECORDS PORTAL (CORE, COTV, IOD, VEIL GUARD, THAUMATURGY) */}
      <section
        id="iota4-records"
        className="mx-auto max-w-[1400px] border-t border-violet-300/10 px-6 py-20 sm:px-12"
      >
        <div className="flex flex-col justify-between gap-6 border-b border-violet-300/10 pb-8 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Internal Records &amp; Division Codices
            </h2>
            <a
              href="https://records.iota-4.org/en/home"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 hover:text-violet-200"
            >
              records.iota-4.org
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-white/45"
              aria-hidden="true"
            />
            <label htmlFor="iota4-search" className="sr-only">
              Search Iota-4 Records
            </label>
            <input
              id="iota4-search"
              type="search"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Core, COTV, IOD, VG…"
              className="w-full rounded-full border border-violet-300/20 bg-white/[0.04] py-2 pr-4 pl-9 text-xs text-white placeholder:text-white/40 focus:border-violet-400/50 focus:outline-none"
            />
          </div>
        </div>

        {searchResults ? (
          <div className="mt-8">
            <p className="mb-4 text-xs text-white/50 tabular-nums">
              {searchResults.length} matching {searchResults.length === 1 ? 'entry' : 'entries'}
            </p>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {searchResults.map(({ tabTitle, sub }) => (
                <div key={`${tabTitle}-${sub.id}`} className="py-6">
                  <div className="text-[11px] font-medium tracking-wider text-violet-300/70 uppercase">
                    {tabTitle}
                  </div>
                  <h3 className="mt-1 text-lg font-semibold text-white">
                    {highlightViolet(sub.heading, query)}
                  </h3>
                  <div className="mt-3 space-y-2 text-sm leading-relaxed text-white/75">
                    {sub.entries.map((entry, i) => (
                      <p key={i}>{highlightViolet(entry, query)}</p>
                    ))}
                  </div>
                </div>
              ))}
              {searchResults.length === 0 ? (
                <p className="py-10 text-center text-sm text-white/50">
                  No matching entries in Iota-4 records.
                </p>
              ) : null}
            </div>
          </div>
        ) : activeTab ? (
          <div className="mt-8">
            <div className="max-w-full overflow-x-auto pb-2">
              <div className="relative inline-flex items-center gap-1 rounded-full border border-violet-300/15 bg-white/[0.03] p-1">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1 bottom-1 rounded-full bg-violet-400 transition-all duration-300 ease-out"
                  style={{ left: pillStyle.left, width: pillStyle.width }}
                />
                {tabs.map((tab, idx) => (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => handleSelectTab(idx)}
                    className={`relative z-10 shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                      activeTabIdx === idx ? 'text-[#07050c]' : 'text-white/65 hover:text-white'
                    }`}
                  >
                    {tab.shortTitle}
                  </button>
                ))}
              </div>
            </div>

            <div
              key={activeTab.id}
              className={`mt-8 ${
                swipeDir === 'left' ? 'animate-swipe-left' : 'animate-swipe-right'
              }`}
            >
              <div className="divide-y divide-white/10 border-y border-white/10">
                {activeTab.subsections.map((sub) => {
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
                            isOpen ? 'rotate-90 text-violet-300' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen ? (
                        <div className="space-y-2.5 border-l-2 border-violet-400/40 pb-6 pl-4 text-sm leading-relaxed text-white/75">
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
          <p className="mt-8 text-sm text-white/50">Loading Iota-4 records…</p>
        )}
      </section>

      {/* ICA-STYLE HOW TO JOIN FOOTER */}
      <footer
        id="iota4-join"
        className="mx-auto max-w-[1400px] border-t border-violet-300/10 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">Step Into the Veil</h2>
            <p className="mt-3 text-sm text-white/65">
              The cults are moving. The Veil is thinning. Submit an entry application or join the
              official Iota-4 Discord server.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://apply.iota-4.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                Entry Applications
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://discord.gg/SFp9GfMmdX"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-violet-300/30 bg-violet-400/10 px-6 py-2.5 text-xs font-semibold text-violet-200 transition-colors hover:bg-violet-400/20 focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:outline-none"
              >
                Join Iota-4 Discord
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {CANDIDATE_PROFILE.map((c) => (
              <div key={c.title} className="border-l-2 border-violet-400/60 pl-4">
                <p className="text-sm font-bold text-white">{c.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-white/65">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
