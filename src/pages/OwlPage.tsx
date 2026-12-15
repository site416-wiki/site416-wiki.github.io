import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ExternalLink, Maximize, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { SubfactionsMenu } from '../components/SubfactionsMenu';

interface SubunitItem {
  name: string;
  desc: string;
}

interface BranchTab {
  id: string;
  label: string;
  role: string;
  summary: string;
  subunits: SubunitItem[];
  links: { label: string; url: string }[];
}

const BRANCH_TABS: BranchTab[] = [
  {
    id: 'gtd',
    label: 'Ground Team Division',
    role: 'Main Combative Force & Specialists',
    summary:
      'The Order’s main combat division, deploying for site security, civil asset protection, and direct action against external threats. Reaching [E3] First Class Operative unlocks up to two specialized roles via dedicated training.',
    subunits: [
      {
        name: 'Bruisers',
        desc: 'Close-quarters assault specialists equipped with Spas-12, AA-12, and SMGs for flanking and direct breaches.',
      },
      {
        name: 'Cauterizers',
        desc: 'Combat medics trained by the Mortician Wing providing urgent frontline aid, personnel recovery, and gear salvage (requires Medical License).',
      },
      {
        name: 'Automatic Squad Gunners (ASG)',
        desc: 'Heavy suppressive fire specialists covering retreats and assaults (limited to 2 active ASGs per deployment).',
      },
      {
        name: 'Field Engineering Specialists (FES)',
        desc: 'Infrastructure repair, fortification, mechanical maintenance, and controlled field demolitions.',
      },
      {
        name: 'Communications & Reconnaissance Officers (CRO)',
        desc: 'E5+ NCO/Officer watch leads coordinating deployments and external radio communications with FN FAL rifles.',
      },
    ],
    links: [
      {
        label: 'Ground Team Application',
        url: 'https://docs.google.com/forms/d/e/1FAIpQLScuVV1mkFMXRPmxKEjPDxuT1sFITbLNf11h4_5w3yRw4X4JrA/viewform?usp=preview',
      },
    ],
  },
  {
    id: 'iron-lotus',
    label: 'Iron Lotus Battalion',
    role: 'Elite Combat Battalion & STRIKE Team 0106',
    summary:
      'An elite unit within the Ground Team Division handling high-resistance operations, internal security, deep reconnaissance, and Arctic STRIKE deployments.',
    subunits: [
      {
        name: 'Tempest Squad Division',
        desc: 'The Order’s premier offensive support unit, also tasked with internal security, supervising high-priority civil operations, and hunting traitor cells.',
      },
      {
        name: 'The Vanguard Brigade',
        desc: 'Heavy-purpose defensive and high-threat entity response operators (deployed in groups of up to 3 on standard deployments).',
      },
      {
        name: 'The Geist Corp',
        desc: 'Trusted covert reconnaissance specialists operating behind enemy lines to locate rival facilities and outposts.',
      },
      {
        name: 'STRIKE Team 0106 “Remembrance”',
        desc: 'Arctic emergency squadron operating across Svalbard and Siberia: Trench Raider “Spearhead,” Honor Guard “Phalanx,” Marksman “Remover,” Endbringer Juggernaut “Iron Coffin,” and “Paracelsus” Combat Medic.',
      },
    ],
    links: [
      {
        label: 'MR Application',
        url: 'https://docs.google.com/forms/d/e/1FAIpQLSf8CwU50uE-1-cpuAABCNNgUxOmIiP8Ti8OPMDXloUOTKaolQ/viewform?usp=sharing&ouid=113895678342768085495',
      },
    ],
  },
  {
    id: 'mortician',
    label: 'The Order’s Mortician Wing',
    role: 'Research, Occult Detection & Medical Affairs',
    summary:
      'The Order’s research, medical, and anomaly investigation arm, structured across remote researchers, first-response investigators, and hazardous threat suppression teams.',
    subunits: [
      {
        name: 'Central Health Organization & Institute of Research (CHOIR)',
        desc: 'Primary anomalous R&D leadership collecting remote field intelligence, directing Mortician Wing cells, and developing countermeasures.',
      },
      {
        name: 'Occult Detection Department (ODD)',
        desc: 'Entry-level field investigators observing anomalous activity and providing medical care once licensed.',
      },
      {
        name: 'Threat Assessment Group (TAG)',
        desc: 'Specialized rapid-response investigators equipped to confront hostile, unregistered paranormal phenomena in hazardous zones.',
      },
    ],
    links: [
      {
        label: 'Mortician Wing Entry Application',
        url: 'https://docs.google.com/forms/d/e/1FAIpQLSdbKD9ODEnPc5qf98v_sQH23WV4ugNj3NbN0aMS2yuIgVsFnA/viewform?usp=header',
      },
      {
        label: 'OWL Medical License Application',
        url: 'https://docs.google.com/forms/d/e/1FAIpQLSd8bLFpPNtpNDFn_Sk3wTcs3Mli5v8bbLithQacF3ADKSQddQ/viewform?usp=header',
      },
    ],
  },
  {
    id: 'masquerade',
    label: 'The Masquerade',
    role: 'Diplomacy, Intelligence & Witness Protection',
    summary:
      'A secret society of intelligence officers, informants, and protected witnesses uncovering external corruption and guiding High Command decisions in accordance with the Order’s mission.',
    subunits: [
      {
        name: 'Diplomatic & Social Affairs',
        desc: 'Manages external negotiations, formal interviews, and protected witness coordination across Foundation and GoI channels.',
      },
      {
        name: 'Intelligence & Informant Network',
        desc: 'Gathers actionable intelligence on anomalous threats and institutional cover-ups for the Board of Directors.',
      },
    ],
    links: [
      {
        label: 'The Masquerade Interest Form',
        url: 'https://docs.google.com/forms/d/1Q-TQJcx-yo5s7M8gdWYxwKu994IDax3o5oc1QSBTDvA/edit',
      },
    ],
  },
];

const OFFICIAL_DOCS = [
  {
    title: 'The Order of the White Lotus Official Handbook',
    url: 'https://docs.google.com/document/d/1267833bp3ABR5pGP2mSVpl8GYu_CGUGT8XMULFA7j_E/edit?usp=drivesdk',
  },
  {
    title: 'OWL Roleplay Guide (2025)',
    url: 'https://docs.google.com/document/d/1gnwIDzTqDtYKsYTls1Bu5AcslqutqUB1rd9wSa3i21Y/edit?usp=sharing',
  },
  {
    title: 'OWL Mortician Wing Field Operations Manual (2026)',
    url: 'https://docs.google.com/document/d/1vSR03OFH9VnkYUqecdEcjTVpdVo2bGt84sSsKMlKnQ8/edit?usp=drivesdk',
  },
  {
    title: 'Anomaly Report: The Messenger (2026)',
    url: 'https://docs.google.com/document/d/12paipyin5f8un6uXfHPihbGCLn_4cqQiHYPU9AP17lY/edit?usp=sharing',
  },
  {
    title: 'The Message: Echoes of the Past',
    url: 'https://docs.google.com/document/d/1a3k90up1uFPHYlM5l8VZqYNfZyTQmuMhx91qAzpY_fE/edit?usp=drivesdk',
  },
];

function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function OwlPage() {
  const { flipTo } = usePageFlip();
  const [branchIdx, setBranchIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right'>('left');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    document.title = 'Order of the White Lotus | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/owl-logo.png';
    window.scrollTo(0, 0);
  }, []);

  useLayoutEffect(() => {
    const updatePill = () => {
      const btn = tabRefs.current[branchIdx];
      if (btn) {
        setPillStyle({ left: btn.offsetLeft, width: btn.offsetWidth });
      }
    };
    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [branchIdx]);

  const handleSelectBranch = (nextIdx: number) => {
    if (nextIdx === branchIdx) return;
    setSwipeDir(nextIdx > branchIdx ? 'left' : 'right');
    setBranchIdx(nextIdx);
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
    } else {
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const activeBranch = BRANCH_TABS[branchIdx] ?? BRANCH_TABS[0];

  return (
    <div id="top" className="min-h-screen bg-[#08080b] text-[#f2f1ec]">
      {/* FULL-BLEED NIGHT INSERTION HERO */}
      <section className="relative h-screen min-h-[700px] w-full bg-[#08080b]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/owl-hero.jpg"
            alt="Order of the White Lotus Night Helicopter Insertion"
            width={640}
            height={287}
            className="h-full w-full object-cover object-center [filter:brightness(0.86)_contrast(1.06)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,8,11,0.8) 0%, rgba(8,8,11,0.12) 30%, rgba(8,8,11,0.34) 68%, rgba(8,8,11,0.98) 100%)',
            }}
          />
        </div>

        {/* CENTERED 3-COLUMN NAVBAR */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="/images/owl-logo.png"
              alt="Order of the White Lotus Official Emblem"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Order of the White Lotus
            </span>
          </a>

          <nav
            aria-label="Order of the White Lotus Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-white/15 bg-[#121218]/80 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <SubfactionsMenu currentPath="/subfactions/owl" />
            <a href="#owl-mission" className="transition-colors hover:text-white">
              Mission
            </a>
            <a href="#owl-divisions" className="transition-colors hover:text-white">
              Subdivisions
            </a>
            <a href="#owl-dossier" className="transition-colors hover:text-white">
              Archive
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/ZwUQf4eEgR"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#121218]/80 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-white/15 bg-[#121218]/80 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:flex"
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

        {/* MONUMENTAL WHITE LOTUS WORDMARK */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-14 z-20 flex flex-col items-center px-6 text-center select-none"
        >
          <span
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
            className="bg-gradient-to-b from-white via-zinc-200/90 to-zinc-400/20 bg-clip-text text-[clamp(42px,8vw,118px)] leading-[0.9] font-semibold tracking-[0.06em] text-transparent uppercase drop-shadow-[0_12px_36px_rgba(0,0,0,0.92)]"
          >
            Order of the White Lotus
          </span>
          <p className="mt-4 font-mono text-xs tracking-[0.3em] text-white/80 uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            Be Informed · Be Enlightened
          </p>
        </div>
      </section>

      {/* MISSION & ORIGIN */}
      <section id="owl-mission" className="mx-auto max-w-[1400px] px-6 py-24 sm:px-12">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Order of the White Lotus
            </h1>

            <p className="text-base leading-relaxed text-white/80">
              Established in May 2022 as “The New Order,” a rogue splinter group of the UNGOC, the
              Order of the White Lotus seeks to enlighten humanity about the anomalous world. We
              believe there is no true free will in a reality where information is distorted and
              concealed.
            </p>

            <p className="text-sm leading-relaxed text-white/70">
              We defend witnesses and protect the innocent from both anomalous threats and
              organizations that seek to silence or exploit them. Considered rogue by greater
              powers behind the Veil, we fight to preserve the Order, shield humanity, and host
              daily 10+ player deployments, frequent trainings, and structured growth for both
              combatants and roleplayers.
            </p>
          </div>

          <figure className="overflow-hidden border border-white/15">
            <img
              src="/images/owl-chamber.jpg"
              alt="Order of the White Lotus Assembly Beneath the White Lotus Banner"
              width={556}
              height={298}
              className="h-auto w-full object-cover"
            />
          </figure>
        </div>
      </section>

      {/* INTERACTIVE SUBDIVISIONS & DIRECT APPLICATIONS */}
      <section
        id="owl-divisions"
        className="mx-auto max-w-[1400px] space-y-12 border-t border-white/10 px-6 py-24 sm:px-12"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Subdivisions &amp; Applications
          </h2>
          <figure className="hidden overflow-hidden border border-white/15 md:block md:w-72">
            <img
              src="/images/owl-lineup.jpg"
              alt="Order of the White Lotus Ground Team Division Humvee Lineup"
              width={384}
              height={161}
              className="h-auto w-full object-cover"
            />
          </figure>
        </div>

        <div className="max-w-full overflow-x-auto pb-2">
          <div className="relative inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#121218] p-1 font-mono">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 rounded-full bg-white transition-all duration-300 ease-out"
              style={{ left: pillStyle.left, width: pillStyle.width }}
            />
            {BRANCH_TABS.map((tab, idx) => (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => handleSelectBranch(idx)}
                className={`relative z-10 shrink-0 rounded-full px-4 py-1.5 text-xs font-bold tracking-wider uppercase transition-colors ${
                  branchIdx === idx ? 'text-[#08080b]' : 'text-white/70 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div
          key={activeBranch.id}
          className={`space-y-8 ${swipeDir === 'left' ? 'animate-swipe-left' : 'animate-swipe-right'}`}
        >
          <div className="flex flex-col justify-between gap-4 border-l-2 border-white/50 pl-5 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-2">
              <h3 className="text-2xl font-bold text-white">{activeBranch.label}</h3>
              <p className="text-xs font-semibold tracking-wider text-white/55 uppercase">
                {activeBranch.role}
              </p>
              <p className="text-sm leading-relaxed text-white/80">{activeBranch.summary}</p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {activeBranch.links.map((lnk) => (
                <a
                  key={lnk.label}
                  href={lnk.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                >
                  {lnk.label}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="divide-y divide-white/10 border-t border-white/10">
            {activeBranch.subunits.map((sub) => (
              <div
                key={sub.name}
                className="grid gap-3 py-5 lg:grid-cols-[300px_1fr] lg:items-baseline"
              >
                <span className="text-sm font-bold text-white">{sub.name}</span>
                <p className="text-sm leading-relaxed text-white/75">{sub.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIELD FOOTAGE, ANOMALY REPORT & DOCUMENTATION */}
      <section
        id="owl-dossier"
        className="mx-auto max-w-[1400px] space-y-16 border-t border-white/10 px-6 py-24 sm:px-12"
      >
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          {/* CUSTOM FIELD VIDEO PLAYER (ZERO GLOW) */}
          <div className="overflow-hidden border border-white/15 bg-black">
            <div className="relative aspect-video w-full">
              <video
                ref={videoRef}
                src="/media/owl-video.mov"
                playsInline
                preload="metadata"
                onClick={togglePlay}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                className="h-full w-full cursor-pointer object-cover"
              />
              {!isPlaying ? (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label="Play Order of the White Lotus Field Footage"
                  className="absolute inset-0 flex items-center justify-center bg-black/35 transition-colors hover:bg-black/20"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-[#08080b]/85 text-white">
                    <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                  </span>
                </button>
              ) : null}
            </div>
            <div className="flex items-center gap-3 border-t border-white/10 bg-[#0d0d12] px-4 py-2.5 text-xs text-white/80">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="hover:text-white"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
              <span className="font-mono text-[11px] tabular-nums">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
              <input
                type="range"
                min={0}
                max={duration || 100}
                step={0.1}
                value={currentTime}
                aria-label="Seek video"
                onChange={(e) => {
                  const next = Number(e.target.value);
                  if (videoRef.current) videoRef.current.currentTime = next;
                  setCurrentTime(next);
                }}
                className="h-1 flex-1 cursor-pointer accent-white"
              />
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute' : 'Mute'}
                className="hover:text-white"
              >
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => videoRef.current?.requestFullscreen?.()}
                aria-label="Fullscreen"
                className="hover:text-white"
              >
                <Maximize className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* MORTICIAN WING ANOMALY DOSSIER: THE MESSENGER */}
          <div className="space-y-4 border-l-2 border-red-500/60 pl-5">
            <h2 className="text-2xl font-bold text-white">
              Anomaly Report: KTE-15247 “The Messenger”
            </h2>
            <p className="font-mono text-xs text-red-400">
              Threat Response Level: 4 (Severe) · Component Able &amp; Component Baker (“The Lotus Dream”)
            </p>
            <p className="text-sm leading-relaxed text-white/78">
              A three-meter, pitch-dark humanoid manifestation of the Rubicae eldritch entity
              KTE-15247-L’Engle-Corona, connected to the pocket dimension known as “The Lotus
              Dream” via Research Outpost Jericho. Following Incident-15247-38B, the Board of
              Directors halted liquidation attempts after striking a deal with the entity, while
              maintaining specialized Ground Team response protocols for any unauthorized sightings
              on Site-416.
            </p>
            <p className="text-xs italic text-white/60">
              “Five eyes… are the key to uncovering the secrets.”
            </p>
          </div>
        </div>

        {/* OFFICIAL DOCUMENTATION DIRECTORY */}
        <div className="border-t border-white/10 pt-14">
          <h3 className="text-2xl font-bold text-white">Official Documentation</h3>
          <div className="mt-6 grid gap-x-10 gap-y-1 md:grid-cols-2">
            {OFFICIAL_DOCS.map((doc) => (
              <a
                key={doc.title}
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 border-b border-white/10 px-2 py-4 text-sm font-medium text-white/85 transition-colors hover:border-white/30 hover:text-white"
              >
                <span>{doc.title}</span>
                <ExternalLink
                  className="h-3.5 w-3.5 shrink-0 text-white/45 transition-colors group-hover:text-white"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ICA-STYLE HOW TO JOIN FOOTER */}
      <footer
        id="owl-join"
        className="mx-auto max-w-[1400px] border-t border-white/10 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Join Order of the White Lotus
            </h2>
            <p className="mt-3 text-sm text-white/65">
              Attend official 3-phase tryouts (Faces &amp; Commands, Formations, Combat) or submit
              a division application in the official Discord server.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://discord.gg/ZwUQf4eEgR"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                Join OWL Discord
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://www.roblox.com/communities/15108558/OWL-Order-of-the-White-Lotus#!/about"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                Roblox Group
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="border-l-2 border-white/60 pl-4">
              <p className="text-sm font-bold text-white">Daily 10+ Player Deployments</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Regular and specialized deployments hosted daily alongside frequent trainings and
                cross-faction events.
              </p>
            </div>
            <div className="border-l-2 border-white/30 pl-4">
              <p className="text-sm font-bold text-white">Combative &amp; Roleplay Tracks</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Clear progression across Ground Team, Iron Lotus Battalion, The Order’s Mortician
                Wing, and The Masquerade.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
