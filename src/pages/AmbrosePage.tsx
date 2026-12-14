import { useEffect } from 'react';
import { ExternalLink } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { SubfactionsMenu } from '../components/SubfactionsMenu';

const PROMISES = [
  {
    title: 'Privacy',
    detail:
      'All VIPs enjoy complete discretion across Ambrose locations, shielded from unwanted eyes or ears.',
  },
  {
    title: 'Gourmet Dining Experience',
    detail:
      'The finest dishes across land, sea, and space, prepared with the freshest ingredients from trusted vendors.',
  },
  {
    title: 'Excellent Service',
    detail:
      'Attentive, polished hospitality designed to deliver an unforgettable anomalous culinary experience.',
  },
];

export default function AmbrosePage() {
  const { flipTo } = usePageFlip();

  useEffect(() => {
    document.title = 'Ambrose Restaurants | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/ambrose-logo.png';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#0d0812] text-[#f5f0e1]">
      {/* FULL-BLEED FINE-DINING KITCHEN HERO */}
      <section className="relative h-screen min-h-[700px] w-full bg-[#0d0812]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/ambrose-hero.jpg"
            alt="Ambrose Restaurants Kitchen & Culinary Staff on Site-416"
            width={1461}
            height={807}
            className="h-full w-full object-cover object-center [filter:brightness(0.62)_contrast(1.06)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(13,8,18,0.82) 0%, rgba(13,8,18,0.22) 32%, rgba(13,8,18,0.38) 68%, rgba(13,8,18,0.98) 100%)',
            }}
          />
        </div>

        {/* CENTERED 3-COLUMN NAVBAR */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:outline-none"
          >
            <img
              src="/images/ambrose-logo.png"
              alt="Ambrose Restaurants Official Emblem"
              width={34}
              height={34}
              className="h-8.5 w-8.5 rounded-full object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-[#f5f0e1]">
              Ambrose Restaurants
            </span>
          </a>

          <nav
            aria-label="Ambrose Restaurants Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-amber-300/20 bg-[#1a1026]/80 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <SubfactionsMenu currentPath="/subfactions/ambrose" />
            <a href="#ambrose-overview" className="transition-colors hover:text-amber-200">
              Overview
            </a>
            <a href="#ambrose-divisions" className="transition-colors hover:text-amber-200">
              Divisions
            </a>
            <a href="#ambrose-join" className="transition-colors hover:text-amber-200">
              Join
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/rRdu7Hmp4T"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/20 bg-[#1a1026]/80 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-amber-300/20 bg-[#1a1026]/80 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:outline-none sm:flex"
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

        {/* MONUMENTAL BISTRO SERIF WORDMARK */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-14 z-20 flex flex-col items-center px-6 text-center select-none"
        >
          <span
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
            className="bg-gradient-to-b from-[#f5f0e1] via-amber-200/90 to-amber-500/25 bg-clip-text text-[clamp(78px,16vw,210px)] leading-[0.86] font-semibold tracking-[0.08em] text-transparent uppercase drop-shadow-[0_12px_36px_rgba(0,0,0,0.9)]"
          >
            Ambrose
          </span>
          <p
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
            className="mt-3 text-lg italic tracking-[0.14em] text-amber-200/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-xl"
          >
            Servir le meilleur du meilleur
          </p>
        </div>
      </section>

      {/* OVERVIEW & WHAT WE BRING */}
      <section id="ambrose-overview" className="mx-auto max-w-[1400px] px-6 py-24 sm:px-12">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div className="space-y-6">
            <h1
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
              className="text-4xl font-semibold tracking-tight text-[#f5f0e1] sm:text-6xl"
            >
              The Premier Anomalous Dining Experience
            </h1>

            <p className="text-base leading-relaxed text-[#f5f0e1]/80">
              The Ambrose Restaurant chain is an inter-dimensional fine-dining establishment found
              across every corner of the world. Founded by an anomalous entrepreneur, Ambrose
              continues its legacy of <em className="text-amber-200">servir le meilleur du meilleur</em>,
              serving extraordinary dishes with an anomalous twist at a reasonable price.
            </p>

            <p className="text-sm leading-relaxed text-[#f5f0e1]/70">
              Every dish served at Site-416 is crafted to excel in taste, texture, and aroma, from
              tailored VIP dining service to spontaneous ice cream stands across the facility.
            </p>

            <div className="divide-y divide-amber-300/15 border-t border-amber-300/15 pt-4">
              {PROMISES.map((item) => (
                <div key={item.title} className="grid gap-2 py-4 sm:grid-cols-[180px_1fr]">
                  <span className="text-sm font-bold text-amber-200">{item.title}</span>
                  <p className="text-sm leading-relaxed text-[#f5f0e1]/75">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <figure className="space-y-2.5">
            <div className="overflow-hidden border border-amber-300/20">
              <img
                src="/images/ambrose-advertising.jpg"
                alt="Ambrose Restaurants Aggressive Advertising with Ice Cream Cart"
                width={510}
                height={310}
                className="h-auto w-full object-cover"
              />
            </div>
            <figcaption className="text-xs italic text-amber-200/70">
              Aggressive advertising on Site-416 grounds.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* DIVISIONS & HIRING LINES (STAGGERED) */}
      <section
        id="ambrose-divisions"
        className="mx-auto max-w-[1400px] space-y-20 border-t border-amber-300/15 px-6 py-24 sm:px-12"
      >
        <div className="flex flex-col justify-between gap-2 border-b border-amber-300/15 pb-8 sm:flex-row sm:items-end">
          <h2
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
            className="text-3xl font-semibold tracking-tight text-[#f5f0e1] sm:text-5xl"
          >
            House Divisions
          </h2>
          <p className="text-xs text-amber-200/75">
            Staff may hold up to 2 of the 3 core divisions (Waiting, Culinary, Security).
          </p>
        </div>

        {/* 1. FRONT OF HOUSE (TEXT LEFT, STAND IMAGE RIGHT) */}
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-[#f5f0e1] sm:text-3xl">Front of House</h3>
            <p className="text-xs font-medium tracking-wider text-amber-300/80 uppercase">
              Waiting Staff &amp; Hospitality
            </p>
            <p className="text-sm leading-relaxed text-[#f5f0e1]/78">
              The face of Ambrose Restaurants, trusted with meal distribution, order reception,
              guest management, and customer satisfaction. Front of House staff serve as waiters
              and baristas, delivering freshly prepared dishes straight from the kitchen to every
              table and pop-up stand across Site-416.
            </p>
          </div>
          <figure className="overflow-hidden border border-amber-300/20">
            <img
              src="/images/ambrose-stand.jpg"
              alt="Ambrose Front of House serving vanilla ice cream and cat stickers to Site-416 personnel"
              width={921}
              height={587}
              className="h-auto w-full object-cover"
            />
          </figure>
        </div>

        {/* 2. BACK OF HOUSE (STAGGERED: LOUNGE IMAGE LEFT, TEXT RIGHT) */}
        <div className="grid gap-10 border-t border-white/10 pt-16 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <figure className="overflow-hidden border border-amber-300/20 lg:order-1">
            <img
              src="/images/ambrose-lounge.jpg"
              alt="Ambrose Restaurants Staff & Guests inside the Site-416 Lounge"
              width={768}
              height={492}
              className="h-auto w-full object-cover"
            />
          </figure>
          <div className="space-y-4 lg:order-2">
            <h3 className="text-2xl font-bold text-[#f5f0e1] sm:text-3xl">Back of House</h3>
            <p className="text-xs font-medium tracking-wider text-amber-300/80 uppercase">
              Culinary Staff &amp; Anomalous Gastronomy
            </p>
            <p className="text-sm leading-relaxed text-[#f5f0e1]/78">
              The chefs of Ambrose Restaurants, trained to prepare the world’s finest cuisine.
              Responsible for meal preparation, furnishing dining setups, and experimenting with
              new anomalous delicacies that define the Ambrose menu.
            </p>
          </div>
        </div>

        {/* 3. SECURITY WING & EXTERNAL AFFAIRS */}
        <div className="divide-y divide-white/10 border-t border-white/10">
          <div className="grid gap-4 py-8 lg:grid-cols-[260px_220px_1fr] lg:items-baseline">
            <h3 className="text-xl font-bold text-[#f5f0e1]">Security Wing</h3>
            <p className="text-xs font-semibold tracking-wider text-amber-300/80 uppercase">
              Protection &amp; Venue Security
            </p>
            <p className="text-sm leading-relaxed text-[#f5f0e1]/78">
              Entrusted with the physical protection of Ambrose personnel, VIP guests, and
              establishments across Site-416 so service continues uninterrupted.
            </p>
          </div>

          <div className="grid gap-4 py-8 lg:grid-cols-[260px_220px_1fr] lg:items-baseline">
            <h3 className="text-xl font-bold text-[#f5f0e1]">External Affairs</h3>
            <p className="text-xs font-semibold tracking-wider text-amber-300/80 uppercase">
              Foundation &amp; GoI Relations
            </p>
            <p className="text-sm leading-relaxed text-[#f5f0e1]/78">
              Manages formal operations, hospitality partnerships, and diplomatic relations with
              the SCP Foundation and external Groups of Interest.
            </p>
          </div>
        </div>
      </section>

      {/* ICA-STYLE HOW TO JOIN FOOTER */}
      <footer
        id="ambrose-join"
        className="mx-auto max-w-[1400px] border-t border-amber-300/15 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <h2
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
              className="text-3xl font-semibold tracking-tight text-[#f5f0e1] sm:text-4xl"
            >
              Join Excellence
            </h2>
            <p className="mt-3 text-sm text-[#f5f0e1]/70">
              Become a waiter, chef, barista, or security guard for Ambrose Restaurants. Join the
              official Discord server and follow the pinned format in the join requests channel.
            </p>
            <a
              href="https://discord.gg/rRdu7Hmp4T"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-2.5 text-xs font-bold text-[#0d0812] transition-colors hover:bg-amber-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Join Ambrose Discord
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="border-l-2 border-amber-300/60 pl-4">
              <p className="text-sm font-bold text-[#f5f0e1]">Dual-Division Eligibility</p>
              <p className="mt-1 text-xs leading-relaxed text-[#f5f0e1]/65">
                Members may join up to 2 of the 3 divisions between Waiting Staff, Culinary Staff,
                and Security.
              </p>
            </div>
            <div className="border-l-2 border-purple-400/50 pl-4">
              <p className="text-sm font-bold text-[#f5f0e1]">Application Format</p>
              <p className="mt-1 text-xs leading-relaxed text-[#f5f0e1]/65">
                Head to the join requests channel inside the Ambrose Discord server and submit the
                pinned division request format.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
