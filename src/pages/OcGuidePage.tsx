import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Search, ShieldCheck } from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { DepartmentsDropdown } from '../components/DepartmentsDropdown';
import { SubfactionsMenu } from '../components/SubfactionsMenu';

const SUBMISSION_RULES = [
  {
    title: 'Discord Message Thresholds',
    detail:
      '300 non-spammed messages in Site-416: Roleplay for your first regular OC, and 500 messages for your first EOC/AOC. Add +150 messages for every additional OC/EOC/AOC beyond the first.',
  },
  {
    title: 'Naming, Ntags & Rtags',
    detail:
      'Realistic first and last names only (no tagging in-game, no celebrity/fictional names, no codenames unless your faction has the perk). No extra titles or ranks in nametags (singular academic prefixes like Dr. are allowed). Custom fonts in nametags/rtags and custom rtag requests are banned.',
  },
  {
    title: 'Lore Standards & Zero AI Writing',
    detail:
      'Regular OCs require at least 2 pages of proper English lore (font size 11-13) covering general description, early life, recruitment, and current state. AOCs and EOCs require substantially deeper justification. Using AI for anything beyond brainstorming is strictly forbidden.',
  },
  {
    title: 'Faction Limits & OCO Authority',
    detail:
      'One faction per OC and one OC per individual per faction (unless listed under official exceptions). Only OC Oversight can approve or deny OCs. You may ping your assigned OCO reviewer once every 24 hours during active review.',
  },
  {
    title: 'Post-Approval Changes',
    detail:
      'Active morph or present-lore updates may be made without review if they follow all rules and are clearly displayed on your Character Creation forum post. Past-lore edits and AOC/EOC ability changes still require OCO review.',
  },
];

const MORPH_AND_BALANCE_RULES = [
  {
    rule: 'No Godmodding / Powercap / Cooldowns',
    note: 'OCs cannot be invincible, immortal, or unaffected by others. No world-altering powers; anomalous abilities must include clear stamina costs, cooldowns, and weaknesses.',
  },
  {
    rule: 'Humanoid Base & Species Limits',
    note: 'Most OCs must be humanoid. Mythical/extinct non-humanoid beings (dragons, phoenixes) are banned. Non-Homo sapiens species require reasonable SCP Wiki citation; hybrid AOCs are exceedingly rare inside the Foundation.',
  },
  {
    rule: 'Augmentations & Robotics',
    note: 'Non-anomalous augmentations and robots count as regular OCs but are balanced with the same strictness as AOCs and require a clear feature list.',
  },
  {
    rule: 'Class-D OC Morph Restrictions',
    note: 'Must resemble prisoners: no jackets, capes, bags/backpacks, headphones, tactical gear, or contraband. Hats, books, scarves, non-sharp glasses, and non-obstructing armbands are permitted (CDRP Type-I/II receive slightly more leniency).',
  },
  {
    rule: 'False Identities (ISD & IA Only)',
    note: 'Maximum one realistic False Identity per eligible OC. Among public teams, only Internal Security Department (SCPF public team covers) and Intelligence Agency (NGOI/HGOI covers with GoI HICOM permission) are eligible.',
  },
  {
    rule: 'NVG & Visual Restrictions',
    note: 'X-ray NVG colors (098 xxx xxx) and newnvg Highlight 3 are prohibited. Outline NVG colors (255 xxx xxx / xxx xxx 255) and SCRAMBLE against 096 (085 xxx xxx / xxx 098 xxx) are permitted. Overly comedic morphs are banned.',
  },
  {
    rule: 'Permscale Physical Limits',
    note: 'Values must stay between 0.9 and 1.2 (combative OCs are further restricted to 0.94 to 1.2 to prevent hitbox abuse). Head, width, and depth must match unless an OCO exception is granted. Physical traits cannot be arbitrarily changed after approval without an in-character procedure.',
  },
];

const RP_RULES = [
  ['No Metagaming', 'Your character only knows what they learned in-roleplay on-site as that OC.'],
  ['No Powerplaying', 'Never force or dictate outcomes for another player’s character.'],
  ['No NSFW / NSFL', 'Graphic, sexual, or Roblox ToS-violating roleplay is strictly forbidden.'],
  ['New Life Rule', 'Upon death in-game, your OC does not permanently die unless you choose so, but retains no memory of the events leading to death.'],
];

const SUBMISSION_TEMPLATE = `OC Count: 
Roblox Username: 
Proof of Message Requirement: 
Images of OC's Morph with Ntag Visible: 
Any Program Used For Assistance?: 
Do You Confirm No AI Usage?: 

OC's Full Name: 
OC's Team/Faction: 
Proof of Faction Membership: 

Morph Command:
[Insert Command Here]

[LORE HERE AND BELOW]`;

const GLOSSARY_TERMS = [
  ['Item #', 'Formal SCP identifier (always "SCP-####", e.g., SCP-173).'],
  ['Addendum', 'Supplementary section (Experiment Logs, Incident Reports, Interviews) appended to a file.'],
  ['The Administrator', 'Mysterious in-universe figure who may have founded the SCP Foundation.'],
  ['Area vs. Site', 'Sites are disguised behind mundane fronts; Areas are hidden completely from the public.'],
  ['Person of Interest (PoI)', 'An individual of special operational interest to the Foundation.'],
  ['[REDACTED] vs. [DATA EXPUNGED]', 'Redacted info is withheld by clearance level; Expunged info has been permanently deleted from records.'],
  ['SCiPNET', 'Foundation intranet and email system (canonical format: flast@dept.416.scp).'],
  ['Thaumaturgy', 'Magic, miracles, and the occult; practitioners are thaumatologists or GOC "Type Blues".'],
  ['Amnestics / Mnestics', 'Amnestics erase targeted memories; mnestics enhance memory and counter antimemetic effects.'],
  ['Paratechnology', 'Technology built upon anomalous principles (e.g., Prometheus Labs, Anderson Robotics).'],
  ['The Veil', 'The separation between the anomalous world and mundane normalcy maintained by the Foundation.'],
];

type GuideTab = 'rules' | 'morphs' | 'template' | 'writing' | 'glossary';

export default function OcGuidePage() {
  const { flipTo } = usePageFlip();
  const [activeTab, setActiveTab] = useState<GuideTab>('rules');
  const [copied, setCopied] = useState(false);
  const [glossaryQuery, setGlossaryQuery] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'OC Creation Guide · Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/ec-official-seal.png';
  }, []);

  const copyTemplate = async () => {
    try {
      await navigator.clipboard.writeText(SUBMISSION_TEMPLATE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const filteredGlossary = GLOSSARY_TERMS.filter(([term, def]) => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return true;
    return term.toLowerCase().includes(q) || def.toLowerCase().includes(q);
  });

  return (
    <div
      id="top"
      className="min-h-screen bg-[#08090c] text-white antialiased selection:bg-white/20 selection:text-white"
    >
      {/* Standard Mathematically Centered 3-Column Navbar */}
      <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
        <button
          type="button"
          onClick={() => flipTo('/')}
          className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
        >
          <img
            src="/images/ec-official-seal.png"
            alt="Site-416 Official Seal"
            width={34}
            height={34}
            className="h-8.5 w-8.5 object-contain"
          />
          <span className="text-[15px] font-bold tracking-tight text-white">OC Oversight</span>
        </button>

        <nav
          aria-label="OC Guide Navigation"
          className="relative hidden items-center gap-7 rounded-full border border-white/15 bg-[#12141a]/75 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
        >
          <DepartmentsDropdown currentPath="/oc-guide" />
          <SubfactionsMenu currentPath="/oc-guide" />
          <a href="#guide-tabs" className="transition-colors hover:text-white">
            Regulations
          </a>
          <a href="#post-approval" className="transition-colors hover:text-white">
            In-Game Usage
          </a>
        </nav>

        <div className="flex items-center justify-end gap-3">
          <a
            href="https://docs.google.com/document/d/1TMQtx4dsSTb02kBraf7rW-WBPZC9iMgRei9XjKBxNUQ/edit?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#12141a]/75 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15"
          >
            Original Doc
            <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => flipTo('/')}
            className="flex items-center gap-2 rounded-full border border-white/15 bg-[#12141a]/75 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15"
          >
            <img
              src="/images/ec-official-seal.png"
              alt="Site-416"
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

      {/* Editorial Header */}
      <section className="mx-auto max-w-[1280px] border-b border-white/10 px-6 pt-20 pb-16 sm:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-8">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Hitchhiker’s Guide to OCs
            </h1>
            <p className="max-w-2xl text-[15px] leading-relaxed text-white/75">
              Official Site-416 Character Creation Guide covering submission thresholds, morph and
              permscale limits, SCiPnet formatting, clinical-tone writing, and in-game deployment
              procedures.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <a
              href="https://docs.google.com/spreadsheets/d/1YmrgZkhuckWbL87RNd5yDvaQ7nRNHDmucwCC6a0T7l0/edit?gid=1335114281#gid=1335114281"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              <span>Faction Rules Sheet</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Main Interactive 5-Tab Guide */}
      <section id="guide-tabs" className="mx-auto max-w-[1280px] px-6 py-16 sm:px-12">
        <div
          role="tablist"
          aria-label="OC Creation Guide Sections"
          className="mb-10 flex flex-wrap gap-2 border-b border-white/10 pb-5"
        >
          {(
            [
              { id: 'rules', label: 'Submission Rules' },
              { id: 'morphs', label: 'Morphs, Balance & Permscale' },
              { id: 'template', label: 'Format & SCiPnet' },
              { id: 'writing', label: 'Writing 101' },
              { id: 'glossary', label: 'Glossary & Redaction' },
            ] as const
          ).map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(t.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-white text-[#08090c]'
                    : 'border border-white/15 bg-transparent text-white/70 hover:border-white/35 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {activeTab === 'rules' ? (
          <div className="space-y-12">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {SUBMISSION_RULES.map((item, idx) => (
                <div key={item.title} className="grid gap-3 py-6 md:grid-cols-12">
                  <div className="flex items-baseline gap-3 md:col-span-4">
                    <span
                      className="text-xs font-bold text-white/45 tabular-nums"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      0{idx + 1}
                    </span>
                    <h2 className="text-base font-semibold text-white">{item.title}</h2>
                  </div>
                  <p className="text-sm leading-relaxed text-white/78 md:col-span-8">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <h2 className="mb-4 text-lg font-semibold text-white">In-Game Roleplay Rules</h2>
              <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
                {RP_RULES.map(([title, note]) => (
                  <div key={title} className="border-l-2 border-white/25 pl-4">
                    <div className="text-sm font-semibold text-white">{title}</div>
                    <p className="mt-1 text-xs leading-relaxed text-white/70">{note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : activeTab === 'morphs' ? (
          <div className="divide-y divide-white/10 border-y border-white/10">
            {MORPH_AND_BALANCE_RULES.map((item) => (
              <div key={item.rule} className="grid gap-3 py-6 md:grid-cols-12">
                <h2 className="text-base font-semibold text-white md:col-span-4">{item.rule}</h2>
                <p className="text-sm leading-relaxed text-white/78 md:col-span-8">{item.note}</p>
              </div>
            ))}
          </div>
        ) : activeTab === 'template' ? (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">
                  Required #character-creation Submission Format
                </h2>
                <button
                  type="button"
                  onClick={() => void copyTemplate()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/10"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy Format
                    </>
                  )}
                </button>
              </div>
              <pre
                className="overflow-x-auto border border-white/12 bg-[#0d1016] p-5 text-xs leading-relaxed text-white/85"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {SUBMISSION_TEMPLATE}
              </pre>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="border-l-2 border-white/30 pl-5">
                <h3 className="text-base font-semibold text-white">SCiPnet Email Convention</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Approved OCs can register for SCiPnet email on the Site-416 Public Affairs
                  server. Foundation emails follow first-initial + surname + department + site:
                </p>
                <div
                  className="mt-3 border border-white/10 bg-[#0d1016] px-3.5 py-2 text-xs text-emerald-300"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  rsanchez@raisa.416.scp
                </div>
              </div>

              <div id="post-approval" className="border-l-2 border-white/30 pl-5">
                <h3 className="text-base font-semibold text-white">
                  Equipping Your Approved OC In-Game
                </h3>
                <ol className="mt-2 space-y-2 text-sm text-white/75">
                  <li>1. Join your character’s assigned faction or public team in-game.</li>
                  <li>2. Post your approved morph in the Discord #morph-request channel.</li>
                  <li>
                    3. Equip your radio and announce{' '}
                    <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-white">
                      !IGS
                    </code>{' '}
                    to request an In-Game Support member to apply your morph.
                  </li>
                </ol>
              </div>
            </div>
          </div>
        ) : activeTab === 'writing' ? (
          <div className="max-w-3xl space-y-6 text-[15px] leading-relaxed text-white/80">
            <p className="text-xs text-white/50">
              Written by MrGeneral42 (“Mateo”) · Edited by MichaelCool90s
            </p>
            <p>
              Every memorable character tells a clear narrative. Choose one strong central concept
              rather than stacking every trope at once, and write your Personnel Report in{' '}
              <strong className="text-white">clinical tone</strong>: clear, objective phrasing
              similar to a scientific paper or official dossier.
            </p>
            <p>
              Avoid overly derivative or overdone concepts such as energy-beam users, casual
              dimension-hoppers, instant-madness anomalies, or characters written solely to win
              fights against SCPs.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="https://scp-wiki.wikidot.com/secure-facilities-locations"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
              >
                <span>Canon SCP Facilities Map</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://scp-wiki.wikidot.com/updated-amnestics-guide"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
              >
                <span>SCP Wiki Amnestics Guide</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="relative max-w-md">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-white/45"
                aria-hidden="true"
              />
              <input
                type="search"
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                placeholder="Filter glossary terms..."
                className="w-full rounded-full border border-white/15 bg-[#101218] py-2 pr-4 pl-10 text-sm text-white placeholder:text-white/40 focus:border-white/40 focus:outline-none"
              />
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {filteredGlossary.map(([term, def]) => (
                <div key={term} className="grid gap-2 py-4 md:grid-cols-12">
                  <div className="text-sm font-semibold text-white md:col-span-4">{term}</div>
                  <p className="text-sm text-white/75 md:col-span-8">{def}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <footer className="border-t border-white/10 py-12">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-6 text-xs text-white/55 sm:flex-row sm:items-center sm:px-12">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-white/60" aria-hidden="true" />
            <span>
              Original Character Oversight Team · Author: MrGeneral42 (“Mateo”) · Editor:
              MichaelCool90s
            </span>
          </div>
          <button
            type="button"
            onClick={() => flipTo('/')}
            className="text-white/75 transition hover:text-white"
          >
            Back to Site-416 Hub
          </button>
        </div>
      </footer>
    </div>
  );
}
