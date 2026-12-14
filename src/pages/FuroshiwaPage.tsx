import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { SubfactionsMenu } from '../components/SubfactionsMenu';

interface FirearmSpec {
  name: string;
  damage: string;
  rpm: string;
  mag: string;
  reload: string;
  weight: string;
  velocity: string;
  ammo: 'Supersonic' | 'Subsonic';
}

interface FirearmCategory {
  id: string;
  label: string;
  weapons: FirearmSpec[];
}

const FIREARM_CATEGORIES: FirearmCategory[] = [
  {
    id: 'rifles',
    label: 'Rifles',
    weapons: [
      { name: 'M4', damage: '11', rpm: '706', mag: '30', reload: '2.75s', weight: '2.95kg', velocity: '910 s/s', ammo: 'Supersonic' },
      { name: 'M16A4', damage: '9.5', rpm: '720', mag: '30', reload: '3.5s', weight: '3.98kg', velocity: '960 s/s', ammo: 'Supersonic' },
      { name: 'BP-556', damage: '9.75', rpm: '860', mag: '30', reload: '3s', weight: '3.629kg', velocity: '940 s/s', ammo: 'Supersonic' },
      { name: 'M416', damage: '8.75', rpm: '900', mag: '30', reload: '2.75s', weight: '3.85kg', velocity: '900 s/s', ammo: 'Supersonic' },
      { name: 'SW-762', damage: '12.5', rpm: '650', mag: '30', reload: '3s', weight: '4.2kg', velocity: '810 s/s', ammo: 'Supersonic' },
      { name: 'KV-12', damage: '11.5', rpm: '700', mag: '30', reload: '3s', weight: '3.47kg', velocity: '900 s/s', ammo: 'Supersonic' },
      { name: 'BP-77', damage: '10.5', rpm: '750', mag: '30', reload: '3s', weight: '2.95kg', velocity: '970 s/s', ammo: 'Supersonic' },
      { name: 'ACR', damage: '12.25', rpm: '652', mag: '30', reload: '3s', weight: '4.4kg', velocity: '490 s/s', ammo: 'Subsonic' },
      { name: 'ARX-200', damage: '11.75', rpm: '700', mag: '30', reload: '3s', weight: '4.5kg', velocity: '920 s/s', ammo: 'Supersonic' },
    ],
  },
  {
    id: 'smgs',
    label: 'SMGs',
    weapons: [
      { name: 'SMG25', damage: '13.5', rpm: '600', mag: '25', reload: '2.5s', weight: '2.65kg', velocity: '285 s/s', ammo: 'Subsonic' },
      { name: 'SMG9', damage: '9.5', rpm: '800', mag: '40', reload: '2.75s', weight: '3.4kg', velocity: '400 s/s', ammo: 'Subsonic' },
      { name: 'KV-45', damage: '8', rpm: '1,200', mag: '25', reload: '2.5s', weight: '2.7kg', velocity: '276 s/s', ammo: 'Subsonic' },
      { name: 'EVO 3 Micro', damage: '6.5', rpm: '1,200', mag: '40', reload: '2.9s', weight: '2.3kg', velocity: '357 s/s', ammo: 'Subsonic' },
      { name: 'SMG9X', damage: '9.5', rpm: '857', mag: '30', reload: '2.5s', weight: '2.7kg', velocity: '390 s/s', ammo: 'Subsonic' },
      { name: 'SMG46', damage: '8.25', rpm: '952', mag: '30', reload: '2.5s', weight: '2.1kg', velocity: '735 s/s', ammo: 'Subsonic' },
    ],
  },
  {
    id: 'pdws',
    label: 'PDWs',
    weapons: [
      { name: 'PDW-28', damage: '8.25', rpm: '909', mag: '50', reload: '4s', weight: '2.6kg', velocity: '715 s/s', ammo: 'Subsonic' },
      { name: 'Honey Badger', damage: '10', rpm: '800', mag: '30', reload: '2.25s', weight: '3.4kg', velocity: '640 s/s', ammo: 'Subsonic' },
      { name: 'APC556 PDW', damage: '11', rpm: '600', mag: '30', reload: '3.1s', weight: '3.25kg', velocity: '950 s/s', ammo: 'Supersonic' },
    ],
  },
  {
    id: 'mgs',
    label: 'Machine Guns',
    weapons: [
      { name: 'XM250', damage: '9.75', rpm: '800', mag: '50', reload: '4.5s', weight: '6.6kg', velocity: '914 s/s', ammo: 'Supersonic' },
      { name: 'Minigun', damage: '5.5', rpm: '3,614', mag: '250', reload: '4.5s', weight: '10kg', velocity: '853 s/s', ammo: 'Supersonic' },
    ],
  },
  {
    id: 'shotguns',
    label: 'Shotguns',
    weapons: [
      { name: 'Spas-12', damage: '96', rpm: '120', mag: '8 Shells', reload: '3.6s (0.45s/shell)', weight: '4.4kg', velocity: '400 s/s', ammo: 'Subsonic' },
      { name: 'AA-12', damage: '40', rpm: '300', mag: '32', reload: '4s', weight: '7.3kg', velocity: '350 s/s', ammo: 'Subsonic' },
    ],
  },
  {
    id: 'pistols',
    label: 'Pistols',
    weapons: [
      { name: 'Pistol', damage: '18', rpm: '240', mag: '17', reload: '1.5s', weight: '0.3kg', velocity: '375 s/s', ammo: 'Subsonic' },
      { name: 'M9', damage: '10.5', rpm: '333', mag: '15', reload: '1.6s', weight: '1.16kg', velocity: '381 s/s', ammo: 'Subsonic' },
    ],
  },
];

const DIVISIONS = [
  {
    name: 'Icecore',
    former: 'Formerly Security',
    role: 'Main Force & Logistics Escort',
    desc: 'The main force of Furoshiwa Inc., tasked with handling firearms shipments, protecting civil personnel (except High Command when TKoF are present), and defending Furoshiwa Inc. headquarters behind the Antarctic ice walls.',
  },
  {
    name: 'Clearance',
    former: 'Formerly Salespeople',
    role: 'Firearms Sales & Client Feedback',
    desc: 'The commercial arm of Furoshiwa Inc., managing firearms sales to Foundation personnel, Foundation-aligned GoIs, and Neutral GoIs while gathering field feedback from active operators using Furoshiwa hardware.',
  },
  {
    name: 'Coldframe',
    former: 'Formerly Weapons Researchers',
    role: 'Weapons R&D & Concept Testing',
    desc: 'Dedicated weapons researchers designing and testing concept and production firearms, actively developing countermeasures for Foundation threats such as reality benders.',
  },
  {
    name: 'The Knights of Furo (TKoF)',
    former: 'Revived Order',
    role: 'Military Police & High Command Guard',
    desc: 'An old order revived and rebranded by CEO Akio Furoshiwa to serve as the military police of Furoshiwa Inc., safeguarding High Command and upholding internal discipline across all personnel.',
  },
];

const TIMELINE = [
  {
    year: '1997',
    event:
      'Founded on July 7, 1997 in Japan by [REDACTED] Furoshiwa, the same day current CEO Akio Furoshiwa was born, starting as a global civilian firearms manufacturer.',
  },
  {
    year: '2004',
    event:
      'Became a primary supplier for the United States Military and relocated all operations behind the ice walls of Antarctica, renaming its divisions to Icecore, Clearance, and Coldframe.',
  },
  {
    year: '2011',
    event:
      'Contracted directly by the SCP Foundation as a primary firearms supplier across Foundation facilities, expanding Coldframe R&D to counter anomalous threats.',
  },
];

export default function FuroshiwaPage() {
  const { flipTo } = usePageFlip();
  const [catIdx, setCatIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right'>('left');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  useEffect(() => {
    document.title = 'Furoshiwa Inc. | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/furoshiwa-logo.png';
    window.scrollTo(0, 0);
  }, []);

  useLayoutEffect(() => {
    const updatePill = () => {
      const btn = tabRefs.current[catIdx];
      if (btn) {
        setPillStyle({ left: btn.offsetLeft, width: btn.offsetWidth });
      }
    };
    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [catIdx]);

  const handleSelectCat = (nextIdx: number) => {
    if (nextIdx === catIdx) return;
    setSwipeDir(nextIdx > catIdx ? 'left' : 'right');
    setCatIdx(nextIdx);
  };

  const activeCat = FIREARM_CATEGORIES[catIdx] ?? FIREARM_CATEGORIES[0];

  return (
    <div id="top" className="min-h-screen bg-[#070c10] text-white">
      {/* FULL-BLEED ANTARCTIC ICECORE HERO */}
      <section className="relative h-screen min-h-[700px] w-full bg-[#070c10]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/furoshiwa-hero.jpg"
            alt="Furoshiwa Inc. CEO Akio Furoshiwa and Icecore Division"
            width={1024}
            height={530}
            className="h-full w-full object-cover object-top [filter:brightness(0.86)_contrast(1.04)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(7,12,16,0.72) 0%, rgba(7,12,16,0.08) 26%, rgba(7,12,16,0.16) 72%, rgba(7,12,16,0.98) 100%)',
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
              src="/images/furoshiwa-logo.png"
              alt="Furoshiwa Inc. Official Logo"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
              Furoshiwa Inc.
            </span>
          </a>

          <nav
            aria-label="Furoshiwa Inc. Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-sky-200/20 bg-[#0b131a]/80 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <SubfactionsMenu currentPath="/subfactions/furoshiwa" />
            <a href="#furo-overview" className="transition-colors hover:text-white">
              History
            </a>
            <a href="#furo-divisions" className="transition-colors hover:text-white">
              Divisions
            </a>
            <a href="#furo-handbook" className="transition-colors hover:text-white">
              Firearms Handbook
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.com/invite/ZCMY2wcyhW"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-200/20 bg-[#0b131a]/80 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-sky-200/20 bg-[#0b131a]/80 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:flex"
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
      </section>

      {/* OVERVIEW & ANTARCTIC TIMELINE */}
      <section id="furo-overview" className="mx-auto max-w-[1400px] px-6 py-24 sm:px-12">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-start">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Furoshiwa Incorporated
            </h1>

            <p className="text-base leading-relaxed text-white/80">
              Furoshiwa Inc. is a Foundation-aligned firearms manufacturer founded on July 7, 1997
              by <span className="bg-white/90 px-1.5 font-mono text-xs text-black">[REDACTED]</span>{' '}
              Furoshiwa. Originally established in Japan before relocating behind Antarctica’s ice
              walls in 2004, Furoshiwa Inc. supplies reliable small arms to both the United States
              Military and the SCP Foundation.
            </p>

            <p className="text-sm leading-relaxed text-white/70">
              While Clearance also supplies firearms to Neutral Groups of Interest, Coldframe’s
              weapons research is conducted specifically for the SCP Foundation, developing next-generation
              armaments designed to counter anomalous threats including reality benders.
            </p>
          </div>

          <div className="border-t border-white/10 pt-6 lg:border-t-0 lg:border-l lg:border-white/10 lg:pt-0 lg:pl-12">
            <h2 className="text-sm font-bold tracking-wider text-sky-300 uppercase">
              Corporate Timeline
            </h2>
            <div className="mt-4 divide-y divide-white/10">
              {TIMELINE.map((item) => (
                <div key={item.year} className="grid gap-2 py-4 sm:grid-cols-[72px_1fr]">
                  <span className="font-mono text-sm font-bold text-sky-300">{item.year}</span>
                  <p className="text-sm leading-relaxed text-white/75">{item.event}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DIVISIONS */}
      <section
        id="furo-divisions"
        className="mx-auto max-w-[1400px] border-t border-sky-200/15 px-6 py-24 sm:px-12"
      >
        <div className="border-b border-sky-200/15 pb-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Divisions</h2>
        </div>

        <div className="divide-y divide-white/10">
          {DIVISIONS.map((div) => (
            <div
              key={div.name}
              className="grid gap-4 py-8 lg:grid-cols-[280px_240px_1fr] lg:items-baseline"
            >
              <div>
                <h3 className="text-xl font-bold text-white">{div.name}</h3>
                <p className="mt-1 text-xs font-medium text-sky-300/80">{div.former}</p>
              </div>
              <p className="text-xs font-semibold tracking-wider text-white/55 uppercase">
                {div.role}
              </p>
              <p className="text-sm leading-relaxed text-white/78">{div.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE FIREARMS HANDBOOK (COLDFRAME FACTORY SPECS) */}
      <section
        id="furo-handbook"
        className="mx-auto max-w-[1400px] border-t border-sky-200/15 px-6 py-24 sm:px-12"
      >
        <div className="flex flex-col justify-between gap-4 pb-8 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Firearms Handbook
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-white/65">
              Factory-standard specifications published by Coldframe. Unauthorized modifications
              may alter ballistic performance.
            </p>
          </div>
          <a
            href="https://docs.google.com/document/d/1utHHnz2wmlnt0ySWYedDBssiFnVzAoRnW5v4PTTVeoI/edit?tab=t.0"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-sky-300 transition-colors hover:text-sky-200"
          >
            Original Handbook Doc
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="max-w-full overflow-x-auto pb-2">
          <div className="relative inline-flex items-center gap-1 rounded-full border border-sky-200/20 bg-[#0d161e] p-1 font-mono">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 rounded-full bg-sky-200 transition-all duration-300 ease-out"
              style={{ left: pillStyle.left, width: pillStyle.width }}
            />
            {FIREARM_CATEGORIES.map((cat, idx) => (
              <button
                key={cat.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => handleSelectCat(idx)}
                className={`relative z-10 shrink-0 rounded-full px-4 py-1.5 text-xs font-bold tracking-wider uppercase transition-colors ${
                  catIdx === idx ? 'text-[#070c10]' : 'text-white/70 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div
          key={activeCat.id}
          className={`mt-8 overflow-x-auto ${swipeDir === 'left' ? 'animate-swipe-left' : 'animate-swipe-right'}`}
        >
          <table className="w-full border-collapse text-left font-mono text-xs">
            <thead className="border-b border-sky-200/25 text-[11px] text-sky-300 uppercase">
              <tr>
                <th className="py-3 pr-4">Model</th>
                <th className="py-3 pr-4">Base DMG</th>
                <th className="py-3 pr-4">RPM</th>
                <th className="py-3 pr-4">Mag</th>
                <th className="py-3 pr-4">Reload</th>
                <th className="py-3 pr-4">Weight</th>
                <th className="py-3 pr-4">Velocity</th>
                <th className="py-3 text-right">Ammo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {activeCat.weapons.map((w) => (
                <tr key={w.name} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 pr-4 font-sans text-sm font-bold text-white">{w.name}</td>
                  <td className="py-3.5 pr-4 text-sky-200 tabular-nums">{w.damage}</td>
                  <td className="py-3.5 pr-4 text-white/80 tabular-nums">{w.rpm}</td>
                  <td className="py-3.5 pr-4 text-white/80 tabular-nums">{w.mag}</td>
                  <td className="py-3.5 pr-4 text-white/75 tabular-nums">{w.reload}</td>
                  <td className="py-3.5 pr-4 text-white/75 tabular-nums">{w.weight}</td>
                  <td className="py-3.5 pr-4 text-white/75 tabular-nums">{w.velocity}</td>
                  <td
                    className={`py-3.5 text-right font-semibold ${
                      w.ammo === 'Supersonic' ? 'text-sky-300' : 'text-white/60'
                    }`}
                  >
                    {w.ammo}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* CEO SIGNATORY */}
        <div className="mt-14 flex flex-col items-center border-t border-white/10 pt-10 text-center">
          <p
            style={{ fontFamily: '"Great Vibes", cursive' }}
            className="text-4xl text-white/95"
          >
            Akio Furoshiwa
          </p>
          <div className="mt-2 h-px w-52 bg-white/30" />
          <p className="mt-2 text-xs tracking-wider text-white/60">CEO of Furoshiwa Inc.</p>
        </div>
      </section>

      {/* ICA-STYLE HOW TO JOIN FOOTER */}
      <footer
        id="furo-join"
        className="mx-auto max-w-[1400px] border-t border-sky-200/15 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">Join Furoshiwa Inc.</h2>
            <p className="mt-3 text-sm text-white/65">
              Connect with Furoshiwa Incorporated via the official Discord server and Roblox group
              to enlist in Icecore, Clearance, Coldframe, or The Knights of Furo.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://discord.com/invite/ZCMY2wcyhW"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                Join Furoshiwa Discord
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://www.roblox.com/communities/7436675/Furoshiwa-Inc#!/about"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-sky-200/30 bg-sky-200/10 px-5 py-2.5 text-xs font-semibold text-sky-100 transition-colors hover:bg-sky-200/20 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                Roblox Group
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="border-l-2 border-sky-300/60 pl-4">
              <p className="text-sm font-bold text-white">Foundation-Aligned Supplier</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Primary firearms supplier to the SCP Foundation since 2011, operating behind the
                ice walls of Antarctica.
              </p>
            </div>
            <div className="border-l-2 border-white/30 pl-4">
              <p className="text-sm font-bold text-white">Coldframe R&amp;D</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                24 factory-documented weapons across 6 classes plus ongoing concept research for
                anomalous threat response.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
