import { useEffect } from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';

const TSB_DIVISIONS = [
  {
    name: 'Bite Force Division',
    role: 'Main Force',
    access: 'Applications & Tryouts Only',
    leader: 'bootstrapspice5',
    restriction: null,
    description:
      'The main combat division of The Shark Biters. Dedicated to secretly eliminating guards inside the CDC while remaining undetected due to their light loadout.',
  },
  {
    name: 'Hammerhead Division',
    role: 'Combative',
    access: 'Handpick & Tryouts Only',
    leader: 'Jr_nxghtzz',
    restriction: 'CDRP TYPE-I personnel cannot join this division.',
    description:
      'The crushing jaw force of TSB, composed of its most skilled and hardened members chosen to turn disadvantages into decisive moments. Unlike Bite Force and Shark Eyes, Hammerhead creates crashing waves through high-intensity combat, hitting the Foundation from all sides.',
  },
  {
    name: 'Shark Eyes Division',
    role: 'Spies & External Affairs',
    access: 'Handpick & Applications Only',
    leader: 'D-7771 | guywithgun7',
    restriction: 'CDRP TYPE-IV personnel cannot join this division.',
    description:
      'Manages relations with other Class-D Gangs and factions while tracking site activity outside the CDC. During tests or CDRP TYPE-I, TYPE-II, and TYPE-III escorts, operatives log everything they observe, who they meet, relations established, and events witnessed.',
  },
];

const CHAIN_OF_COMMAND = [
  {
    tier: '[HC] High Command',
    accent: 'text-sky-300 border-sky-400/60',
    ranks: [
      {
        title: 'Shark King',
        meta: '1 Position · Gang Leader',
        desc: 'Leader of the ocean. Holds ultimate authority over the entire organization and makes the final decisions.',
      },
      {
        title: 'Shark Leviathan',
        meta: '1 Position · Second-in-Command',
        desc: 'Second-in-command who oversees all operations and ensures every division functions properly.',
      },
      {
        title: 'Shark Commander',
        meta: '2 Positions · Third-in-Command',
        desc: 'Third-in-command who oversees all operations and ensures every division functions properly.',
      },
    ],
  },
  {
    tier: '[HR] High Ranks',
    accent: 'text-cyan-300 border-cyan-400/50',
    ranks: [
      {
        title: 'Warden of Emperor',
        meta: '3 Positions · Handpicked',
        desc: 'Elite guardians trusted with protecting the authority of High Command and supervising important operations.',
      },
      {
        title: 'Phantom Shark',
        meta: '4 Positions · Handpicked',
        desc: 'Stealth specialists and experienced operatives known for strategy, intelligence gathering, and silent execution of missions.',
      },
      {
        title: 'Wave Breaker',
        meta: '5 Positions · Handpicked',
        desc: 'Powerful frontline leaders who lead teams through difficult challenges and keep the organization strong during conflict.',
      },
    ],
  },
  {
    tier: '[MR] Middle Ranks',
    accent: 'text-blue-300 border-blue-400/50',
    ranks: [
      {
        title: 'Head Shark',
        meta: '8 Positions · Handpicked',
        desc: 'Senior members responsible for overseeing lower ranks and assisting leadership in maintaining order.',
      },
      {
        title: 'Riptide Shark',
        meta: 'INF · 200 Points',
        desc: 'Fast and reliable operatives who actively participate in missions and support team coordination.',
      },
      {
        title: 'Blacktip Shark',
        meta: 'INF · 170 Points',
        desc: 'Experienced fighters known for consistency and loyalty.',
      },
      {
        title: 'Hunter Shark',
        meta: 'INF · 140 Points',
        desc: 'Skilled and determined members focused on completing objectives and proving their strength.',
      },
    ],
  },
  {
    tier: '[LR] Low Ranks',
    accent: 'text-slate-300 border-slate-400/40',
    ranks: [
      {
        title: 'Wave Shark',
        meta: 'INF · 105 Points',
        desc: 'Active members who participate regularly and contribute to the community.',
      },
      {
        title: 'Elite Shark',
        meta: 'INF · 70 Points',
        desc: 'Dedicated members who have proven their reliability and skill among the lower ranks.',
      },
      {
        title: 'Senior Shark',
        meta: 'INF · 50 Points',
        desc: 'Experienced members who understand the rules and help maintain activity.',
      },
      {
        title: 'Young Shark',
        meta: 'INF · 20 Points',
        desc: 'Developing members learning the structure and working toward higher ranks.',
      },
      {
        title: 'Junior Shark',
        meta: 'INF · Tryout or Application',
        desc: 'Entry-level members who recently joined and are beginning their journey.',
      },
    ],
  },
];

const PROMOTION_POINTS = [
  {
    activity: 'Hosting Deployment',
    points: '+4',
    rule: 'Given to the Host and Co-Hosts of the deployment (only MR+ can Co-Host deployments).',
  },
  {
    activity: 'Official Deployment',
    points: '+3',
    rule: 'Earned every 30 minutes. Members also earn +2 points for attending a test with video or screenshot proof (applies to both Solo and Official deployments).',
  },
  {
    activity: 'Self-Deployment',
    points: '+2',
    rule: 'Earned every 30 minutes. Points may be subtracted as a method of punishment.',
  },
];

const TSB_AWARDS = [
  {
    name: 'Tidal Milestone',
    req: 'Reach 275 total points.',
  },
  {
    name: 'Apex Milestone',
    req: 'Reach 275 total points.',
  },
  {
    name: 'Shark of the Week',
    req: 'Chosen weekly for the most active TSB member.',
  },
];

const TSB_RULES = [
  'Follow Discord and Roblox Terms of Service at all times.',
  'Obey all rules of any SCP:RP site while deployed.',
  'Rules are applied in the general sense; HR/HC retain the right to apply them in spirit.',
  'All loopholes are invalid and strictly forbidden. Report any loophole to HR/HC.',
  'Treat others with respect regardless of previous non-TSB grievances.',
  'Follow TSB Site Conduct rules at all times.',
  'TSB enforces a 3-strike system; reaching a 3rd strike results in removal from the faction.',
];

const SITE_CONDUCT = [
  {
    severity: '1 Strike',
    accent: 'text-amber-300',
    offenses: [
      'Insulting members or instigating senseless violence or arguments',
      'Unauthorized morph changes',
      'Killing civilians without a valid reason',
    ],
  },
  {
    severity: '2 Strikes',
    accent: 'text-orange-400',
    offenses: [
      'Breaking the Random Rioting cooldown (Verbal Warning / Session Ban in 416)',
      'Deploying with an unauthorized morph',
    ],
  },
  {
    severity: 'Removal',
    accent: 'text-red-400',
    offenses: ['Breaking Roblox or Discord Terms of Service', 'Leaking confidential information'],
  },
];

const TSB_SIGNATORIES = [
  { sig: 'MSG_Bubix', font: '"Great Vibes", cursive', role: 'Former 1IC' },
  { sig: 'AtomowkA098', font: '"Dancing Script", cursive', role: 'Former 2IC' },
  { sig: 'Nominalmetal', font: '"Great Vibes", cursive', role: 'Shark Leviathan' },
  { sig: 'Thatpurplepersonlol', font: '"Caveat", cursive', role: 'Former HR' },
  { sig: 'Guywithgun7', font: '"Great Vibes", cursive', role: 'Shark King' },
];

export default function TsbSubpage() {
  const { flipTo } = usePageFlip();

  useEffect(() => {
    document.title = 'The Shark Biters | Class-D Reform Programme · Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/tsb-logo.png';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#060a10] text-white">
      {/* FULL-BLEED DEEP OCEAN HERO */}
      <section className="relative h-screen min-h-[680px] w-full bg-[#060a10]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/tsb-hero.jpg"
            alt="The Shark Biters Syndicate Formation"
            width={1024}
            height={486}
            className="h-full w-full object-cover object-center [filter:brightness(0.88)_contrast(1.06)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,10,16,0.72) 0%, rgba(6,10,16,0.08) 26%, rgba(6,10,16,0.12) 74%, rgba(6,10,16,0.98) 100%)',
            }}
          />
        </div>

        {/* CENTERED 3-COLUMN SUBPAGE NAVBAR (MATCHES FAD & MP) */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="/images/tsb-logo.png"
              alt="The Shark Biters Official Emblem"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              The Shark Biters
            </span>
          </a>

          <nav
            aria-label="TSB Navigation"
            className="relative hidden items-center gap-6 rounded-full border border-sky-300/20 bg-[#0a131f]/75 px-6 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={() => flipTo('/cdrp')}
              className="inline-flex items-center gap-1.5 text-sky-300 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              CDRP
            </button>
            <a href="#tsb-divisions" className="transition-colors hover:text-white">
              Divisions
            </a>
            <a href="#tsb-ranks" className="transition-colors hover:text-white">
              Hierarchy
            </a>
            <a href="#tsb-conduct" className="transition-colors hover:text-white">
              Conduct
            </a>
            <a href="#tsb-join" className="transition-colors hover:text-white">
              Join TSB
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/ucXAzZtvQg"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/20 bg-[#0a131f]/75 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-sky-300/20 bg-[#0a131f]/75 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:flex"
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

      {/* WHO WE ARE & CREED OF BALANCE */}
      <section className="mx-auto max-w-[1400px] px-6 py-20 sm:px-12">
        <div className="grid gap-10 border-b border-sky-300/10 pb-14 lg:grid-cols-[1fr_1.45fr] lg:items-start">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              The Shark Biters
            </h1>
            <p
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
              className="mt-4 text-lg italic text-sky-200/85"
            >
              “Everyone here is a shark; we’re the ones willing to bite back at the hand that harms
              us.”
            </p>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-white/78">
            <p>
              <strong className="text-white">The Shark Biters (TSB)</strong> is a syndicate of
              elite violent offenders, career criminals, and gang members united under a single
              creed: <strong className="text-sky-300">Balance</strong>. Born during a mass test with{' '}
              <strong className="text-white">SCP-12955</strong>, they saw the apex predator as a
              symbol of survival, dominance, and natural order.
            </p>
            <p>
              When Foundation personnel abuse their power or researchers act unchecked, balance is
              broken in the eyes of the sharks. TSB does not restore order through reckless chaos,
              but through patience, tactics, and precise action. Operatives are known for circling
              targets in groups or pacing around enemies alone to inspect them, assert dominance,
              and strike once when least expected.
            </p>
          </div>
        </div>

        {/* Official TSB Recruitment & Syndicate Posters */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-sky-300/15 bg-[#0a121d]">
            <img
              src="/images/tsb-poster-fight.jpg"
              alt="The Shark Biters: Fighting for a Better Life"
              width={1024}
              height={556}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-2xl border border-sky-300/15 bg-[#0a121d]">
            <img
              src="/images/tsb-poster-join.jpg"
              alt="The Shark Biters Operatives and Emblem"
              width={1024}
              height={607}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* THREE DIVISIONS */}
      <section
        id="tsb-divisions"
        className="mx-auto max-w-[1400px] border-t border-sky-300/10 px-6 py-20 sm:px-12"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-sky-300/10 pb-8 md:flex-row md:items-end">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Divisions</h2>
          <p className="text-xs text-sky-200/70">
            Members cannot serve in Hammerhead and Shark Eyes at the same time
          </p>
        </div>

        <div className="divide-y divide-white/10">
          {TSB_DIVISIONS.map((div) => (
            <div
              key={div.name}
              className="grid gap-6 py-9 lg:grid-cols-[280px_1fr_240px] lg:items-start"
            >
              <div className="border-l-2 border-sky-400/60 pl-4">
                <h3 className="text-xl font-bold text-white">{div.name}</h3>
                <p className="mt-1 text-xs font-medium text-sky-300/80">{div.role}</p>
                <p className="mt-2 text-xs text-white/55">
                  Leader:{' '}
                  <span translate="no" className="font-semibold text-white/85">
                    {div.leader}
                  </span>
                </p>
              </div>
              <div className="space-y-2 text-sm leading-relaxed text-white/75">
                <p>{div.description}</p>
                {div.restriction ? (
                  <p className="text-xs font-semibold text-red-300/90">{div.restriction}</p>
                ) : null}
              </div>
              <div className="text-xs font-medium text-sky-200/80 lg:text-right">{div.access}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CHAIN OF COMMAND */}
      <section
        id="tsb-ranks"
        className="mx-auto max-w-[1400px] border-t border-sky-300/10 px-6 py-20 sm:px-12"
      >
        <div className="border-b border-sky-300/10 pb-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Chain of Command
          </h2>
        </div>

        <div className="mt-10 space-y-14">
          {CHAIN_OF_COMMAND.map((group) => (
            <div key={group.tier}>
              <h3 className={`border-l-2 pl-4 text-sm font-bold tracking-wider uppercase ${group.accent}`}>
                {group.tier}
              </h3>
              <div className="mt-4 divide-y divide-white/10 border-t border-white/10">
                {group.ranks.map((r) => (
                  <div
                    key={r.title}
                    className="grid gap-3 py-5 lg:grid-cols-[220px_220px_1fr] lg:items-baseline"
                  >
                    <span className="text-base font-bold text-white">{r.title}</span>
                    <span className="text-xs font-medium text-sky-200/75 tabular-nums">
                      {r.meta}
                    </span>
                    <p className="text-sm leading-relaxed text-white/70">{r.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROMOTION SYSTEM, AWARDS & SITE CONDUCT */}
      <section
        id="tsb-conduct"
        className="mx-auto max-w-[1400px] space-y-16 border-t border-sky-300/10 px-6 py-20 sm:px-12"
      >
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="border-b border-sky-300/10 pb-4 text-2xl font-bold text-white">
              Promotion Point System
            </h2>
            <div className="divide-y divide-white/10">
              {PROMOTION_POINTS.map((p) => (
                <div key={p.activity} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 py-4">
                  <span className="text-sm font-semibold text-white">{p.activity}</span>
                  <span className="text-sm font-extrabold text-sky-300 tabular-nums">
                    {p.points} pts
                  </span>
                  <p className="col-span-2 text-xs leading-relaxed text-white/65">{p.rule}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="border-b border-sky-300/10 pb-4 text-2xl font-bold text-white">
              Syndicate Awards
            </h2>
            <div className="divide-y divide-white/10">
              {TSB_AWARDS.map((a) => (
                <div
                  key={a.name}
                  className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline"
                >
                  <span className="text-sm font-semibold text-white">{a.name}</span>
                  <span className="text-xs text-sky-200/75">{a.req}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-12 border-t border-white/10 pt-14 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-2xl font-bold text-white">Code &amp; Rules</h2>
            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-white/75">
              {TSB_RULES.map((rule) => (
                <li key={rule} className="flex gap-2.5">
                  <span className="text-sky-400" aria-hidden="true">
                    ·
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">Site Conduct Severity</h2>
            <div className="mt-5 divide-y divide-white/10 border-t border-white/10">
              {SITE_CONDUCT.map((row) => (
                <div key={row.severity} className="grid gap-3 py-4 sm:grid-cols-[110px_1fr]">
                  <span className={`text-xs font-extrabold uppercase ${row.accent}`}>
                    {row.severity}
                  </span>
                  <ul className="space-y-1.5 text-xs leading-relaxed text-white/75">
                    {row.offenses.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HANDBOOK SIGNATORIES */}
      <section className="mx-auto max-w-[1400px] border-t border-sky-300/10 px-6 py-20 sm:px-12">
        <h2 className="text-center text-2xl font-bold tracking-tight text-white">Signatories</h2>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {TSB_SIGNATORIES.map((s) => (
            <div key={s.sig} className="text-center">
              <p
                style={{ fontFamily: s.font }}
                className="text-3xl text-sky-100/95"
              >
                {s.sig}
              </p>
              <div className="mx-auto mt-2 h-px w-32 bg-sky-300/25" />
              <p className="mt-2 text-[11px] font-semibold tracking-wider text-sky-300/75 uppercase">
                {s.role}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ICA-STYLE HOW TO JOIN FOOTER */}
      <footer
        id="tsb-join"
        className="mx-auto max-w-[1400px] border-t border-sky-300/10 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">How to Join</h2>
            <p className="mt-3 text-sm text-white/65">
              Join The Shark Biters Discord server or submit the official Entry Application form
              for tryout schedules, division recruitment, and deployments.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://discord.gg/ucXAzZtvQg"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                Join TSB Discord
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://forms.gle/AiVhJpaY4dUCVJCX9"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-400/10 px-6 py-2.5 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-400/20 focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:outline-none"
              >
                Entry Application
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="border-l-2 border-sky-400/60 pl-4">
              <p className="text-sm font-bold text-white">Junior Shark Entry</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Enter as a Junior Shark by passing a TSB tryout or submitting the official Entry
                Application form.
              </p>
            </div>
            <div className="border-l-2 border-cyan-400/60 pl-4">
              <p className="text-sm font-bold text-white">Division Placement</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Bite Force (Apps &amp; Tryouts), Hammerhead (Handpick &amp; Tryouts, no TYPE-I),
                or Shark Eyes (Handpick &amp; Apps, no TYPE-IV).
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
