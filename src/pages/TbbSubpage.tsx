import { useEffect } from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';

const STAND_FOR = [
  'Protecting Class-D personnel from abuse, exploitation, and needless sacrifice',
  'Building networks of trust, trade, and mutual support among the imprisoned',
  'Securing resources, equipment, and alliances that improve our odds of survival',
  'Organizing resistance against cruelty and unjust treatment within the Foundation',
  'Making sure nobody has to face this place alone',
];

const TBB_DIVISIONS = [
  {
    code: 'TBB',
    name: 'The Black Bargain Mainforce',
    description:
      'Dedicated to enhancing Class-D quality of life and protecting inmates who cannot protect themselves, choosing words and bargains before bloodshed while standing firmly against Foundation abuse.',
  },
  {
    code: 'TBB-C',
    name: 'Combative Branch',
    description:
      'The sworn combative arm of The Black Bargain, composed of battle-ready operatives pledged to The Trader and The Hollowed. Stands for the safety of Hollowed leadership above all else.',
  },
  {
    code: 'TBB-I',
    name: 'Intelligence Branch',
    description:
      'Specialized operatives tasked with high-risk intelligence gathering and infiltration across the Foundation and external groups to keep The Black Bargain informed.',
  },
];

const HOLLOWED_LEADERSHIP = [
  { name: 'The Trader', title: 'NPC · Ray of Hope', desc: 'She who protects her children and aids Class-D personnel through their struggle.' },
  { name: 'Turnzis', title: 'The Contractor · Faction Leader', desc: 'Stayed behind to protect those of The Black Bargain.' },
  { name: 'Crim', title: 'The Moone Confidant · 2IC', desc: 'Ensures TBB-C members maintain composure and readiness at all times.' },
  { name: 'Mavoleth', title: 'The Confidant · Main Branch HC', desc: 'High Command oversight across Mainforce operations and combat readiness.' },
  { name: 'Yessamcan', title: 'Voxtide · Main Branch HR', desc: 'Ensures loyalty across The Black Bargain.' },
  { name: 'Ver_t1g', title: 'The Bargainer · Main Branch HR', desc: 'Manages arms trade between The Black Bargain and its allies.' },
  { name: 'Master_aki', title: 'The Blood Merchant · Main Branch HR', desc: 'Supervises trade between The Black Bargain and allied groups.' },
  { name: 'Factions', title: 'The Sworn Broker · Main Branch HR', desc: 'Main Branch High Rank.' },
  { name: 'Pug', title: 'The Gatherer · TBB-C HC', desc: 'High Command leading TBB-C and relaying directives from High Ranks.' },
  { name: 'Maiway', title: 'The Silenced · TBB-C HR', desc: 'Imposes discipline and organization over TBB-C.' },
  { name: 'Irfooooo', title: 'Nox · TBB-C HR', desc: 'TBB-C High Rank.' },
];

const MAINFORCE_RANKS = [
  {
    tier: 'The-Marked (MR)',
    ranks: [
      {
        name: 'Covenant Brother & Sister',
        req: '100 Points + 10 Events Hosted',
        desc: 'Trusted leader who unites The-Marked and The-Bought.',
      },
      {
        name: 'Veilborn',
        req: '80 Points + 3 Events Hosted',
        desc: 'Initiated veteran who mentors the Ashborn.',
      },
      {
        name: 'Blood Clause',
        req: '60 Points + 1 Week as Echo-Thrall',
        desc: 'Enforces minor contracts across the syndicate.',
      },
      {
        name: 'Echo-Thrall',
        req: '40 Points + Pass MR App',
        desc: 'Touched by the bargain’s voice.',
      },
    ],
  },
  {
    tier: 'The-Bought (LR)',
    ranks: [
      {
        name: 'Pricebound',
        req: '35 Points + 1 Week as Whisper-Chained',
        desc: 'Chosen for specific tasks and trusted to deliver.',
      },
      {
        name: 'Whisper-Chained',
        req: '25 Points + 5 Days as Oath-Fodder',
        desc: 'Begins hearing guidance from the Pact.',
      },
      {
        name: 'Oath-Fodder',
        req: '15 Points',
        desc: 'First to serve in risk; courage is their virtue.',
      },
      {
        name: 'Ashborn',
        req: 'Entry Rank',
        desc: 'Fresh recruits, newly bound to the Bargain.',
      },
    ],
  },
];

const COMBATANT_RANKS = [
  {
    tier: 'The-Marked (MR)',
    ranks: [
      {
        name: 'Witness',
        req: '100 Points + 2 Weeks as Bearer + 5 Events Hosted',
        desc: 'The elite of The Black Bargain under HMR and HR command, executing orders without hesitation.',
      },
      {
        name: 'Bearer',
        req: '60 Points + Pass MR App',
        desc: 'Trusted guards standing beside HMR and High Ranks to neutralize threats.',
      },
    ],
  },
  {
    tier: 'The-Bought (LR)',
    ranks: [
      {
        name: 'Sentinel',
        req: '30 Points + 5 Days as Vanguard',
        desc: 'Stands firm against the Foundation, protecting those in need under HR orders.',
      },
      {
        name: 'Vanguard',
        req: 'Entry Rank',
        desc: 'Frontline fighters standing against Foundation abuse of Class-D personnel.',
      },
    ],
  },
];

const HOSTING_POINTS = [
  { label: 'Training', pts: '+5' },
  { label: 'Official Deployment', pts: '+4' },
  { label: 'Tryout', pts: '+4' },
  { label: 'Organizing Riot', pts: '+3' },
  { label: 'Sub-Division Tryout', pts: '+2' },
];

const ATTENDING_POINTS = [
  { label: 'Official Deployment', pts: '+3' },
  { label: 'Training (host discretion)', pts: '+1 to +4' },
  { label: 'Participating in Official Riot', pts: '+2' },
  { label: 'Assisting in Tryout / Sub-Division Tryout', pts: '+1' },
  { label: 'Self-Deployment (per 20 minutes)', pts: '+1' },
  { label: 'Protecting VIP', pts: '×1.5 Multiplier' },
];

const SKIRMISH_POINTS = [
  { label: 'Hosting Scrim', pts: '+4' },
  { label: 'Attending Scrim', pts: '+1 to +4' },
  { label: 'Winning a Scrim', pts: 'Bonus (HC+ discretion)' },
];

const SPECIAL_COMMANDS = [
  { cmd: '“Chain (X)”', action: 'Execute the designated person or group.' },
  { cmd: '“Scour (X)”', action: 'Aim at the designated person or group.' },
  { cmd: '“Bargain (X)”', action: 'Follow or pursue the designated person or group.' },
  {
    cmd: '“Her presence is a blessing”',
    action: 'The HR feels threatened. Prepare for a possible gunfight.',
  },
];

const TBB_RULES = [
  'Keep the server clean from drama and respect all members regardless of rank or past problems (open a ticket instead of arguing in main chat).',
  'Comply with High Rank commands without exception.',
  'Rioting within TBB is permitted without HR approval (keep it moderated). Line baiting counts as rioting and is against the rules.',
  'Maintain realistic roleplay standards and proper grammar during RP.',
  'The One Life Rule is active at all times: information witnessed before dying cannot be acted upon after respawn.',
  'Follow Roblox Terms of Service, Site-416 rules, and all morph regulations (use the full morph command in the morph locker).',
  'NSFW, gore, and rule loopholes are strictly prohibited and result in punishment or permanent blacklist.',
  'Interactions with Ethics Committee or ICA personnel regarding sensitive faction matters require HR+ supervision.',
];

export default function TbbSubpage() {
  const { flipTo } = usePageFlip();

  useEffect(() => {
    document.title = 'The Black Bargain | Class-D Reform Programme · Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/tbb-logo.png';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#0a0806] text-white">
      {/* FULL-BLEED OBSIDIAN & BARGAIN GOLD HERO */}
      <section className="relative h-screen min-h-[680px] w-full bg-[#0a0806]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/tbb-hero.jpg"
            alt="The Black Bargain Syndicate Illustration"
            width={1024}
            height={441}
            className="h-full w-full object-cover object-center [filter:brightness(0.86)_contrast(1.06)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(10,8,6,0.72) 0%, rgba(10,8,6,0.06) 24%, rgba(10,8,6,0.14) 76%, rgba(10,8,6,0.98) 100%)',
            }}
          />
        </div>

        {/* CENTERED 3-COLUMN SUBPAGE NAVBAR */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="/images/tbb-logo.png"
              alt="The Black Bargain Official Emblem"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              The Black Bargain
            </span>
          </a>

          <nav
            aria-label="TBB Navigation"
            className="relative hidden items-center gap-6 rounded-full border border-amber-300/20 bg-[#1a130b]/75 px-6 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={() => flipTo('/cdrp')}
              className="inline-flex items-center gap-1.5 text-amber-300 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              CDRP
            </button>
            <a href="#tbb-branches" className="transition-colors hover:text-white">
              Branches
            </a>
            <a href="#tbb-ranks" className="transition-colors hover:text-white">
              Hierarchy
            </a>
            <a href="#tbb-points" className="transition-colors hover:text-white">
              Points
            </a>
            <a href="#tbb-join" className="transition-colors hover:text-white">
              Join TBB
            </a>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/wP3UYe4tA6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/20 bg-[#1a130b]/75 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="hidden items-center gap-2 rounded-full border border-amber-300/20 bg-[#1a130b]/75 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:flex"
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

      {/* ORIGIN STORY & THE TRADER POSTER */}
      <section className="mx-auto max-w-[1400px] px-6 py-20 sm:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_360px] lg:items-center">
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                The Black Bargain
              </h1>
              <p
                style={{ fontFamily: '"Cormorant Garamond", serif' }}
                className="mt-3 text-xl italic text-amber-200/90"
              >
                “No Chains. No Masters. Only Bargains.”
              </p>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-white/78">
              <p>
                Site-416 is a place where people disappear. Some are sent to testing and never come
                back; most are treated like numbers on a clipboard until there is nothing left.
                Then she came. Some call her <strong className="text-amber-200">The Trader</strong>.
                To many in the cells, she was the first person who treated them like human beings,
                reminding them that suffering in silence was never the only option.
              </p>
              <p>
                That is where <strong className="text-white">The Black Bargain</strong> began.
                Not as mindless rioters, but as Class-D standing together, trading what they have,
                and protecting their own. We believe in words before violence, bargains before
                bloodshed, unity before desperation, and mercy before extinction. If pushed or
                cornered, we will answer.
              </p>
            </div>

            <div className="border-l-2 border-amber-400/60 pl-5">
              <h2 className="text-sm font-bold tracking-wider text-amber-300 uppercase">
                What We Stand For
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-white/75">
                {STAND_FOR.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="text-amber-400" aria-hidden="true">
                      ·
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-xs font-semibold tracking-wider text-amber-200/80 uppercase">
              No more dying in silence.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-amber-300/20 bg-[#140f0a] shadow-2xl">
            <img
              src="/images/tbb-trader-poster.jpg"
              alt="Glory to The Trader Poster"
              width={380}
              height={512}
              loading="lazy"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* THREE BRANCHES */}
      <section
        id="tbb-branches"
        className="mx-auto max-w-[1400px] border-t border-amber-300/10 px-6 py-20 sm:px-12"
      >
        <div className="border-b border-amber-300/10 pb-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Branches</h2>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {TBB_DIVISIONS.map((div) => (
            <div key={div.code} className="border-l-2 border-amber-400/60 pl-5">
              <span className="text-xs font-extrabold tracking-widest text-amber-300">
                {div.code}
              </span>
              <h3 className="mt-1 text-xl font-bold text-white">{div.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">{div.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HIERARCHY: THE HOLLOWED, MAINFORCE & TBB-C */}
      <section
        id="tbb-ranks"
        className="mx-auto max-w-[1400px] space-y-16 border-t border-amber-300/10 px-6 py-20 sm:px-12"
      >
        <div>
          <div className="border-b border-amber-300/10 pb-6">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              The Hollowed &amp; Leadership
            </h2>
          </div>
          <div className="divide-y divide-white/10">
            {HOLLOWED_LEADERSHIP.map((l) => (
              <div
                key={l.name}
                className="grid gap-2 py-4 lg:grid-cols-[190px_280px_1fr] lg:items-baseline"
              >
                <span translate="no" className="text-base font-bold text-white">
                  {l.name}
                </span>
                <span className="text-xs font-semibold text-amber-300/85">{l.title}</span>
                <p className="text-sm text-white/70">{l.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-14 border-t border-white/10 pt-14 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold text-white">The Black Bargain Mainforce</h3>
            <div className="mt-6 space-y-8">
              {MAINFORCE_RANKS.map((group) => (
                <div key={group.tier}>
                  <h4 className="border-l-2 border-amber-400/60 pl-3 text-xs font-bold tracking-wider text-amber-300 uppercase">
                    {group.tier}
                  </h4>
                  <div className="mt-3 divide-y divide-white/10 border-t border-white/10">
                    {group.ranks.map((r) => (
                      <div key={r.name} className="py-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="text-base font-bold text-white">{r.name}</span>
                          <span className="text-xs font-medium text-amber-200/80 tabular-nums">
                            {r.req}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-white/65">{r.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-white">TBB-C / Combatants</h3>
            <div className="mt-6 space-y-8">
              {COMBATANT_RANKS.map((group) => (
                <div key={group.tier}>
                  <h4 className="border-l-2 border-orange-400/60 pl-3 text-xs font-bold tracking-wider text-orange-300 uppercase">
                    {group.tier}
                  </h4>
                  <div className="mt-3 divide-y divide-white/10 border-t border-white/10">
                    {group.ranks.map((r) => (
                      <div key={r.name} className="py-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="text-base font-bold text-white">{r.name}</span>
                          <span className="text-xs font-medium text-orange-200/80 tabular-nums">
                            {r.req}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-white/65">{r.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* POINTS SYSTEM, SPECIAL COMMANDS & GUIDELINES */}
      <section
        id="tbb-points"
        className="mx-auto max-w-[1400px] space-y-16 border-t border-amber-300/10 px-6 py-20 sm:px-12"
      >
        <div className="flex flex-col justify-between gap-3 border-b border-amber-300/10 pb-6 md:flex-row md:items-end">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Points System
          </h2>
          <p className="text-xs font-semibold text-amber-300/85">
            Points reset after every promotion
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-3">
          <div>
            <h3 className="border-b border-white/10 pb-3 text-sm font-bold tracking-wider text-amber-300 uppercase">
              Hosting
            </h3>
            <div className="divide-y divide-white/10">
              {HOSTING_POINTS.map((p) => (
                <div key={p.label} className="flex items-baseline justify-between gap-3 py-3">
                  <span className="text-sm text-white/85">{p.label}</span>
                  <span className="text-sm font-bold text-amber-300 tabular-nums">{p.pts}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="border-b border-white/10 pb-3 text-sm font-bold tracking-wider text-amber-300 uppercase">
              Attending &amp; Duties
            </h3>
            <div className="divide-y divide-white/10">
              {ATTENDING_POINTS.map((p) => (
                <div key={p.label} className="flex items-baseline justify-between gap-3 py-3">
                  <span className="text-sm text-white/85">{p.label}</span>
                  <span className="text-sm font-bold text-amber-300 tabular-nums">{p.pts}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="border-b border-white/10 pb-3 text-sm font-bold tracking-wider text-orange-300 uppercase">
              Skirmish Team
            </h3>
            <div className="divide-y divide-white/10">
              {SKIRMISH_POINTS.map((p) => (
                <div key={p.label} className="flex items-baseline justify-between gap-3 py-3">
                  <span className="text-sm text-white/85">{p.label}</span>
                  <span className="text-sm font-bold text-orange-300 tabular-nums">{p.pts}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-12 border-t border-white/10 pt-14 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold text-white">Special HR Commands</h3>
            <div className="mt-4 divide-y divide-white/10 border-t border-white/10">
              {SPECIAL_COMMANDS.map((c) => (
                <div key={c.cmd} className="py-4">
                  <span className="text-sm font-bold text-amber-200">{c.cmd}</span>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">{c.action}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-white">Faction Guidelines</h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-white/75">
              {TBB_RULES.map((rule) => (
                <li key={rule} className="flex gap-2.5">
                  <span className="text-amber-400" aria-hidden="true">
                    ·
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ICA-STYLE HOW TO JOIN FOOTER */}
      <footer
        id="tbb-join"
        className="mx-auto max-w-[1400px] border-t border-amber-300/10 px-6 py-16 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">How to Join</h2>
            <p className="mt-3 text-sm text-white/65">
              Join The Black Bargain Discord server for tryouts, Mainforce and TBB-C recruitment,
              and deployment schedules.
            </p>
            <a
              href="https://discord.gg/wP3UYe4tA6"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Join TBB Discord
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="border-l-2 border-amber-400/60 pl-4">
              <p className="text-sm font-bold text-white">TBB Mainforce</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Begin as Ashborn and advance through The-Bought and The-Marked via deployments,
                trainings, events, and MR applications.
              </p>
            </div>
            <div className="border-l-2 border-orange-400/60 pl-4">
              <p className="text-sm font-bold text-white">TBB-C Combatants</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                Enter as Vanguard through combat selection and advance to Sentinel, Bearer, and
                Witness protecting The Hollowed.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
