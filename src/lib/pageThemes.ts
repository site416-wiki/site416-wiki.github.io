export interface PageThemeProfile {
  id: string;
  label: string;
  isLight: boolean;
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  accentSoft: string;
  border: string;
  displayFont: string;
  bodyFont: string;
  monoFont: string;
  defaultTextboxPreset:
    | 'vertical-bar'
    | 'divider-ledger'
    | 'editorial-quote'
    | 'nordic-stone'
    | 'classified'
    | 'tactical'
    | 'borderless'
    | 'glass-panel';
  notchClip?: string;
}

const NOTCH =
  'polygon(10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px), 0 10px)';

export const THEME_PRESETS: Record<string, PageThemeProfile> = {
  obsidian: {
    id: 'obsidian',
    label: 'Site-416 Obsidian',
    isLight: false,
    bg: '#0a0b0e',
    surface: '#121318',
    text: '#ffffff',
    muted: 'rgba(255,255,255,0.68)',
    accent: '#ffffff',
    accentSoft: 'rgba(255,255,255,0.08)',
    border: 'rgba(255,255,255,0.14)',
    displayFont: "'Plus Jakarta Sans', sans-serif",
    bodyFont: "'Plus Jakarta Sans', sans-serif",
    monoFont: "'JetBrains Mono', monospace",
    defaultTextboxPreset: 'vertical-bar',
  },
  teal: {
    id: 'teal',
    label: 'FAD Deep Teal',
    isLight: false,
    bg: '#071115',
    surface: '#0d1c22',
    text: '#ecf8f8',
    muted: 'rgba(204,251,241,0.72)',
    accent: '#5eead4',
    accentSoft: 'rgba(94,234,212,0.10)',
    border: 'rgba(94,234,212,0.22)',
    displayFont: "'Plus Jakarta Sans', sans-serif",
    bodyFont: "'Plus Jakarta Sans', sans-serif",
    monoFont: "'JetBrains Mono', monospace",
    defaultTextboxPreset: 'vertical-bar',
  },
  crimson: {
    id: 'crimson',
    label: 'Forensic Crimson',
    isLight: false,
    bg: '#0d0607',
    surface: '#170b0d',
    text: '#f8efef',
    muted: 'rgba(254,202,202,0.72)',
    accent: '#f87171',
    accentSoft: 'rgba(248,113,113,0.10)',
    border: 'rgba(248,113,113,0.25)',
    displayFont: "'Plus Jakarta Sans', sans-serif",
    bodyFont: "'Plus Jakarta Sans', sans-serif",
    monoFont: "'JetBrains Mono', monospace",
    defaultTextboxPreset: 'vertical-bar',
  },
  amber: {
    id: 'amber',
    label: 'Industrial Amber',
    isLight: false,
    bg: '#0c0a06',
    surface: '#17130b',
    text: '#faf5ea',
    muted: 'rgba(253,230,138,0.72)',
    accent: '#fbbf24',
    accentSoft: 'rgba(251,191,36,0.10)',
    border: 'rgba(251,191,36,0.25)',
    displayFont: "'Plus Jakarta Sans', sans-serif",
    bodyFont: "'Plus Jakarta Sans', sans-serif",
    monoFont: "'JetBrains Mono', monospace",
    defaultTextboxPreset: 'vertical-bar',
  },
  emerald: {
    id: 'emerald',
    label: 'DRI / GCF Emerald',
    isLight: false,
    bg: '#060d09',
    surface: '#0c1811',
    text: '#ecfdf5',
    muted: 'rgba(167,243,208,0.72)',
    accent: '#34d399',
    accentSoft: 'rgba(52,211,153,0.10)',
    border: 'rgba(52,211,153,0.25)',
    displayFont: "'Plus Jakarta Sans', sans-serif",
    bodyFont: "'Plus Jakarta Sans', sans-serif",
    monoFont: "'JetBrains Mono', monospace",
    defaultTextboxPreset: 'vertical-bar',
  },
  violet: {
    id: 'violet',
    label: 'AMI / Veilrunner Violet',
    isLight: false,
    bg: '#090710',
    surface: '#120e1e',
    text: '#f5f3ff',
    muted: 'rgba(221,214,254,0.72)',
    accent: '#c4b5fd',
    accentSoft: 'rgba(196,181,253,0.10)',
    border: 'rgba(196,181,253,0.24)',
    displayFont: "'Plus Jakarta Sans', sans-serif",
    bodyFont: "'Plus Jakarta Sans', sans-serif",
    monoFont: "'JetBrains Mono', monospace",
    defaultTextboxPreset: 'vertical-bar',
  },
  blue: {
    id: 'blue',
    label: 'SSF / CONAS Steel Blue',
    isLight: false,
    bg: '#060a12',
    surface: '#0d1524',
    text: '#eff6ff',
    muted: 'rgba(191,219,254,0.72)',
    accent: '#60a5fa',
    accentSoft: 'rgba(96,165,250,0.10)',
    border: 'rgba(96,165,250,0.24)',
    displayFont: "'Plus Jakarta Sans', sans-serif",
    bodyFont: "'Plus Jakarta Sans', sans-serif",
    monoFont: "'JetBrains Mono', monospace",
    defaultTextboxPreset: 'vertical-bar',
  },
  ungoc: {
    id: 'ungoc',
    label: 'GOC Military Briefing',
    isLight: false,
    bg: '#060a12',
    surface: '#0c1322',
    text: '#e8f1ff',
    muted: 'rgba(186,214,255,0.72)',
    accent: '#38bdf8',
    accentSoft: 'rgba(56,189,248,0.10)',
    border: 'rgba(56,189,248,0.28)',
    displayFont: "'Chakra Petch', sans-serif",
    bodyFont: "'Plus Jakarta Sans', sans-serif",
    monoFont: "'JetBrains Mono', monospace",
    defaultTextboxPreset: 'tactical',
  },
  ipb: {
    id: 'ipb',
    label: 'IPB Broadsheet Newsprint',
    isLight: true,
    bg: '#f3ece1',
    surface: '#ebe2d3',
    text: '#171614',
    muted: 'rgba(23,22,20,0.70)',
    accent: '#d9482e',
    accentSoft: 'rgba(217,72,46,0.10)',
    border: 'rgba(23,22,20,0.18)',
    displayFont: "'Cormorant Garamond', serif",
    bodyFont: "'Plus Jakarta Sans', sans-serif",
    monoFont: "'JetBrains Mono', monospace",
    defaultTextboxPreset: 'divider-ledger',
  },
  ross: {
    id: 'ross',
    label: 'Ross & Co. Legal Parchment',
    isLight: true,
    bg: '#f7f4ee',
    surface: '#eee9df',
    text: '#121620',
    muted: 'rgba(18,22,32,0.72)',
    accent: '#9c7834',
    accentSoft: 'rgba(200,164,93,0.14)',
    border: 'rgba(18,22,32,0.18)',
    displayFont: "'Cormorant Garamond', Georgia, serif",
    bodyFont: "Georgia, 'Times New Roman', serif",
    monoFont: "'JetBrains Mono', monospace",
    defaultTextboxPreset: 'divider-ledger',
  },
  awcy: {
    id: 'awcy',
    label: 'AWCY? Gallery Zine',
    isLight: false,
    bg: '#090507',
    surface: '#140a0e',
    text: '#f5f0f2',
    muted: 'rgba(245,240,242,0.70)',
    accent: '#e11d48',
    accentSoft: 'rgba(225,29,72,0.12)',
    border: 'rgba(225,29,72,0.32)',
    displayFont: "'Cormorant Garamond', serif",
    bodyFont: "'Plus Jakarta Sans', sans-serif",
    monoFont: "'JetBrains Mono', monospace",
    defaultTextboxPreset: 'editorial-quote',
  },
  nordic: {
    id: 'nordic',
    label: 'SoTA Nordic Runestone',
    isLight: false,
    bg: '#080706',
    surface: '#120f0c',
    text: '#ebe4d6',
    muted: 'rgba(207,196,178,0.78)',
    accent: '#d97c2b',
    accentSoft: 'rgba(217,124,43,0.12)',
    border: 'rgba(217,124,43,0.28)',
    displayFont: "'Cinzel', serif",
    bodyFont: "'Plus Jakarta Sans', sans-serif",
    monoFont: "'JetBrains Mono', monospace",
    defaultTextboxPreset: 'nordic-stone',
    notchClip: NOTCH,
  },
  classified: {
    id: 'classified',
    label: 'OoTA / RAISA Classified',
    isLight: false,
    bg: '#070708',
    surface: '#101012',
    text: '#e8e4d5',
    muted: 'rgba(232,228,213,0.68)',
    accent: '#dc2626',
    accentSoft: 'rgba(220,38,38,0.12)',
    border: 'rgba(232,228,213,0.18)',
    displayFont: "'JetBrains Mono', monospace",
    bodyFont: "'Plus Jakarta Sans', sans-serif",
    monoFont: "'JetBrains Mono', monospace",
    defaultTextboxPreset: 'classified',
  },
  fjord: {
    id: 'fjord',
    label: 'NRC Fjord Pine',
    isLight: false,
    bg: '#081211',
    surface: '#0f1f1d',
    text: '#edf7f4',
    muted: 'rgba(182,227,216,0.74)',
    accent: '#58b8a4',
    accentSoft: 'rgba(88,184,164,0.12)',
    border: 'rgba(88,184,164,0.25)',
    displayFont: "'Plus Jakarta Sans', sans-serif",
    bodyFont: "'Plus Jakarta Sans', sans-serif",
    monoFont: "'JetBrains Mono', monospace",
    defaultTextboxPreset: 'vertical-bar',
  },
  ambrose: {
    id: 'ambrose',
    label: 'Ambrose Aubergine & Gold',
    isLight: false,
    bg: '#0d0812',
    surface: '#171020',
    text: '#f5eef8',
    muted: 'rgba(233,213,255,0.72)',
    accent: '#d4af37',
    accentSoft: 'rgba(212,175,55,0.12)',
    border: 'rgba(212,175,55,0.26)',
    displayFont: "'Cormorant Garamond', serif",
    bodyFont: "'Plus Jakarta Sans', sans-serif",
    monoFont: "'JetBrains Mono', monospace",
    defaultTextboxPreset: 'editorial-quote',
  },
  cyan: {
    id: 'cyan',
    label: 'Virux / Furoshiwa Frost Cyan',
    isLight: false,
    bg: '#050a0d',
    surface: '#0c161c',
    text: '#ecfeff',
    muted: 'rgba(165,243,252,0.72)',
    accent: '#22d3ee',
    accentSoft: 'rgba(34,211,238,0.10)',
    border: 'rgba(34,211,238,0.25)',
    displayFont: "'Plus Jakarta Sans', sans-serif",
    bodyFont: "'Plus Jakarta Sans', sans-serif",
    monoFont: "'JetBrains Mono', monospace",
    defaultTextboxPreset: 'vertical-bar',
  },
};

const ROUTE_THEME_MAP: Record<string, string> = {
  '/': 'obsidian',
  '/ec': 'obsidian',
  '/ec/fad': 'teal',
  '/ica': 'crimson',
  '/cdrp': 'amber',
  '/cdrp/tsb': 'blue',
  '/cdrp/tbb': 'amber',
  '/cdrp/tpr': 'obsidian',
  '/dri': 'emerald',
  '/ami': 'violet',
  '/raisa': 'classified',
  '/ipb': 'ipb',
  '/ettra': 'amber',
  '/nrc': 'fjord',
  '/oota': 'classified',
  '/ssf': 'blue',
  '/ssf/mp': 'amber',
  '/mtf/lambda-88': 'amber',
  '/mtf/zulu-9': 'amber',
  '/et': 'amber',
  '/subfactions/iota-4': 'violet',
  '/subfactions/ungoc': 'ungoc',
  '/subfactions/ungoc/psyche': 'ungoc',
  '/subfactions/angus': 'crimson',
  '/subfactions/asc': 'violet',
  '/subfactions/conas': 'blue',
  '/subfactions/virux': 'cyan',
  '/subfactions/furoshiwa': 'cyan',
  '/subfactions/ambrose': 'ambrose',
  '/subfactions/awcy': 'awcy',
  '/subfactions/ross': 'ross',
  '/subfactions/gcf': 'emerald',
  '/subfactions/owl': 'obsidian',
  '/subfactions/sota': 'nordic',
};

export function getPageTheme(route: string, overridePreset?: string | null): PageThemeProfile {
  if (overridePreset && overridePreset !== 'auto' && THEME_PRESETS[overridePreset]) {
    return THEME_PRESETS[overridePreset];
  }
  // Exact route match
  if (ROUTE_THEME_MAP[route]) {
    return THEME_PRESETS[ROUTE_THEME_MAP[route]];
  }
  // Inherit parent route theme for subpages (e.g. /subfactions/sota/rituals -> nordic)
  const matchingPrefix = Object.keys(ROUTE_THEME_MAP)
    .filter((k) => k !== '/' && route.startsWith(k + '/'))
    .sort((a, b) => b.length - a.length)[0];
  if (matchingPrefix) {
    return THEME_PRESETS[ROUTE_THEME_MAP[matchingPrefix]];
  }
  return THEME_PRESETS.obsidian;
}
