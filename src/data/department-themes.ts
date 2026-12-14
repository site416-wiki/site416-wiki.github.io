import type { DepartmentTheme, FactionEntry } from '../types';

const SPECIFIC_THEMES: Record<string, DepartmentTheme> = {
  'ethics-committee': {
    layout: 'judicial',
    codeName: 'EC // JUDICIAL TRIBUNAL',
    motto: 'Moral Oversight, Class-D Protection & Ethical Compliance',
    clearance: 'L3 — Oversight',
    accentHex: '#d4af37',
    borderClass: 'border-amber-500/40',
    badgeClass: 'bg-amber-500/15 text-amber-200 border-amber-400/40',
    headerBgClass:
      'bg-gradient-to-b from-amber-950/35 via-[#101218] to-[#0b0d12] border-amber-500/40',
    titleFontClass: 'font-serif tracking-tight text-amber-50',
    description:
      'Governs ethical standards across Site-416, oversees Class-D rights and escort ratios, audits scientific/medical testing, and adjudicates GoI and anomalous entity rights under Articles I–IX.',
    relatedDocs: [
      { slug: 'code-of-ethics', label: 'Code of Ethics (Articles I–IX)' },
      { slug: 'cdrp-handbook', label: 'CDRP Operating Manual' },
      { slug: 'code-of-law', label: 'Code of Law (CoTA)' },
    ],
    highlights: [
      { label: 'Governing Charter', value: 'Articles I–IX' },
      { label: 'Jurisdiction', value: 'Site-Wide Ethical Audit' },
      { label: 'Oversight Role', value: 'TSEM & Escort Audits' },
    ],
  },
  'internal-compliance-authority': {
    layout: 'forensic',
    codeName: 'ICA // INTERNAL COMPLIANCE',
    motto: 'Forensic Audit, Law Enforcement & Tribunal Prosecution',
    clearance: 'L3 — Internal Affairs',
    accentHex: '#ef4444',
    borderClass: 'border-red-500/40',
    badgeClass: 'bg-red-500/15 text-red-200 border-red-500/40',
    headerBgClass:
      'bg-gradient-to-r from-red-950/35 via-[#0f1117] to-[#0b0d12] border-l-4 border-l-red-500 border-red-500/30',
    titleFontClass: 'font-mono uppercase tracking-wider text-red-50',
    description:
      'Enforces the Code of Law (CoTA), conducts formal investigations, interrogations, and tribunal proceedings, and co-administers the ICA × CDRP Punishment Agreement.',
    relatedDocs: [
      { slug: 'code-of-law', label: 'Code of Law (13 Acts)' },
      { slug: 'cdrp-handbook', label: 'ICA × CDRP Punishment Agreement' },
      { slug: 'custom-team-regulations', label: 'Custom Team Regulations' },
    ],
    highlights: [
      { label: 'Primary Mandate', value: 'Code of Law Enforcement' },
      { label: 'Joint Accord', value: 'ICA × CDRP Agreement' },
      { label: 'Procedure', value: 'Tribunal & Interrogation' },
    ],
  },
  'site-security-force': {
    layout: 'tactical',
    codeName: 'SSF // SITE SECURITY FORCE',
    motto: 'Perimeter Defense, Tactical Escort & Precision Drill',
    clearance: 'L2 — Security',
    accentHex: '#3b82f6',
    borderClass: 'border-blue-500/40',
    badgeClass: 'bg-blue-500/15 text-blue-200 border-blue-500/40',
    headerBgClass:
      'bg-gradient-to-br from-blue-950/40 via-[#0d121c] to-[#090c12] border-blue-500/40',
    titleFontClass: 'font-sans font-bold uppercase tracking-tight text-blue-50',
    description:
      'Primary armed security branch of Site-416. Executes facility defense, VIP/Prisoner escorts, and standardized drill commands (Faces, Weapons, and 12 Tactical Formations).',
    relatedDocs: [
      { slug: 'ssf-commands-handbook', label: 'SSF Commands Handbook (17 Slides)' },
      { slug: 'custom-team-regulations', label: 'Custom Team Regulations' },
      { slug: 'code-of-ethics', label: 'Class-D Escort Ratios' },
    ],
    highlights: [
      { label: 'Drill Manual', value: '17-Slide L2 Handbook' },
      { label: 'Formations', value: '12 Standard Patterns' },
      { label: 'Commander', value: 'LaMamaDeNaza / MSG_Bubix' },
    ],
  },
  'lambda-88-the-bulwark': {
    layout: 'tactical',
    codeName: 'MTF Λ-88 // THE BULWARK',
    motto: 'Heavy Containment & Rapid Armed Response',
    clearance: 'L3 — MTF',
    accentHex: '#60a5fa',
    borderClass: 'border-sky-500/40',
    badgeClass: 'bg-sky-500/15 text-sky-200 border-sky-500/40',
    headerBgClass:
      'bg-gradient-to-br from-sky-950/40 via-[#0c121a] to-[#090c12] border-sky-500/40',
    titleFontClass: 'font-mono font-bold uppercase tracking-wide text-sky-50',
    description:
      'Mobile Task Force Lambda-88 "The Bulwark" operates alongside Site Security Force to reinforce high-risk containment sectors and defend critical infrastructure.',
    relatedDocs: [
      { slug: 'ssf-commands-handbook', label: 'SSF Commands Handbook' },
      { slug: 'custom-team-regulations', label: 'Specialized Units & Juggernauts' },
    ],
  },
  'task-force-416': {
    layout: 'apex',
    codeName: 'TF-416 // APEX COMMAND',
    motto: 'Classified Site-416 Executive & Strategic Command',
    clearance: 'L5 — Classified',
    accentHex: '#e2e8f0',
    borderClass: 'border-slate-400/40',
    badgeClass: 'bg-slate-400/15 text-slate-100 border-slate-400/40',
    headerBgClass:
      'bg-gradient-to-b from-slate-900/60 via-[#0d1016] to-[#090b0f] border-slate-400/40',
    titleFontClass: 'font-mono uppercase tracking-[0.14em] text-white',
    description:
      'Apex operational command unit for Site-416. Operates under strict L5 operational security with classified communications.',
    relatedDocs: [
      { slug: 'site-directorate-bylaws', label: 'Site Directorate Bylaws' },
      { slug: 'custom-team-regulations', label: 'Keycard Clearance L0–L5' },
    ],
  },
  'office-of-the-administrator': {
    layout: 'apex',
    codeName: 'OOTA // SITE DIRECTORATE',
    motto: 'Executive Governance, Succession & Site-Wide Authority',
    clearance: 'L5 — Directorate',
    accentHex: '#f8fafc',
    borderClass: 'border-zinc-300/35',
    badgeClass: 'bg-zinc-200/10 text-zinc-100 border-zinc-300/35',
    headerBgClass:
      'bg-gradient-to-b from-zinc-900/70 via-[#0c0e13] to-[#090b0f] border-zinc-300/35',
    titleFontClass: 'font-serif tracking-wide text-white',
    description:
      'Highest administrative authority of Site-416. Governs Cabinet jurisdictions, Directorate elections, Line of Succession, and Nuclear Launch Protocols.',
    relatedDocs: [
      { slug: 'site-directorate-bylaws', label: 'Site Directorate Bylaws Packet' },
      { slug: 'manual-of-operations', label: 'Manual of Operations' },
    ],
    highlights: [
      { label: 'Bylaws', value: 'Elections & Succession' },
      { label: 'Emergency', value: 'Article VI Nuclear Protocols' },
      { label: 'Lexicon', value: '21-Term Bylaws Glossary' },
    ],
  },
  'recordkeeping-and-information-security-administration': {
    layout: 'archive',
    codeName: 'RISA // INFOSEC ARCHIVE',
    motto: 'Classification Integrity, Keycard Registry & Archival Control',
    clearance: 'L4 — Infosec',
    accentHex: '#06b6d4',
    borderClass: 'border-cyan-500/40',
    badgeClass: 'bg-cyan-500/15 text-cyan-200 border-cyan-500/40',
    headerBgClass:
      'bg-gradient-to-r from-cyan-950/35 via-[#0b1318] to-[#090b0f] border-cyan-500/35',
    titleFontClass: 'font-mono tracking-tight text-cyan-50',
    description:
      'Maintains Site-416 documentation, security clearance levels (L0–L5), OPSEC compliance, and official records across all Foundation departments.',
    relatedDocs: [
      { slug: 'custom-team-regulations', label: 'Keycard System (L0–L5)' },
      { slug: 'manual-of-operations', label: 'Manual of Operations' },
    ],
  },
  'archangel-medical-institute': {
    layout: 'clinical',
    codeName: 'AMI // MEDICAL INSTITUTE',
    motto: 'Trauma Care, Bio-Containment & Psychological Evaluation',
    clearance: 'L2 — Medical',
    accentHex: '#14b8a6',
    borderClass: 'border-teal-500/40',
    badgeClass: 'bg-teal-500/15 text-teal-200 border-teal-500/40',
    headerBgClass:
      'bg-gradient-to-r from-teal-950/35 via-[#0b1414] to-[#090b0f] border-teal-500/35',
    titleFontClass: 'font-sans font-semibold tracking-tight text-teal-50',
    description:
      'Provides medical treatment, biosafety triage, memetic/amnestic care, and Type-IV Class-D medical sector protocols under the Medical Conduct Act.',
    relatedDocs: [
      { slug: 'code-of-law', label: 'Medical Conduct Act (Act 4)' },
      { slug: 'code-of-ethics', label: 'Scientific & Medical Ops' },
      { slug: 'custom-team-regulations', label: 'Memetic Agents' },
    ],
  },
  'develon-research-institute': {
    layout: 'research',
    codeName: 'DRI // ANOMALOUS RESEARCH',
    motto: 'Empirical Containment Study & Anomalous Engineering',
    clearance: 'L2 — Research',
    accentHex: '#a855f7',
    borderClass: 'border-purple-500/40',
    badgeClass: 'bg-purple-500/15 text-purple-200 border-purple-500/40',
    headerBgClass:
      'bg-gradient-to-br from-purple-950/35 via-[#110e18] to-[#090b0f] border-purple-500/35',
    titleFontClass: 'font-sans font-semibold tracking-tight text-purple-50',
    description:
      'Conducts anomalous research and Class-D testing within Ethics Committee escort limits and CDRP Type-set evaluation frameworks.',
    relatedDocs: [
      { slug: 'code-of-ethics', label: 'Article IV — Scientific Ops' },
      { slug: 'cdrp-handbook', label: 'CDRP Operating Manual' },
    ],
  },
  'emergent-threat-tactical-response-authority': {
    layout: 'industrial',
    codeName: 'ETTRA // THREAT RESPONSE',
    motto: 'Rapid Escalation, Breach Suppression & Crisis Containment',
    clearance: 'L3 — Tactical',
    accentHex: '#f97316',
    borderClass: 'border-orange-500/40',
    badgeClass: 'bg-orange-500/15 text-orange-200 border-orange-500/40',
    headerBgClass:
      'bg-gradient-to-r from-orange-950/40 via-[#15100c] to-[#090b0f] border-orange-500/40',
    titleFontClass: 'font-mono font-bold uppercase tracking-wide text-orange-50',
    description:
      'Specialized rapid-response authority addressing emergent anomalous breaches, hostile raids, and high-severity facility crises.',
    relatedDocs: [
      { slug: 'custom-team-regulations', label: 'Hostiles & Raids (Tab 4)' },
      { slug: 'code-of-law', label: 'Security Across the Site Act' },
    ],
  },
  'nordic-regional-command': {
    layout: 'archive',
    codeName: 'NRC // REGIONAL COMMAND',
    motto: 'Regional Coordination & Strategic Liaison',
    clearance: 'L3 — Command',
    accentHex: '#38bdf8',
    borderClass: 'border-sky-400/35',
    badgeClass: 'bg-sky-400/15 text-sky-200 border-sky-400/35',
    headerBgClass:
      'bg-gradient-to-b from-sky-950/30 via-[#0c1218] to-[#090b0f] border-sky-400/35',
    titleFontClass: 'font-sans font-semibold tracking-wide text-sky-50',
    description:
      'Regional command structure coordinating external Foundation liaison, administrative oversight, and cross-site directives.',
    relatedDocs: [
      { slug: 'site-directorate-bylaws', label: 'Site Directorate Bylaws' },
      { slug: 'manual-of-operations', label: 'Manual of Operations' },
    ],
  },
  'internal-press-bureau': {
    layout: 'editorial',
    codeName: 'IPB // INTERNAL PRESS',
    motto: 'Verified Site Journalism, Morale & Information Dispatch',
    clearance: 'L1 — Press',
    accentHex: '#eab308',
    borderClass: 'border-yellow-500/40',
    badgeClass: 'bg-yellow-500/15 text-yellow-200 border-yellow-500/40',
    headerBgClass:
      'bg-gradient-to-b from-yellow-950/30 via-[#13110c] to-[#090b0f] border-yellow-500/35',
    titleFontClass: 'font-serif italic tracking-tight text-yellow-50',
    description:
      'Publishes authorized internal dispatches and journalism across Site-416 while adhering to the Press Offences Act and OPSEC boundaries.',
    relatedDocs: [
      { slug: 'code-of-law', label: 'Press Offences Act (Act 6)' },
      { slug: 'manual-of-operations', label: 'Manual of Operations' },
    ],
  },
};

export function getDepartmentTheme(faction: FactionEntry): DepartmentTheme {
  const exact = SPECIFIC_THEMES[faction.slug];
  if (exact) return exact;

  if (faction.kind === 'gang') {
    return {
      layout: 'syndicate',
      codeName: 'CDC // CLASS-D SYNDICATE',
      motto: `Class-D Gang — ${faction.status}`,
      clearance: 'CDC — Restricted',
      accentHex: '#f59e0b',
      borderClass: 'border-amber-600/40',
      badgeClass: 'bg-amber-600/15 text-amber-200 border-amber-500/40',
      headerBgClass:
        'bg-gradient-to-r from-amber-950/40 via-[#14100b] to-[#090b0f] border-amber-600/40',
      titleFontClass: 'font-mono font-bold tracking-tight text-amber-100',
      description: `Registered Class-D Gang (${faction.status}) operating inside the Class-D Containment zone under Custom Team Regulations Tab 5 and CDRP oversight.`,
      relatedDocs: [
        { slug: 'custom-team-regulations', label: 'Class-D Gangs (Tab 5)' },
        { slug: 'cdrp-handbook', label: 'CDRP Operating Manual' },
        { slug: 'correctional-officer-handbook', label: 'Correctional Officer Handbook' },
      ],
    };
  }

  if (faction.loyalty.includes('Hostile')) {
    return {
      layout: 'hostile',
      codeName: `HGoI // ${faction.loyalty.toUpperCase()}`,
      motto: 'Designated Hostile Group of Interest',
      clearance: 'THREAT // MONITORED',
      accentHex: '#f43f5e',
      borderClass: 'border-rose-500/40',
      badgeClass: 'bg-rose-500/15 text-rose-200 border-rose-500/40',
      headerBgClass:
        'bg-gradient-to-r from-rose-950/40 via-[#150c10] to-[#090b0f] border-l-4 border-l-rose-500 border-rose-500/35',
      titleFontClass: 'font-mono font-bold uppercase tracking-wide text-rose-50',
      description:
        'Designated Hostile Group of Interest subject to CTR Tab 4 (Hostiles & Neutrals, Raids, Espionage) and Code of Law Group of Interest statutes.',
      relatedDocs: [
        { slug: 'custom-team-regulations', label: 'Hostiles & Neutrals (Tab 4)' },
        { slug: 'code-of-law', label: 'GoI Related Laws (Act 9)' },
      ],
    };
  }

  if (faction.loyalty.includes('Foundation')) {
    return {
      layout: 'tactical',
      codeName: `ALLY // ${faction.loyalty.toUpperCase()}`,
      motto: 'Foundation-Aligned / Integrated Force',
      clearance: 'L2 — Allied',
      accentHex: '#10b981',
      borderClass: 'border-emerald-500/40',
      badgeClass: 'bg-emerald-500/15 text-emerald-200 border-emerald-500/40',
      headerBgClass:
        'bg-gradient-to-r from-emerald-950/35 via-[#0b1411] to-[#090b0f] border-emerald-500/35',
      titleFontClass: 'font-sans font-bold tracking-tight text-emerald-50',
      description:
        'Foundation-aligned or integrated organization operating under Site-416 Custom Team Regulations and the Code of Ethics GoI framework.',
      relatedDocs: [
        { slug: 'custom-team-regulations', label: 'Custom Team Regulations' },
        { slug: 'code-of-ethics', label: 'Article VII — GoI Relations' },
      ],
    };
  }

  return {
    layout: 'archive',
    codeName: `GoI // ${faction.loyalty.toUpperCase()}`,
    motto: 'Neutral Group of Interest — Site-416',
    clearance: 'L1 — External',
    accentHex: '#94a3b8',
    borderClass: 'border-slate-500/40',
    badgeClass: 'bg-slate-500/15 text-slate-200 border-slate-500/40',
    headerBgClass:
      'bg-gradient-to-b from-slate-900/50 via-[#0e1117] to-[#090b0f] border-slate-500/35',
    titleFontClass: 'font-sans font-semibold tracking-tight text-slate-100',
    description:
      'External Group of Interest operating under Neutral status in Site-416, governed by CTR Tab 4 and Code of Ethics Article VII.',
    relatedDocs: [
      { slug: 'custom-team-regulations', label: 'Custom Team Regulations' },
      { slug: 'code-of-ethics', label: 'Article VII — GoI Relations' },
    ],
  };
}
