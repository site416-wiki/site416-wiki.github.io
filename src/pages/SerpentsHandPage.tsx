import { useEffect, useState } from 'react';
import { BookOpen, ExternalLink, Leaf, Sparkles } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { SubfactionsMenu } from '../components/SubfactionsMenu';

const LIBRARY_FOLIOS = [
  {
    id: 'veil',
    title: 'Breaking the 1868 Veil',
    subtitle: 'Anti-Authoritarian Movement',
    body: [
      'An unorganized yet rapidly growing movement transcending conventional Earth dimensions, The Serpent’s Hand is a network of loose cells with varying ideological stances united by one collective purpose: tearing down the artificial “Veil” enforced since 1868 by tyrannical organizations, namely the United Nations Global Occult Coalition and the SCP Foundation.',
      'Driven by deep anti-authoritarian convictions, the Hand fights to restore the old order of an anomalous world free of chains and deceit. Though the Hand existed centuries ago as a knowledge cult worshipping the Serpent, its modern iteration emerged spontaneously as diverse groups coalesced for a common cause.',
    ],
  },
  {
    id: 'library',
    title: 'The Wanderer’s Library',
    subtitle: 'Extradimensional Sanctuary of Wisdom',
    body: [
      'The movement is predominantly anchored at the Wanderer’s Library, a serene, ancient, and colossal extradimensional archive containing the knowledge of all worlds and harboring life forms from countless universes.',
      'The Library is anomalously safeguarded by forces that automatically detect any miscreant who breaks its rules, sentencing offenders to eternal service at the Library’s behest. Constructed by the ancient divine entity known as The Serpent, now dormant in its “nest” within the Library’s depths, the sanctuary endures as the material heart of unrestrained knowledge.',
    ],
  },
  {
    id: 'cell',
    title: 'The Getula’s Venom',
    subtitle: 'Site-416 Operational Cell',
    body: [
      'The cell focused on Site-416 is designated “The Getula’s Venom”. Once an extensive and well-organized branch that unified differing cells to execute joint operations against the SCP Foundation, it later fractured during an internal schism that saw many elements diverge into separate cells.',
      'Persevering through grave devastation, The Getula’s Venom survived and now prioritizes reorganization and regrowth, actively expanding to challenge Site-416’s authoritarian forces once again. Even amid inter-cell rivalries, the Hand always congregates in times of hardship, for the Serpent always delivers.',
    ],
  },
];

const TENETS = [
  {
    heading: 'Knowledge Without Chains',
    copy: 'The anomalous is neither an abomination to be destroyed nor a specimen to be caged. Wisdom belongs to all worlds, not to Jailors or Bookburners.',
  },
  {
    heading: 'Law of the Library',
    copy: 'Return what you borrow, harm no fellow patron within the stacks, and respect the sanctuary of the Serpent. Those who defy the Library pay in eternity.',
  },
  {
    heading: 'Many Cells, One Garden',
    copy: 'No rigid high command dictates every step; independent cells strike, infiltrate, and share Ways across dimensions whenever tyranny tightens its grip.',
  },
];

export default function SerpentsHandPage() {
  const { flipTo } = usePageFlip();
  const [activeFolio, setActiveFolio] = useState<'veil' | 'library' | 'cell'>('veil');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'The Serpent’s Hand · Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/tsh-logo.png';
  }, []);

  const currentFolio =
    LIBRARY_FOLIOS.find((f) => f.id === activeFolio) ?? LIBRARY_FOLIOS[0];

  return (
    <div
      id="top"
      className="min-h-screen bg-[#050d08] text-[#edf5ef] antialiased selection:bg-emerald-500/35 selection:text-white"
      style={{
        fontFamily: "'Lora', Georgia, serif",
        backgroundImage:
          'linear-gradient(to right, rgba(52,211,153,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(52,211,153,0.045) 1px, transparent 1px)',
        backgroundSize: '44px 44px',
      }}
    >
      {/* =================================================================
          HERO: WANDERER'S LIBRARY BOTANICAL GRIMOIRE SPLIT SHOWCASE
      ================================================================== */}
      <section className="relative flex min-h-[100vh] w-full flex-col justify-between overflow-hidden">
        {/* Soft emerald radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 72% 45%, rgba(16,185,129,0.16) 0%, rgba(5,13,8,0.88) 65%)',
          }}
        />

        {/* Standard Mathematically Centered 3-Column Navbar (Plus Jakarta Sans) */}
        <header
          className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]"
          style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
        >
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none"
          >
            <img
              src="/images/tsh-logo.png"
              alt="The Serpent's Hand Emblem"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              The Serpent’s Hand
            </span>
          </a>

          <nav
            aria-label="The Serpent's Hand Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-emerald-400/20 bg-[#07150d]/85 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <SubfactionsMenu />
            <a href="#garden" className="transition-colors hover:text-emerald-300">
              The Garden
            </a>
            <a href="#getula" className="transition-colors hover:text-emerald-300">
              Getula’s Venom
            </a>
            <a href="#folios" className="transition-colors hover:text-emerald-300">
              Library Folios
            </a>
            <a href="#join" className="transition-colors hover:text-emerald-300">
              Join
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/ZcHnAt2dyU"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-[#07150d]/85 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:border-emerald-300 hover:bg-emerald-950/60 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-[#07150d]/85 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              <img
                src="/images/ec-official-seal.png"
                alt="Site-416 Official Seal"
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

        {/* Editorial Split Hero: Typography Left + "The Garden" Viper Artwork Right */}
        <div className="relative z-20 mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 px-6 py-16 sm:px-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <p
              className="text-3xl text-emerald-300 sm:text-4xl"
              style={{ fontFamily: "'Great Vibes', cursive" }}
            >
              “The Garden is the Serpent’s place.”
            </p>

            <h1
              className="text-[clamp(48px,7.5vw,108px)] leading-[0.95] font-bold tracking-[-0.02em] text-[#edf5ef]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              The Serpent’s <span className="italic text-emerald-400">Hand</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#d7e8dc]/82 sm:text-lg">
              Unfettered seekers of knowledge anchored in the Wanderer’s Library, standing against
              the artificial Veil imposed since 1868. On Site-416, the cell known as{' '}
              <strong className="font-semibold text-white">The Getula’s Venom</strong> rises anew.
            </p>

            <p className="text-xs italic text-emerald-300/70">
              Chronicle written by MichaelCool90s · Cell Lead: robloxplot
            </p>

            {/* Botanical Double-Ring Pill Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSdtTDJAGVHy-1zXENjBlXfHtRW0cgveppgHEdCW7cDLpyB3Sg/viewform?usp=sharing&ouid=117912704164461294355"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-7 py-3 text-sm font-semibold text-[#050d08] ring-2 ring-emerald-400/35 ring-offset-2 ring-offset-[#050d08] transition hover:bg-emerald-300"
              >
                <span>Entry Application</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://discord.gg/ZcHnAt2dyU"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-[#08170e]/90 px-7 py-3 text-sm font-semibold text-emerald-200 transition hover:border-emerald-300 hover:bg-emerald-950/70"
              >
                <span>Join the Hand</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-emerald-400/30 bg-[#07150d] p-2.5 shadow-[0_0_60px_rgba(16,185,129,0.16)]">
              <img
                src="/images/tsh-poster.jpg"
                alt="The Serpent's Hand: The Garden emerald halftone viper poster"
                width={1500}
                height={2000}
                className="h-auto w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 1: THREE TENETS OF THE GARDEN
      ================================================================== */}
      <section id="garden" className="border-t border-emerald-400/15 bg-[#07130c]/95 py-24">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-12">
          <div className="mb-14 flex flex-col justify-between gap-4 border-b border-emerald-400/15 pb-8 md:flex-row md:items-end">
            <h2
              className="text-4xl font-bold tracking-tight text-white sm:text-5xl"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              The Serpent Always <span className="italic text-emerald-400">Delivers</span>
            </h2>
            <a
              href="https://scp-wiki.wikidot.com/serpent-s-hand-hub"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-emerald-300 transition hover:text-emerald-200"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>SCP Wiki: Serpent’s Hand Hub</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {TENETS.map((t, i) => (
              <div key={t.heading} className="border-t border-emerald-400/30 pt-6">
                <div className="mb-3 flex items-center gap-2 text-xs text-emerald-400">
                  <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>0{i + 1}</span>
                </div>
                <h3
                  className="text-2xl font-bold text-white"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {t.heading}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#d7e8dc]/80">{t.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: SITE-416 CELL "THE GETULA'S VENOM" + FIELD CAPTURE
      ================================================================== */}
      <section id="getula" className="border-t border-emerald-400/15 bg-[#050d08]/95 py-24 md:py-28">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-6 sm:px-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-emerald-400/25 bg-[#08150d] p-2">
              <img
                src="/images/tsh-field.jpg"
                alt="The Serpent's Hand Site-416 operatives in emerald robes and armor"
                width={600}
                height={520}
                loading="lazy"
                className="h-auto w-full rounded-xl object-cover"
              />
            </div>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="italic">Site-416 Cell · Active Reorganization</span>
            </div>
            <h2
              className="text-4xl font-bold tracking-tight text-white sm:text-5xl"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              “The Getula’s <span className="italic text-emerald-400">Venom”</span>
            </h2>
            <div className="space-y-4 border-l-2 border-emerald-400/65 pl-5 text-base leading-relaxed text-[#d7e8dc]/85">
              <p>
                The cell focused on Site-416 is labeled{' '}
                <strong className="text-white">“The Getula’s Venom”</strong>. Once an extensive and
                well-organized force within the movement that unified differing cells to accomplish
                joint goals against the SCP Foundation, it later shrank significantly following an
                internal schism that sent many elements diverging into separate cells.
              </p>
              <p>
                Persevering through that devastation, The Getula’s Venom has endured. Today it
                prioritizes reorganization and regrowth, actively expanding to reach the strength
                needed to challenge the authoritarian forces of Site-416 once again.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 3: INTERACTIVE WANDERER'S LIBRARY FOLIOS
      ================================================================== */}
      <section id="folios" className="border-t border-emerald-400/15 bg-[#07130c]/95 py-24 md:py-28">
        <div className="mx-auto max-w-[1120px] px-6 sm:px-12">
          <div className="mb-10 text-center">
            <h2
              className="text-4xl font-bold tracking-tight text-white sm:text-5xl"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Folios of the <span className="italic text-emerald-400">Library</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Wanderer's Library Folios"
            className="mb-10 flex flex-wrap justify-center gap-3"
          >
            {LIBRARY_FOLIOS.map((folio) => {
              const active = folio.id === activeFolio;
              return (
                <button
                  key={folio.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFolio(folio.id as 'veil' | 'library' | 'cell')}
                  className={`rounded-full px-6 py-2.5 text-sm font-medium transition focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none ${
                    active
                      ? 'bg-emerald-400 text-[#050d08]'
                      : 'border border-emerald-400/30 bg-[#091a10] text-emerald-200/80 hover:border-emerald-300 hover:text-white'
                  }`}
                >
                  {folio.title}
                </button>
              );
            })}
          </div>

          <article
            key={currentFolio.id}
            className="mx-auto max-w-3xl border-y border-emerald-400/25 py-10"
          >
            <div className="mb-2 text-sm italic text-emerald-300/80">{currentFolio.subtitle}</div>
            <h3
              className="mb-6 text-3xl font-bold text-white"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {currentFolio.title}
            </h3>
            <div className="space-y-5 text-[17px] leading-[1.8] text-[#dff0e4]/86">
              {currentFolio.body.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: JOIN FOOTER
      ================================================================== */}
      <footer id="join" className="border-t border-emerald-400/20 bg-[#050d08] py-20">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 px-6 sm:px-12 lg:flex-row lg:items-center">
          <div className="flex items-center gap-4">
            <img
              src="/images/tsh-logo.png"
              alt="The Serpent's Hand Emblem"
              width={56}
              height={56}
              className="h-14 w-14 shrink-0 object-contain"
            />
            <div>
              <h2
                className="text-2xl font-bold text-white sm:text-3xl"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Join the Hand;{' '}
                <span className="italic text-emerald-400">Earn the Serpent’s Wisdom</span>
              </h2>
              <p className="mt-1 text-sm text-[#d7e8dc]/70">
                Submit an entry application or enter the Serpent’s Hand Discord sanctuary.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3 sm:flex-nowrap">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdtTDJAGVHy-1zXENjBlXfHtRW0cgveppgHEdCW7cDLpyB3Sg/viewform?usp=sharing&ouid=117912704164461294355"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-[#050d08] transition hover:bg-emerald-300"
            >
              <span>Entry Application</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="https://discord.gg/ZcHnAt2dyU"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-emerald-400/45 bg-[#08170e] px-6 py-3 text-sm font-semibold text-emerald-200 transition hover:border-emerald-300 hover:bg-emerald-950/70"
            >
              <span>Serpent’s Hand Discord</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
