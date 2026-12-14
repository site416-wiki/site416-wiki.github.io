export type FactionKind = 'department' | 'subfaction' | 'gang';

export interface FactionEntry {
  id: string;
  slug: string;
  name: string;
  leader: string;
  class: string;
  loyalty: string;
  status: string;
  discordLabel: string;
  discordUrl: string | null;
  strikes: string;
  notes: string;
  kind: FactionKind;
}

export interface DocumentIndexEntry {
  slug: string;
  file: string;
  title: string;
  code: string;
  clearance: string;
  category: string;
  summary: string;
  lineCount: number;
  wordCount: number;
  headingCount: number;
}

export interface DocumentHeading {
  level: number;
  title: string;
  id: string;
}

export interface DocumentPayload extends Omit<DocumentIndexEntry, 'headingCount'> {
  headingCount?: number;
  headings: DocumentHeading[];
  markdown: string;
}

export interface CdrpRecord {
  row: number;
  user: string;
  type: string;
  designation: string;
  date: string;
  changes: string;
  notes: string;
  ambrose?: string;
}

export interface CdrpRegistryPayload {
  designation: CdrpRecord[];
  factionDesignation: CdrpRecord[];
}

export type DepartmentLayoutStyle =
  | 'judicial'
  | 'forensic'
  | 'tactical'
  | 'industrial'
  | 'apex'
  | 'archive'
  | 'clinical'
  | 'research'
  | 'editorial'
  | 'syndicate'
  | 'hostile';

export interface DepartmentTheme {
  layout: DepartmentLayoutStyle;
  codeName: string;
  motto: string;
  clearance: string;
  accentHex: string;
  borderClass: string;
  badgeClass: string;
  headerBgClass: string;
  titleFontClass: string;
  description: string;
  relatedDocs: { slug: string; label: string }[];
  highlights?: { label: string; value: string }[];
}
