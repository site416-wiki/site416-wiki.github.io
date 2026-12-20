export const OWNER_DISCORD_ID = '822804221425614903';

export type CmsRole = 'owner' | 'fm' | 'editor';

export interface CmsPermission {
  discord_id: string;
  role: CmsRole;
  allowed_routes: string[];
  display_label: string;
  updated_by?: string | null;
  updated_at?: string;
}

export interface CmsUser {
  discordId: string;
  username: string;
  avatarUrl: string;
  isLocalPreview: boolean;
}

export type CmsTextboxStylePreset =
  | 'vertical-bar'
  | 'divider-ledger'
  | 'editorial-quote'
  | 'nordic-stone'
  | 'classified'
  | 'tactical'
  | 'borderless'
  | 'glass-panel';

export interface CmsCanvasElement {
  id: string;
  kind: 'textbox' | 'image' | 'divider';
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  rotation: number;
  opacity: number;
  preset: CmsTextboxStylePreset;
  themeOverride: string; // 'auto' | theme preset id
  // Textbox fields
  heading?: string;
  html?: string;
  // Image fields
  imageUrl?: string;
  imageAlt?: string;
  objectFit?: 'cover' | 'contain';
  // Divider fields
  dividerOrientation?: 'horizontal' | 'vertical';
  dividerThickness?: number;
  // Full visual styling overrides
  bgColor?: string;
  textColor?: string;
  accentColor?: string;
  borderColor?: string;
  borderWidth?: number;
  borderStyle?: 'solid' | 'dashed' | 'dotted' | 'none';
  borderRadius?: number;
  leftBarWidth?: number;
  leftBarColor?: string;
  padding?: number;
  fontFamily?: string;
  fontSize?: number;
  textAlign?: 'left' | 'center' | 'right';
  shadow?: 'none' | 'subtle' | 'deep';
  backdropBlur?: number;
}

export type CmsSectionType =
  | 'rich-text'
  | 'split-media'
  | 'gallery'
  | 'divisions'
  | 'ledger'
  | 'table'
  | 'cta-links'
  | 'callout';

export interface CmsCustomSection {
  id: string;
  type: CmsSectionType;
  placement: string;
  themeOverride?: string; // 'auto' | theme preset id
  textboxPreset?: CmsTextboxStylePreset;
  heading: string;
  body?: string;
  quote?: string;
  imageUrl?: string;
  imageAlt?: string;
  imageSide?: 'left' | 'right';
  items?: Array<{
    title: string;
    subtitle?: string;
    description: string;
    imageUrl?: string;
    href?: string;
  }>;
  columns?: string[];
  rows?: string[][];
}

export interface CmsImageOverride {
  src: string;
  alt?: string;
  hidden?: boolean;
}

export interface CmsTextOverride {
  text: string;
  html?: string;
  href?: string;
  fontFamily?: string;
  /** Plain text of the ORIGINAL element this edit replaced. Used to skip the edit if the page layout changed. */
  orig?: string;
}

export interface CmsSectionStyle {
  bgColor?: string;
  borderColor?: string;
  borderWidth?: number;
  paddingY?: number;
}

export interface CmsClonedItem {
  id: string;
  sourceItemKey: string;
  html: string;
}

export interface CmsPageRecord {
  route: string;
  parent_route?: string | null;
  title: string;
  category: 'department' | 'subfaction' | 'gang' | 'custom';
  is_custom_page: boolean;
  logo_url: string;
  hero_image_url: string;
  og_image_url?: string;
  hero_subtitle: string;
  theme_preset: string;
  text_overrides: Record<string, CmsTextOverride>;
  image_overrides: Record<string, CmsImageOverride>;
  hidden_sections: string[];
  section_order: string[];
  section_styles: Record<string, CmsSectionStyle>;
  hidden_items: string[];
  cloned_items: CmsClonedItem[];
  custom_sections: CmsCustomSection[];
  canvas_elements: CmsCanvasElement[];
  updated_by_discord_id?: string | null;
  updated_by_name?: string | null;
  updated_at?: string;
}

export interface CmsRevision {
  id: string;
  route: string;
  version_num: number;
  snapshot: CmsPageRecord;
  change_summary: string;
  editor_discord_id: string;
  editor_name: string;
  editor_avatar: string;
  created_at: string;
}

export interface CmsUniversalBackup {
  id: string;
  label: string;
  pages: CmsPageRecord[];
  permissions: CmsPermission[];
  created_by_discord_id: string;
  created_by_name: string;
  created_at: string;
}

export const ALL_WIKI_ROUTES: Array<{ route: string; label: string; group: string }> = [
  { route: '/', label: 'Site-416 Home Hub', group: 'Core' },
  { route: '/sid', label: 'Site Directorate (SiD)', group: 'Core' },
  { route: '/pa', label: 'Public Teams & Roleplay Credits', group: 'Core' },
  { route: '/oc-guide', label: 'Hitchhiker’s Guide to OCs', group: 'Core' },
  { route: '/ami', label: 'Archangel Medical Institute', group: 'Departments' },
  { route: '/cdrp', label: 'Class-D Reform Programme', group: 'Departments' },
  { route: '/cdrp/tsb', label: 'The Shark Biters', group: 'Gangs' },
  { route: '/cdrp/tbb', label: 'The Black Bargain', group: 'Gangs' },
  { route: '/cdrp/tpr', label: 'The Pale Rose', group: 'Gangs' },
  { route: '/dri', label: 'Develon Research Institute', group: 'Departments' },
  { route: '/et', label: 'Engineering & Technical', group: 'Departments' },
  { route: '/ec', label: 'Ethics Committee', group: 'Departments' },
  { route: '/ec/fad', label: 'Foreign Affairs Division', group: 'Departments' },
  { route: '/ettra', label: 'ETTRA', group: 'Departments' },
  { route: '/ica', label: 'Internal Compliance Authority', group: 'Departments' },
  { route: '/ipb', label: 'Internal Press Bureau', group: 'Departments' },
  { route: '/mtf/lambda-88', label: 'λ-88 “The Bulwark”', group: 'Departments' },
  { route: '/nrc', label: 'Nordic Regional Command', group: 'Departments' },
  { route: '/oota', label: 'Office of The Administrator', group: 'Departments' },
  { route: '/raisa', label: 'RAISA', group: 'Departments' },
  { route: '/ssf', label: 'Site Security Force', group: 'Departments' },
  { route: '/ssf/mp', label: 'Military Police (MP)', group: 'Departments' },
  { route: '/mtf/zulu-9', label: 'Zulu-9 “Pax Praetoriana”', group: 'Departments' },
  { route: '/subfactions/ambrose', label: 'Ambrose Restaurants', group: 'Subfactions' },
  { route: '/subfactions/angus', label: 'ANGUS Corporation', group: 'Subfactions' },
  { route: '/subfactions/asc', label: 'Apex Stellar Control', group: 'Subfactions' },
  { route: '/subfactions/awcy', label: 'Are We Cool Yet?', group: 'Subfactions' },
  { route: '/subfactions/cotsk', label: 'Children of the Scarlet King', group: 'Subfactions' },
  { route: '/subfactions/conas', label: 'CONAS', group: 'Subfactions' },
  { route: '/subfactions/furoshiwa', label: 'Furoshiwa Inc.', group: 'Subfactions' },
  { route: '/subfactions/ungoc', label: 'Global Occult Coalition', group: 'Subfactions' },
  { route: '/subfactions/ungoc/psyche', label: 'GOC PSYCHE Embassy', group: 'Subfactions' },
  { route: '/subfactions/gcf', label: 'Grand Cicada Front', group: 'Subfactions' },
  { route: '/subfactions/gru-p', label: 'GRU Division “P”', group: 'Subfactions' },
  { route: '/subfactions/iota-4', label: 'Iota-4 “Veilrunners”', group: 'Subfactions' },
  { route: '/subfactions/owl', label: 'Order of the White Lotus', group: 'Subfactions' },
  { route: '/subfactions/ordo-divinus', label: 'Ordo Divinus', group: 'Subfactions' },
  { route: '/subfactions/rho-12', label: 'Rho-12 “The Grace”', group: 'Subfactions' },
  { route: '/subfactions/ross', label: 'Ross & Co.', group: 'Subfactions' },
  { route: '/subfactions/serpents-hand', label: 'The Serpent’s Hand', group: 'Subfactions' },
  { route: '/subfactions/sota', label: 'The Sons of The Allfather', group: 'Subfactions' },
  { route: '/subfactions/virux', label: 'Virux Corporation & Associates', group: 'Subfactions' },
];

export const ASSIGNABLE_PARENT_ROUTES: Array<{
  route: string;
  label: string;
  subpagesNote?: string;
}> = [
  { route: '/', label: 'Site-416 Home Hub' },
  { route: '/sid', label: 'Site Directorate (SiD)' },
  { route: '/pa', label: 'Public Teams & Roleplay Credits' },
  { route: '/oc-guide', label: 'Hitchhiker’s Guide to OCs' },
  { route: '/ami', label: 'Archangel Medical Institute' },
  { route: '/cdrp', label: 'Class-D Reform Programme', subpagesNote: 'Includes TSB, TBB, TPR & subpages' },
  { route: '/dri', label: 'Develon Research Institute' },
  { route: '/et', label: 'Engineering & Technical' },
  { route: '/ec', label: 'Ethics Committee', subpagesNote: 'Includes FAD & subpages' },
  { route: '/ettra', label: 'ETTRA' },
  { route: '/ica', label: 'Internal Compliance Authority' },
  { route: '/ipb', label: 'Internal Press Bureau' },
  { route: '/mtf/lambda-88', label: 'λ-88 “The Bulwark”' },
  { route: '/nrc', label: 'Nordic Regional Command' },
  { route: '/oota', label: 'Office of The Administrator' },
  { route: '/raisa', label: 'RAISA' },
  { route: '/ssf', label: 'Site Security Force', subpagesNote: 'Includes MP & subpages' },
  { route: '/mtf/zulu-9', label: 'Zulu-9 “Pax Praetoriana”' },
  { route: '/subfactions/ambrose', label: 'Ambrose Restaurants' },
  { route: '/subfactions/angus', label: 'ANGUS Corporation' },
  { route: '/subfactions/asc', label: 'Apex Stellar Control' },
  { route: '/subfactions/awcy', label: 'Are We Cool Yet?' },
  { route: '/subfactions/cotsk', label: 'Children of the Scarlet King' },
  { route: '/subfactions/conas', label: 'CONAS' },
  { route: '/subfactions/furoshiwa', label: 'Furoshiwa Inc.' },
  { route: '/subfactions/ungoc', label: 'Global Occult Coalition', subpagesNote: 'Includes PSYCHE & subpages' },
  { route: '/subfactions/gcf', label: 'Grand Cicada Front' },
  { route: '/subfactions/gru-p', label: 'GRU Division “P”' },
  { route: '/subfactions/iota-4', label: 'Iota-4 “Veilrunners”' },
  { route: '/subfactions/owl', label: 'Order of the White Lotus' },
  { route: '/subfactions/ordo-divinus', label: 'Ordo Divinus' },
  { route: '/subfactions/rho-12', label: 'Rho-12 “The Grace”' },
  { route: '/subfactions/ross', label: 'Ross & Co.' },
  { route: '/subfactions/serpents-hand', label: 'The Serpent’s Hand' },
  { route: '/subfactions/sota', label: 'The Sons of The Allfather' },
  { route: '/subfactions/virux', label: 'Virux Corporation & Associates' },
];

export function routeMatchesScope(route: string, allowedRoutes: string[]): boolean {
  if (allowedRoutes.includes('*')) return true;
  return allowedRoutes.some(
    (allowed) => route === allowed || (allowed !== '/' && route.startsWith(`${allowed}/`))
  );
}

export function createEmptyPageRecord(route: string): CmsPageRecord {
  return {
    route,
    parent_route: null,
    title: '',
    category: 'custom',
    is_custom_page: false,
    logo_url: '',
    hero_image_url: '',
    og_image_url: '',
    hero_subtitle: '',
    theme_preset: 'auto',
    text_overrides: {},
    image_overrides: {},
    hidden_sections: [],
    section_order: [],
    section_styles: {},
    hidden_items: [],
    cloned_items: [],
    custom_sections: [],
    canvas_elements: [],
  };
}
