import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';

function Redact({ width = 'w-28', label = 'REDACTED' }: { width?: string; label?: string }) {
  return (
    <span
      title={label}
      aria-label={`[${label}]`}
      className={`mx-0.5 inline-block h-[1.05em] ${width} rounded-[2px] border border-white/20 bg-black align-[-0.14em] select-none`}
    />
  );
}

const REDACTED_ROSTER_SLOTS = [
  'w-28', 'w-24', 'w-32', 'w-20', 'w-28',
  'w-24', 'w-36', 'w-28', 'w-20', 'w-32',
  'w-24', 'w-28', 'w-20', 'w-32', 'w-24',
];

export default function OotaPage() {
  const { flipTo } = usePageFlip();
  const [openMenu, setOpenMenu] = useState<'departments' | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Office of The Administrator | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/tf416-logo.png';
  }, []);

  return (
    <div
      id="top"
      className="min-h-screen bg-[#060607] text-white antialiased selection:bg-red-500/30 selection:text-white"
    >
      {/* =================================================================
          HERO: PURE FULL-BLEED CLASSIFIED SHOWCASE (TF416 CHESS)
      ================================================================== */}
      <section className="relative h-screen min-h-[680px] w-full bg-[#060607]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/tf416-chess.jpg"
            alt="Task Force 416 operatives Pyroath and Haze seated at a chess table"
            width={742}
            height={512}
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,6,7,0.75) 0%, rgba(6,6,7,0.16) 30%, rgba(6,6,7,0.22) 72%, rgba(6,6,7,0.96) 100%)',
            }}
          />
        </div>

        {/* Giant Editorial Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[14%] z-10 flex justify-center select-none"
        >
          <span className="bg-gradient-to-b from-white/75 via-white/30 to-transparent bg-clip-text text-[20vw] leading-none font-black tracking-[0.06em] text-transparent sm:text-[16vw]">
            OoTA
          </span>
        </div>

        {/* Standard Centered 3-Column Navbar */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="/images/tf416-logo.png"
              alt="Task Force 416 Emblem"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Office of The Administrator
            </span>
          </a>

          <nav
            aria-label="Office of The Administrator Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-white/15 bg-[#0c0c0e]/70 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'departments' ? null : 'departments')}
              className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Departments
              <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </button>
            <a href="#oota-dossier" className="transition-colors hover:text-white">
              Dossier
            </a>
            <a href="#oota-tf416" className="transition-colors hover:text-white">
              Task Force 416
            </a>
            <a href="#oota-captures" className="transition-colors hover:text-white">
              Captures
            </a>
            <a href="#oota-entry" className="transition-colors hover:text-white">
              Entry
            </a>

            {openMenu === 'departments' ? (
              <div className="absolute top-full left-1/2 mt-2.5 grid w-[440px] -translate-x-1/2 grid-cols-2 gap-1 rounded-2xl border border-white/15 bg-[#0b0b0d]/95 p-2 shadow-2xl backdrop-blur-xl">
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
                  onClick={() => setOpenMenu(null)}
                  className="block w-full rounded-xl bg-white/15 px-3 py-2 text-left text-xs font-semibold text-white"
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
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-white/15 bg-[#0c0c0e]/70 px-3.5 py-1.5 text-[13px] font-medium text-white/90 backdrop-blur-md sm:flex transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none cursor-pointer"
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

        {/* Pure Centered Motto */}
        <div className="pointer-events-none absolute inset-x-0 bottom-8 z-20 flex justify-center px-6">
          <p
            className="text-center text-lg tracking-[0.14em] text-white/85 italic sm:text-xl"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            “Loyalty Above All.”
          </p>
        </div>
      </section>

      {/* =================================================================
          SECTION 1: REDACTED DOSSIER — OFFICE OF THE ADMINISTRATOR (OoTA)
      ================================================================== */}
      <section
        id="oota-dossier"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-24 sm:px-12 md:py-28"
      >
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-8">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Office of The Administrator
          </h1>
          <span className="font-mono text-xs tracking-wider text-white/55">RAISA CLEARED</span>
        </div>

        {/* Borderless Editorial Dossier Copy */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <p className="text-[15px] leading-relaxed text-white/80">
              The <strong className="text-white">Office of The Administrator (OoTA)</strong>{' '}
              operates at the apex of Foundation governance under the direct authority of{' '}
              <strong className="text-white">The Administrator (TA)</strong>. Operational charters,
              internal directories, and standing directives are{' '}
              <Redact width="w-40" /> and remain restricted from standard Site-416 personnel.
            </p>

            <p className="text-[15px] leading-relaxed text-white/80">
              Mandate scope includes <Redact width="w-48" />, inter-site executive intervention{' '}
              <Redact width="w-32" />, and oversight of <Redact width="w-44" />. No verified
              in-person appearance by The Administrator has ever been logged on Site-416 grounds.
            </p>
          </div>

          <div className="lg:col-span-5">
            <dl className="divide-y divide-white/10 border-y border-white/10">
              <div className="flex items-center justify-between gap-4 py-4 text-sm">
                <dt className="text-white/50">Designation</dt>
                <dd className="font-semibold text-white">Office of The Administrator (OoTA)</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-4 text-sm">
                <dt className="text-white/50">The Administrator</dt>
                <dd className="font-mono text-xs text-red-400">[REDACTED · NO SIGHTINGS]</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-4 text-sm">
                <dt className="text-white/50">Protective Detail</dt>
                <dd className="font-semibold text-white">Task Force 416 (TF416)</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-4 text-sm">
                <dt className="text-white/50">Internal Roster</dt>
                <dd>
                  <Redact width="w-28" />
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-4 text-sm">
                <dt className="text-white/50">Communications</dt>
                <dd className="font-mono text-xs text-red-400">[CLASSIFIED]</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-4 text-sm">
                <dt className="text-white/50">OoTA Entry</dt>
                <dd className="text-white/90">Handpicking &amp; Interest Forms</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: TASK FORCE 416 (TF416) — "LOYALTY ABOVE ALL."
      ================================================================== */}
      <section
        id="oota-tf416"
        className="border-t border-white/10 bg-[#0a0a0c] py-24 md:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="flex justify-center lg:col-span-4">
              <img
                src="/images/tf416-logo.png"
                alt="Task Force 416 Loyalty Above All Official Emblem"
                width={300}
                height={300}
                className="h-56 w-56 object-contain drop-shadow-[0_0_32px_rgba(255,255,255,0.08)] sm:h-64 sm:w-64"
              />
            </div>

            <div className="space-y-6 lg:col-span-8">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Task Force 416
                </h2>
                <p
                  className="mt-1.5 text-lg text-white/75 italic"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  “Loyalty Above All.”
                </p>
              </div>

              <p className="max-w-2xl text-[15px] leading-relaxed text-white/80">
                <strong className="text-white">Task Force 416 (TF416)</strong> serves as the
                dedicated guard and protective force of the Office of The Administrator. Their
                operational structure, deployment protocols, and chain of command are overseen by{' '}
                <Redact width="w-32" /> and remain sealed under Level 5 classification, with direct
                operational authority granted exclusively to <Redact width="w-36" />.
              </p>

              {/* Redacted Roster (~15 Estimated Operatives) */}
              <div className="pt-4">
                <div className="mb-3 flex items-center justify-between font-mono text-[11px] tracking-[0.18em] text-white/50 uppercase">
                  <span>Task Force 416 Personnel Roster</span>
                  <span className="text-white/40">Est. ~15 Operatives · Exact Count Unknown</span>
                </div>
                <div className="grid grid-cols-2 gap-x-8 gap-y-3 border-y border-white/10 py-5 sm:grid-cols-3">
                  {REDACTED_ROSTER_SLOTS.map((w, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-2 text-xs">
                      <Redact width={w} label={`TF416 Operative #${idx + 1} Redacted`} />
                      <span className="font-mono text-[10px] text-red-400/80">[CLASSIFIED]</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 3: RECOVERED FIELD CAPTURES & EXPUNGED RECORD
      ================================================================== */}
      <section
        id="oota-captures"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-24 sm:px-12 md:py-28"
      >
        <h2 className="mb-12 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Recovered Field Captures
        </h2>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <figure>
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0d0d10]">
              <img
                src="/images/tf416-chess.jpg"
                alt="TF416 operatives Pyroath and Haze at chess table"
                width={742}
                height={512}
                className="aspect-[16/11] w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs leading-relaxed text-white/60">
              <strong className="text-white/90">TF416 Off-Duty Observation:</strong> Operatives{' '}
              <Redact width="w-20" /> and <Redact width="w-16" /> sighted on-site.
            </figcaption>
          </figure>

          <figure>
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0d0d10]">
              <img
                src="/images/tf416-patrol.jpg"
                alt="Two Task Force 416 operatives on patrol under emergency lighting"
                width={1024}
                height={547}
                className="aspect-[16/11] w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs leading-relaxed text-white/60">
              <strong className="text-white/90">TF416 Security Detail:</strong> Two operatives
              bearing the Task Force 416 shoulder insignia stationed inside Site-416.
            </figcaption>
          </figure>

          <figure>
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0d0d10]">
              <img
                src="/images/oota-escort.jpg"
                alt="Office of The Administrator personnel under Task Force 416 close escort"
                width={1024}
                height={517}
                className="aspect-[16/11] w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs leading-relaxed text-white/60">
              <strong className="text-white/90">OoTA Escort Detail:</strong> Office of The
              Administrator staff flanked by Task Force 416 security operatives on-site.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* HOW TO JOIN / ENTRY PROTOCOLS FOOTER (MATCHES ICA STYLE) */}
      <footer
        id="oota-entry"
        className="mx-auto max-w-[1400px] border-t border-white/10 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">Entry Protocols</h2>
            <p className="mt-3 text-sm text-white/60">
              Neither the Office of The Administrator nor Task Force 416 maintains a public Discord
              directory. Access is strictly controlled.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div className="border-l-2 border-white/35 pl-5">
              <h3 className="text-sm font-bold text-white">Office of The Administrator (OoTA)</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                Method of entry is strictly via handpicking and official interest forms.
              </p>
            </div>
            <div className="border-l-2 border-red-500/50 pl-5">
              <h3 className="text-sm font-bold text-white">Task Force 416 (TF416)</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                Method of entry is strictly via closed assessment pipelines. Loyalty Above All.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
