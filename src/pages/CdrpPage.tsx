import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ImagePlus,
  Link2,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { usePageFlip } from '../components/DiagonalTransition';
import { CORE_DEPARTMENTS } from '../components/DepartmentsDropdown';
import { useCms } from '../components/CmsProvider';
import { mirrorExternalImageUrl, uploadCmsImage } from '../lib/cmsStore';
import type { CdrpRecord, CdrpRegistryPayload } from '../types';

const PAGE_SIZE = 20;
const CDRP_REGISTRY_OPS_KEY = '__cdrp_registry_ops__';

const TYPE_OPTIONS = ['ALL', 'TYPE I', 'TYPE II', 'TYPE III', 'TYPE IV', 'TYPE X', 'DECEASED'] as const;
const RECORD_TYPES = ['TYPE III', 'TYPE II', 'TYPE I', 'TYPE IV', 'TYPE X', 'DECEASED'] as const;

interface CdrpAddedRecord extends CdrpRecord {
  id: string;
  tab: 'designation' | 'faction';
}

interface CdrpRegistryDelta {
  added: CdrpAddedRecord[];
  deletedKeys: string[];
  editedByKey: Record<string, Partial<CdrpRecord>>;
}

interface DisplayCdrpRecord extends CdrpRecord {
  _key: string;
  _tab: 'designation' | 'faction';
  _addedId?: string;
}

function normalizeDesignation(raw: string): string {
  const trimmed = raw.trim().toUpperCase().replace(/\s+/g, '');
  if (!trimmed) return '';
  if (/^D-/.test(trimmed)) return trimmed;
  if (/^\d+$/.test(trimmed)) return `D-${trimmed}`;
  if (/^D\d+$/.test(trimmed)) return `D-${trimmed.slice(1)}`;
  return trimmed;
}

const KNOWN_FACTIONS: Array<{ canonical: string; abbr: string; aliases: string[] }> = [
  {
    canonical: 'The Shark Biters',
    abbr: 'TSB',
    aliases: ['tsb', 'shark biters', 'the shark biters', 'sharkbiters', 'shark biter', 'sharks'],
  },
  {
    canonical: 'The Black Bargain',
    abbr: 'TBB',
    aliases: ['tbb', 'black bargain', 'the black bargain', 'blackbargain', 'bargain'],
  },
  {
    canonical: 'The Pale Rose',
    abbr: 'TPR',
    aliases: ['tpr', 'pale rose', 'the pale rose', 'palerose', 'rose'],
  },
];

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] =
        a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}

function matchSingleFaction(token: string): string {
  const clean = token.trim();
  if (!clean) return '';
  const low = clean.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
  if (!low) return clean;

  // Exact alias match first
  for (const f of KNOWN_FACTIONS) {
    if (f.aliases.includes(low)) return f.canonical;
  }

  // Fuzzy match (handles minor spelling errors like "the shrak biters", "black bargin", "pale ros")
  let bestCanonical: string | null = null;
  let bestDist = Infinity;
  for (const f of KNOWN_FACTIONS) {
    for (const alias of f.aliases) {
      if (alias.length <= 3) continue;
      const dist = levenshtein(low, alias);
      const maxAllowed = alias.length >= 10 ? 3 : 2;
      if (dist <= maxAllowed && dist < bestDist) {
        bestDist = dist;
        bestCanonical = f.canonical;
      }
    }
  }
  return bestCanonical ?? clean;
}

function normalizeFactionInput(raw: string): string {
  const parts = raw
    .split(/[,/&+]+/)
    .map((p) => matchSingleFaction(p))
    .filter(Boolean);
  return Array.from(new Set(parts)).join(', ');
}

function parseRegistryDelta(raw: string | undefined): CdrpRegistryDelta {
  if (!raw) return { added: [], deletedKeys: [], editedByKey: {} };
  try {
    const parsed = JSON.parse(raw);
    return {
      added: Array.isArray(parsed?.added) ? parsed.added : [],
      deletedKeys: Array.isArray(parsed?.deletedKeys) ? parsed.deletedKeys : [],
      editedByKey:
        parsed?.editedByKey && typeof parsed.editedByKey === 'object' ? parsed.editedByKey : {},
    };
  } catch {
    return { added: [], deletedKeys: [], editedByKey: {} };
  }
}

const TYPE_TIERS = [
  {
    tier: 'TYPE-I',
    risk: 'Low Risk',
    accent: 'border-emerald-400/60 text-emerald-300',
    escort: '1 Civil or 1 Armed Personnel',
    summary:
      'Allowed to free-roam with a minimum of one civil or armed Foundation escort. Eligible for on-site jobs requiring Level-2 clearances.',
  },
  {
    tier: 'TYPE-II',
    risk: 'Low-Moderate Risk',
    accent: 'border-sky-400/60 text-sky-300',
    escort: 'Minimum 1 Armed Personnel',
    summary:
      'May not free-roam, but permitted escorted on-site movement for Level-1 clearance jobs. Eligible for TYPE-I vetting via TSEM.',
  },
  {
    tier: 'TYPE-III',
    risk: 'Moderate-High Risk (Default)',
    accent: 'border-amber-400/60 text-amber-300',
    escort: 'Minimum 2 Armed Personnel',
    summary:
      'Default designation for all Class-D personnel. Requires constant monitoring and may only leave the CDC for testing or janitorial work while undergoing observation for TSEM evaluation.',
    image: '/images/cdrp-type3.jpg',
    imageWidth: 512,
    imageHeight: 376,
    imageAlt: 'CDRP Type-III Personnel Standard Uniform',
  },
  {
    tier: 'TYPE-IV',
    risk: 'High-Extreme Risk',
    accent: 'border-red-500/60 text-red-400',
    escort: 'Minimum 3 Armed Security',
    summary:
      'Restricted to CDC except testing and Medical Sector treatment (handcuffed to bed with armed guard inside). Unescorted sightings face punitive action.',
  },
];

const HIERARCHY: Array<{
  tier: string;
  role: string;
  scope: string;
  description: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  slotKey?: string;
}> = [
  {
    tier: '01',
    role: 'Project Lead & Co-Lead',
    scope: 'Executive Command',
    description:
      'Highest executive leadership of the Class-D Reform Programme, overseeing programme direction, departmental treaties, and the ICA × CDRP Punishment Agreement.',
    slotKey: 'slot::cdrp-lead',
  },
  {
    tier: '02',
    role: 'Project Manager',
    scope: 'Programme Administration',
    description:
      'Directs departmental coordination, handbook maintenance, and Correctional Office (CO) oversight across the programme.',
    slotKey: 'slot::cdrp-pm',
  },
  {
    tier: '03',
    role: 'Executive Managers',
    scope: 'Operations Oversight & Approvals',
    description:
      'Oversees all operations of the Class-D Reform Programme. Promoted through sustained dedication and contribution, holding authority to approve or deny morphs and D-number registration requests.',
    slotKey: 'slot::cdrp-em',
  },
  {
    tier: '04',
    role: 'Executive Board',
    scope: 'TSEM Vetting & Case Review',
    description:
      'Conducts Type-Set Evaluation Meetings (TSEMs) for registered Class-D personnel, reviews Advisory Board notes, and files independent evaluations. Cannot approve morphs, D-number registrations, or change classifications outside a TSEM with Executive Manager+ approval.',
    slotKey: 'slot::cdrp-ebm',
  },
  {
    tier: '05',
    role: 'Advisory Board',
    scope: 'Field Observation & Behavioural Notes',
    description:
      'Observes Class-D conduct on shift and writes notes for the Executive Board to use in evaluating classifications. Members of the Advisory Board do not hold authorization to change Class-D classifications.',
    image: '/images/cdrp-advisory.jpg',
    imageWidth: 476,
    imageHeight: 461,
    imageAlt: 'CDRP Advisory Board Member Uniform',
  },
];

const CO_SUBUNITS: Array<{
  code: string;
  hp: string;
  name: string;
  description: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  slotKey?: string;
}> = [
  {
    code: 'SET',
    hp: '115 HP',
    name: 'Stationary Enforcement Team',
    description:
      'Round-the-clock enforcement presence inside the CDC. Guards containment blocks, files deployment reports to the Advisory Board, and conducts the bulk of TYPE-III and TYPE-IV test escorts.',
    image: '/images/cdrp-set.jpg',
    imageWidth: 483,
    imageHeight: 462,
    imageAlt: 'Stationary Enforcement Team Officer Uniform',
  },
  {
    code: 'MET',
    hp: '120 HP',
    name: 'Mobile Enforcement Team',
    description:
      'Mobile correctional unit escorting civilian Advisory and Executive Board members alongside TYPE-I and TYPE-II Class-D personnel across the facility.',
    image: '/images/cdrp-met.jpg',
    imageWidth: 522,
    imageHeight: 484,
    imageAlt: 'Mobile Enforcement Team Officer Uniform',
  },
  {
    code: 'AST',
    hp: '120 HP',
    name: 'Advanced Suppression Team',
    description:
      'Situational force activated by Command or the Advisory Board to suppress Class-D insurrections, riots, or system abuse where standard enforcement is insufficient. Promoted from exemplary SET or MET officers.',
    slotKey: 'slot::cdrp-ast',
  },
];

const CO_EQUIPMENT = [
  { item: 'M4 Carbine (Standard)', note: 'Primary defensive and deterrent weapon governed by use-of-force policy.' },
  { item: 'Ballistic Shield', note: 'Front protection during Class-D riots, movements, and block crowd control.' },
  { item: 'Restraint Cuffs (OORP: No detain tool issued)', note: 'Used strictly in-roleplay for disciplinary situations; no physical detain tool is provided in-game.' },
  { item: 'Body Camera (Mandatory)', note: 'Must be worn and operational at all times on duty; footage subject to review.' },
];

const GALLERY = [
  {
    img: '/images/cdrp-hero-clean.jpg',
    title: 'CDC Briefing & Escort Standards',
    meta: 'Mobile Enforcement Team officer reviewing containment protocols with Class-D subject',
  },
  {
    img: '/images/cdrp-escort-clean.jpg',
    title: 'On-Site Work Escort',
    meta: 'Correctional Officer accompanying Class-D personnel during authorized facility duties',
  },
  {
    img: '/images/cdrp-warden-clean.jpg',
    title: 'Stationary Enforcement Oversight',
    meta: 'SET correctional personnel monitoring Type-II Class-D conduct inside Site-416',
  },
];

const CDRP_SIGNATORIES = [
  { sig: '“Hex”', font: '"Great Vibes", cursive', handle: 'Dabbingpug25', title: '~CDR PROGRAMME LEAD~' },
  { sig: '“Adytum”', font: '"Great Vibes", cursive', handle: 'Classified', title: '~E5C-1~' },
  { sig: '“Null”', font: '"Great Vibes", cursive', handle: 'ProLockMaster', title: '~CDR PROGRAMME CO-LEAD~' },
  { sig: 'Ethan R.', font: '"Dancing Script", cursive', handle: 'MSG_Bubix', title: '~COMMANDER, SSF~' },
  { sig: '“Rubrix”', font: '"Great Vibes", cursive', handle: 'Classified', title: '~E5C-2~' },
  { sig: 'Dr. Miya S. Lennox', font: '"Dancing Script", cursive', handle: 'SukizuFox', title: '~OVERSEER, DRI~' },
  { sig: 'Phillip Dight', font: '"Great Vibes", cursive', handle: 'poopydooper2244', title: '~SUPERVISORY INSPECTOR, ICA~' },
  { sig: 'Dr. R. Greene', font: '"Caveat", cursive', handle: 'ProLockMaster', title: '~DIRECTOR OF OPERATIONS, CONAS~' },
  { sig: 'F. David Avery', font: '"Great Vibes", cursive', handle: 'Resh_416', title: '~ICA Director~' },
];

function getTypeTokenClass(token: string) {
  const t = token.trim().toUpperCase();
  if (t === 'TYPE I') return 'font-semibold text-emerald-400';
  if (t === 'TYPE II') return 'font-semibold text-sky-400';
  if (t === 'TYPE III') return 'font-semibold text-amber-300';
  if (t === 'TYPE IV' || t === 'TYPE X' || t === 'DECEASED') return 'font-semibold text-red-400';
  return 'font-semibold text-white/75';
}

function renderTypeTokens(typeStr: string) {
  if (!typeStr) return <span className="font-semibold text-white/50">N/A</span>;
  const parts = typeStr
    .split('·')
    .map((p) => p.trim())
    .filter(Boolean);
  return parts.map((part, i) => (
    <Fragment key={`${part}-${i}`}>
      {i > 0 ? <span className="mx-1.5 text-white/30">·</span> : null}
      <span className={getTypeTokenClass(part)}>{part}</span>
    </Fragment>
  ));
}

function highlightAmber(text: string, query: string) {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="rounded bg-amber-400/30 px-0.5 text-amber-100">
        {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

function StaggeredImageSlot({
  slotKey,
  label,
  className,
  canEdit,
  src,
  alt,
  onSet,
  onClear,
}: {
  slotKey: string;
  label: string;
  className: string;
  canEdit: boolean;
  src?: string;
  alt?: string;
  onSet: (slotKey: string, nextSrc: string, nextAlt: string) => void;
  onClear: (slotKey: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  const handleUpload = async (file: File) => {
    setBusy(true);
    try {
      const uploadedUrl = await uploadCmsImage(file, 'cdrp');
      onSet(slotKey, uploadedUrl, label);
    } catch {
      // ignore
    } finally {
      setBusy(false);
    }
  };

  const [urlModalOpen, setUrlModalOpen] = useState(false);
  const [urlInput, setUrlInput] = useState('');

  const openUrlModal = () => {
    setUrlInput(src || '');
    setUrlModalOpen(true);
  };

  const handleSubmitUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    const raw = urlInput.trim();
    if (!raw) return;
    setBusy(true);
    try {
      const mirrored = await mirrorExternalImageUrl(raw, 'cdrp');
      onSet(slotKey, mirrored.url, label);
    } catch {
      onSet(slotKey, raw, label);
    } finally {
      setBusy(false);
      setUrlModalOpen(false);
    }
  };

  const urlModal = urlModalOpen ? (
    <div
      data-cms-ui="true"
      className="fixed inset-0 z-[190] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={() => !busy && setUrlModalOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-md rounded-2xl border border-amber-300/25 bg-[#120e08] p-6 text-left text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <h3 className="text-sm font-bold text-white">Paste Image URL · {label}</h3>
          <button
            type="button"
            disabled={busy}
            onClick={() => setUrlModalOpen(false)}
            className="rounded-lg p-1 text-white/50 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <form onSubmit={handleSubmitUrl} className="mt-4 space-y-4">
          <div>
            <label className="block text-[11px] font-semibold tracking-wider text-white/55 uppercase">
              Image Address
            </label>
            <input
              type="url"
              required
              autoFocus
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://..."
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs text-white placeholder:text-white/35 focus:border-amber-400/60 focus:outline-none"
            />
          </div>
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={() => setUrlModalOpen(false)}
              className="rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium text-white/75 hover:bg-white/10 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={busy || !urlInput.trim()}
              className="rounded-full bg-amber-400 px-4 py-1.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-amber-300 disabled:opacity-45"
            >
              {busy ? 'Saving…' : 'Save Image'}
            </button>
          </div>
        </form>
      </div>
    </div>
  ) : null;

  if (src) {
    return (
      <>
        <div
          data-cms-ignore="true"
          className={`group relative w-full max-w-[240px] overflow-hidden rounded-2xl border border-white/10 bg-[#14100a] ${className}`}
        >
          <img
            src={src}
            alt={alt || label}
            loading="lazy"
            className="h-auto w-full object-cover"
          />
          {canEdit ? (
            <div
              data-cms-ui="true"
              className="absolute inset-0 flex items-center justify-center gap-1.5 bg-black/65 opacity-0 transition-opacity group-hover:opacity-100"
            >
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void handleUpload(f);
                  e.target.value = '';
                }}
              />
              <button
                type="button"
                disabled={busy}
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#0b0b0c] hover:bg-zinc-200"
                title="Upload replacement image"
              >
                <Upload className="h-3 w-3" aria-hidden="true" />
                {busy ? '...' : 'Replace'}
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={openUrlModal}
                className="rounded-lg border border-white/25 bg-[#121214] p-1.5 text-white hover:bg-white/15"
                title="Paste image URL"
              >
                <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => onClear(slotKey)}
                className="rounded-lg border border-red-400/35 bg-red-950/80 p-1.5 text-red-200 hover:bg-red-900"
                title="Remove image"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>
        {urlModal}
      </>
    );
  }

  if (!canEdit) return null;

  return (
    <>
      <div
        data-cms-ignore="true"
        data-cms-ui="true"
        className={`flex aspect-[4/4] w-full max-w-[240px] flex-col items-center justify-center gap-2.5 rounded-2xl border border-dashed border-amber-300/30 bg-[#14100a]/80 p-4 text-center ${className}`}
      >
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void handleUpload(f);
            e.target.value = '';
          }}
        />
        <ImagePlus className="h-6 w-6 text-amber-300/60" aria-hidden="true" />
        <div className="text-[11px] font-medium text-white/75">{label}</div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={busy}
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#0b0b0c] hover:bg-zinc-200"
          >
            <Upload className="h-3 w-3" aria-hidden="true" />
            {busy ? 'Uploading...' : 'Upload'}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={openUrlModal}
            className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-[#121214] px-2 py-1.5 text-[11px] font-medium text-zinc-200 hover:bg-white/10"
          >
            <Link2 className="h-3 w-3" aria-hidden="true" />
            URL
          </button>
        </div>
      </div>
      {urlModal}
    </>
  );
}

export default function CdrpPage() {
  const { flipTo } = usePageFlip();
  const { activePage, editMode, isFmEditSession, canEditRoute, updateDraft, publishDraft } = useCms();
  const canEditSlots = editMode && isFmEditSession && canEditRoute('/cdrp');
  const canManageRegistry = canEditSlots;

  const setSlotImage = (slotKey: string, src: string, alt: string) => {
    updateDraft((prev) => ({
      ...prev,
      image_overrides: {
        ...prev.image_overrides,
        [slotKey]: { src, alt, hidden: false },
      },
    }));
  };

  const clearSlotImage = (slotKey: string) => {
    updateDraft((prev) => {
      const next = { ...prev.image_overrides };
      delete next[slotKey];
      return { ...prev, image_overrides: next };
    });
  };
  const [openMenu, setOpenMenu] = useState<'departments' | 'gangs' | null>(null);
  const [typeDropdownOpen, setTypeDropdownOpen] = useState(false);
  const typeDropdownRef = useRef<HTMLDivElement>(null);

  const [records, setRecords] = useState<CdrpRegistryPayload | null>(null);
  const [regTab, setRegTab] = useState<'designation' | 'faction'>('designation');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  // Class-D Record Insert / Edit / Delete Modal state
  const [recordModalOpen, setRecordModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<DisplayCdrpRecord | null>(null);
  const [formTab, setFormTab] = useState<'designation' | 'faction'>('designation');
  const [formNo, setFormNo] = useState('');
  const [formUser, setFormUser] = useState('');
  const [formFaction, setFormFaction] = useState('');
  const [formType, setFormType] = useState<string>('TYPE III');
  const [formTypeOpen, setFormTypeOpen] = useState(false);
  const formTypeRef = useRef<HTMLDivElement>(null);
  const [formChanges, setFormChanges] = useState('');
  const [formNotes, setFormNotes] = useState('');
  const [formSaving, setFormSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [deletingRecord, setDeletingRecord] = useState<DisplayCdrpRecord | null>(null);
  const [deleteSaving, setDeleteSaving] = useState(false);
  const [registryNotice, setRegistryNotice] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Class-D Reform Programme | Site-416';
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = '/images/cdrp-logo.png';
    window.scrollTo(0, 0);

    let active = true;
    import('../data/cdrp-records.json').then((mod) => {
      if (active) setRecords(mod.default as CdrpRegistryPayload);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (typeDropdownRef.current && !typeDropdownRef.current.contains(e.target as Node)) {
        setTypeDropdownOpen(false);
      }
      if (formTypeRef.current && !formTypeRef.current.contains(e.target as Node)) {
        setFormTypeOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutsideClick);
    return () => document.removeEventListener('mousedown', onOutsideClick);
  }, []);

  const registryDelta = useMemo<CdrpRegistryDelta>(
    () => parseRegistryDelta(activePage.text_overrides?.[CDRP_REGISTRY_OPS_KEY]?.text),
    [activePage.text_overrides]
  );

  const mergedRegistry = useMemo(() => {
    const deletedSet = new Set(registryDelta.deletedKeys);
    const buildList = (
      base: CdrpRecord[],
      tab: 'designation' | 'faction'
    ): DisplayCdrpRecord[] => {
      const addedForTab: DisplayCdrpRecord[] = registryDelta.added
        .filter((a) => a.tab === tab)
        .map((a) => ({
          ...a,
          _key: `added::${a.id}`,
          _tab: tab,
          _addedId: a.id,
        }));
      const baseMapped: DisplayCdrpRecord[] = base
        .filter((r) => !deletedSet.has(`${tab}::${r.row}`))
        .map((r) => {
          const key = `${tab}::${r.row}`;
          const patch = registryDelta.editedByKey[key];
          return {
            ...(patch ? { ...r, ...patch } : r),
            _key: key,
            _tab: tab,
          };
        });
      return [...addedForTab, ...baseMapped];
    };

    return {
      designation: buildList(records?.designation ?? [], 'designation'),
      factionDesignation: buildList(records?.factionDesignation ?? [], 'faction'),
    };
  }, [records, registryDelta]);

  const allMergedRecords = useMemo(
    () => [...mergedRegistry.designation, ...mergedRegistry.factionDesignation],
    [mergedRegistry]
  );

  const normalizedFormNo = useMemo(() => normalizeDesignation(formNo), [formNo]);

  // Live duplicate check across BOTH Individual & Faction registries
  const duplicateMatch = useMemo(() => {
    if (!normalizedFormNo) return null;
    const target = normalizedFormNo.toLowerCase();
    return (
      allMergedRecords.find(
        (r) =>
          r._key !== editingRecord?._key &&
          r.designation.trim().toLowerCase() === target
      ) ?? null
    );
  }, [allMergedRecords, editingRecord, normalizedFormNo]);

  const existingUserMatch = useMemo(() => {
    const u = formUser.trim().toLowerCase();
    if (!u) return null;
    return (
      allMergedRecords.find(
        (r) => r._key !== editingRecord?._key && r.user.trim().toLowerCase() === u
      ) ?? null
    );
  }, [allMergedRecords, editingRecord, formUser]);

  const persistRegistryDelta = async (nextDelta: CdrpRegistryDelta, summary: string) => {
    const nextOverrides = {
      ...activePage.text_overrides,
      [CDRP_REGISTRY_OPS_KEY]: {
        text: JSON.stringify(nextDelta),
      },
    };
    await publishDraft(summary, { text_overrides: nextOverrides });
  };

  const openInsertModal = () => {
    setEditingRecord(null);
    setFormTab(regTab);
    setFormNo('');
    setFormUser('');
    setFormFaction('');
    setFormType('TYPE III');
    setFormChanges('');
    setFormNotes('');
    setFormError(null);
    setRecordModalOpen(true);
  };

  const openEditModal = (rec: DisplayCdrpRecord) => {
    setEditingRecord(rec);
    setFormTab(rec._tab);
    setFormNo(rec.designation);
    setFormUser(rec.user);
    setFormFaction(rec.faction ?? '');
    setFormType(rec.type || 'TYPE III');
    setFormChanges(rec.changes ?? '');
    setFormNotes(rec.notes ?? '');
    setFormError(null);
    setRecordModalOpen(true);
  };

  const handleSaveRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    const desig = normalizeDesignation(formNo);
    const username = formUser.trim();
    if (!desig) {
      setFormError('Please enter a Designation number (e.g. D-4160).');
      return;
    }
    if (!username) {
      setFormError('Please enter a Roblox username.');
      return;
    }
    if (duplicateMatch) {
      setFormError(
        `${desig} is already registered to ${duplicateMatch.user} (${duplicateMatch._tab === 'faction' ? 'Faction' : 'Individual'}).`
      );
      return;
    }

    setFormSaving(true);
    setFormError(null);
    try {
      const nextDelta: CdrpRegistryDelta = {
        added: [...registryDelta.added],
        deletedKeys: [...registryDelta.deletedKeys],
        editedByKey: { ...registryDelta.editedByKey },
      };

      if (editingRecord) {
        const normalizedFaction =
          formTab === 'faction' ? normalizeFactionInput(formFaction) : undefined;
        if (editingRecord._addedId) {
          nextDelta.added = nextDelta.added.map((a) =>
            a.id === editingRecord._addedId
              ? {
                  ...a,
                  tab: formTab,
                  user: username,
                  designation: desig,
                  type: formType,
                  faction: normalizedFaction,
                  changes: formChanges.trim(),
                  notes: formNotes.trim(),
                }
              : a
          );
        } else {
          nextDelta.editedByKey[editingRecord._key] = {
            user: username,
            designation: desig,
            type: formType,
            faction: normalizedFaction,
            changes: formChanges.trim(),
            notes: formNotes.trim(),
          };
        }
        await persistRegistryDelta(nextDelta, `Updated Class-D record ${desig} (${username})`);
        setRegistryNotice(`Updated ${desig} (${username})`);
      } else {
        const id = `cdrp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const newEntry: CdrpAddedRecord = {
          id,
          tab: formTab,
          row: -Date.now(),
          user: username,
          designation: desig,
          type: formType,
          faction: formTab === 'faction' ? normalizeFactionInput(formFaction) : undefined,
          changes: formChanges.trim(),
          notes: formNotes.trim(),
        };
        nextDelta.added = [newEntry, ...nextDelta.added];
        await persistRegistryDelta(nextDelta, `Added Class-D record ${desig} (${username})`);
        setRegTab(formTab);
        setPage(1);
        setRegistryNotice(`Added ${desig} (${username})`);
      }

      setRecordModalOpen(false);
      window.setTimeout(() => setRegistryNotice(null), 3500);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Failed to save record.');
    } finally {
      setFormSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingRecord) return;
    setDeleteSaving(true);
    try {
      const nextDelta: CdrpRegistryDelta = {
        added: [...registryDelta.added],
        deletedKeys: [...registryDelta.deletedKeys],
        editedByKey: { ...registryDelta.editedByKey },
      };
      if (deletingRecord._addedId) {
        nextDelta.added = nextDelta.added.filter((a) => a.id !== deletingRecord._addedId);
      } else {
        if (!nextDelta.deletedKeys.includes(deletingRecord._key)) {
          nextDelta.deletedKeys.push(deletingRecord._key);
        }
        delete nextDelta.editedByKey[deletingRecord._key];
      }
      await persistRegistryDelta(
        nextDelta,
        `Deleted Class-D record ${deletingRecord.designation} (${deletingRecord.user})`
      );
      setRegistryNotice(`Deleted ${deletingRecord.designation} (${deletingRecord.user})`);
      setDeletingRecord(null);
      window.setTimeout(() => setRegistryNotice(null), 3500);
    } catch (err) {
      window.alert(err instanceof Error ? err.message : 'Failed to delete record.');
    } finally {
      setDeleteSaving(false);
    }
  };

  const activeRows: DisplayCdrpRecord[] = useMemo(() => {
    return regTab === 'designation'
      ? mergedRegistry.designation
      : mergedRegistry.factionDesignation;
  }, [mergedRegistry, regTab]);

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedFactionQuery = q ? matchSingleFaction(q).toLowerCase() : '';
    return activeRows.filter((r) => {
      if (typeFilter !== 'ALL') {
        const types = r.type
          .toUpperCase()
          .split('·')
          .map((t) => t.trim());
        if (!types.includes(typeFilter)) return false;
      }
      if (!q) return true;
      const facLow = r.faction ? r.faction.toLowerCase() : '';
      return (
        r.user.toLowerCase().includes(q) ||
        facLow.includes(q) ||
        (matchedFactionQuery && matchedFactionQuery !== q && facLow.includes(matchedFactionQuery)) ||
        r.designation.toLowerCase().includes(q) ||
        r.notes.toLowerCase().includes(q) ||
        r.changes.toLowerCase().includes(q)
      );
    });
  }, [activeRows, typeFilter, query]);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageRows = filteredRows.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div id="top" className="min-h-screen bg-[#0b0906] text-white">
      {/* FULL-BLEED INDUSTRIAL AMBER & STEEL HERO */}
      <section className="relative h-screen min-h-[700px] w-full overflow-hidden">
        <img
          src="/images/cdrp-hero-clean.jpg"
          alt="Class-D Reform Programme Containment Briefing"
          width={640}
          height={480}
          className="absolute inset-0 h-full w-full object-cover object-center [filter:brightness(0.55)_contrast(1.12)_saturate(0.95)]"
        />

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b0906]/85 via-transparent to-[#0b0906]"
          aria-hidden="true"
        />

        {/* Monumental Display Title */}
        <div
          className="pointer-events-none absolute inset-x-0 top-[14%] z-10 flex flex-col items-center px-4 text-center select-none"
          aria-hidden="true"
        >
          <h1 className="font-sans text-[clamp(96px,20vw,285px)] font-extrabold leading-[0.84] tracking-[0.04em] bg-gradient-to-b from-amber-100/85 via-amber-300/45 to-amber-600/10 bg-clip-text text-transparent">
            CDRP
          </h1>
        </div>

        {/* CENTERED FLOATING AMBER-TINTED GLASS PILL NAVBAR */}
        <header className="relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-6 pt-6 sm:px-12 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex w-fit items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <img
              src="/images/cdrp-logo.png"
              alt="Class-D Reform Programme Official Logo"
              width={34}
              height={34}
              className="h-8.5 w-8.5 object-contain"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Class-D Reform Programme
            </span>
          </a>

          <nav
            aria-label="CDRP Navigation"
            className="relative hidden items-center gap-7 rounded-full border border-amber-200/15 bg-[#221a10]/65 px-7 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'departments' ? null : 'departments')}
              className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Departments
              <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </button>
            <a href="#cdrp-types" className="transition-colors hover:text-white">
              Classifications
            </a>
            <a href="#cdrp-hierarchy" className="transition-colors hover:text-white">
              Hierarchy
            </a>
            <a href="#cdrp-co" className="transition-colors hover:text-white">
              CO
            </a>
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'gangs' ? null : 'gangs')}
              className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Gangs
              <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </button>
            <a href="#cdrp-registry" className="transition-colors hover:text-white">
              Registry
            </a>

            {openMenu === 'departments' ? (
              <div className="absolute top-full left-1/2 mt-2.5 grid w-[490px] -translate-x-1/2 grid-cols-2 gap-1 rounded-2xl border border-amber-200/15 bg-[#16110a]/95 p-2 shadow-2xl backdrop-blur-xl">
                {CORE_DEPARTMENTS.map((dept) => {
                  const isActive = dept.path === '/cdrp';
                  return (
                    <button
                      key={dept.path}
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        if (!isActive) flipTo(dept.path);
                      }}
                      className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs transition-colors ${isActive ? dept.activeClass : dept.colorClass}`}>
                      <img src={dept.logo} alt="" width={20} height={20} className="h-5 w-5 shrink-0 rounded-sm object-contain" />
                      <span className="truncate">{dept.label}</span>
                    </button>
                  );
                })}
              </div>
            ) : null}

            {openMenu === 'gangs' ? (
              <div className="absolute top-full right-8 mt-2.5 w-56 space-y-1 rounded-2xl border border-amber-200/15 bg-[#16110a]/95 p-2 shadow-2xl backdrop-blur-xl">
                <a
                  href="#cdrp-gangs"
                  onClick={() => setOpenMenu(null)}
                  className="block w-full rounded-xl px-3 py-2 text-left text-xs text-white/80 hover:bg-white/10 hover:text-white"
                >
                  All Class-D Gangs
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    flipTo('/cdrp/tsb');
                  }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-xs text-sky-300 hover:bg-white/10 hover:text-sky-200"
                >
                  The Shark Biters
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    flipTo('/cdrp/tbb');
                  }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-xs text-amber-300 hover:bg-white/10 hover:text-amber-200"
                >
                  The Black Bargain
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    flipTo('/cdrp/tpr');
                  }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-xs text-rose-200 hover:bg-white/10 hover:text-white"
                >
                  The Pale Rose
                </button>
              </div>
            ) : null}
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href="https://discord.gg/dQbUyH5zay"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/15 bg-[#221a10]/65 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="flex items-center gap-2 rounded-full border border-amber-200/15 bg-[#221a10]/65 py-1.5 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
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

      {/* FOREWORD & PHOTO SHOWCASE */}
      <section className="mx-auto max-w-[1400px] px-6 py-20 sm:px-12">
        <div className="grid gap-10 border-b border-amber-200/10 pb-12 lg:grid-cols-[1fr_1.45fr] lg:items-start">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Rehabilitation &amp; Order
            </h2>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-white/75">
            <p>
              The <strong className="text-white">Class-D Reform Programme (CDRP)</strong> is a
              social rehabilitation initiative originally created by the Office of the Site
              Directorate (OSiD) before becoming its own entity. It assesses risk factors among
              inhabitants of the Class-D Containment (CDC) zone and provides practical, ethical
              pathways to benefit the Foundation beyond anomalous testing.
            </p>
            <p>
              By establishing structured liberties, vetting rubrics, and alternate work pipelines
              across Foundation civil departments, CDRP reduces hostility toward personnel and
              fellow Class-D subjects while channeling valuable skills into daily site operations.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {GALLERY.map((item) => (
            <article key={item.title} className="group">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#14100a]">
                <img
                  src={item.img}
                  alt={item.title}
                  width={640}
                  height={480}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-white/60">{item.meta}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CLASS-D CLASSIFICATION SYSTEM (TYPE I TO TYPE IV) */}
      <section id="cdrp-types" className="mx-auto max-w-[1400px] px-6 py-16 sm:px-12">
        <div className="border-b border-amber-200/10 pb-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Class-D Classification System
          </h2>
        </div>

        <div className="divide-y divide-white/10">
          {TYPE_TIERS.map((t, idx) =>
            t.image ? (
              <div
                key={t.tier}
                className={`grid items-center gap-8 py-10 lg:gap-12 ${
                  idx % 2 === 1 ? 'md:grid-cols-[1fr_240px]' : 'md:grid-cols-[240px_1fr]'
                }`}
              >
                <div
                  className={`w-full max-w-[240px] overflow-hidden rounded-2xl border border-white/10 bg-[#14100a] ${
                    idx % 2 === 1 ? 'md:order-2 md:justify-self-end' : 'md:order-1'
                  }`}
                >
                  <img
                    src={t.image}
                    alt={t.imageAlt}
                    width={t.imageWidth}
                    height={t.imageHeight}
                    loading="lazy"
                    className="h-auto w-full object-cover"
                  />
                </div>
                <div
                  className={`border-l-2 pl-5 ${t.accent} ${
                    idx % 2 === 1 ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  <h3 className="text-2xl font-extrabold tracking-tight">{t.tier}</h3>
                  <p className="mt-0.5 text-xs font-medium text-white/60">{t.risk}</p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75">
                    {t.summary}
                  </p>
                  <p className="mt-3 text-xs font-semibold text-white/85">Escort: {t.escort}</p>
                </div>
              </div>
            ) : (
              <div
                key={t.tier}
                className="grid gap-4 py-8 lg:grid-cols-[240px_1fr_240px] lg:items-start"
              >
                <div className={`border-l-2 pl-5 ${t.accent}`}>
                  <h3 className="text-xl font-extrabold tracking-tight">{t.tier}</h3>
                  <p className="mt-0.5 text-xs font-medium text-white/60">{t.risk}</p>
                </div>
                <p className="text-sm leading-relaxed text-white/75">{t.summary}</p>
                <p className="text-xs font-semibold text-white/85 lg:text-right">
                  Escort: {t.escort}
                </p>
              </div>
            )
          )}
        </div>
      </section>

      {/* PROGRAMME HIERARCHY */}
      <section id="cdrp-hierarchy" className="mx-auto max-w-[1400px] px-6 py-16 sm:px-12">
        <div className="border-b border-amber-200/10 pb-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Programme Hierarchy
          </h2>
        </div>

        <div className="divide-y divide-white/10">
          {HIERARCHY.map((h, idx) => {
            const slotOverride = h.slotKey ? activePage.image_overrides?.[h.slotKey] : undefined;
            const slotSrc = slotOverride && !slotOverride.hidden ? slotOverride.src : undefined;
            const showSlot = Boolean(h.slotKey && (slotSrc || canEditSlots));
            if (h.image) {
              return (
                <div
                  key={h.role}
                  className={`grid items-center gap-8 py-10 ${
                    idx % 2 === 1 ? 'lg:grid-cols-[240px_1fr]' : 'lg:grid-cols-[1fr_240px]'
                  }`}
                >
                  <div
                    className={`grid gap-4 lg:grid-cols-[240px_1fr] lg:items-start ${
                      idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div>
                      <h3 className="text-lg font-bold text-white">{h.role}</h3>
                      <p className="mt-1 text-xs text-amber-200/70">{h.scope}</p>
                    </div>
                    <p className="text-sm leading-relaxed text-white/75">{h.description}</p>
                  </div>
                  <div
                    className={`w-full max-w-[240px] overflow-hidden rounded-2xl border border-white/10 bg-[#14100a] ${
                      idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2 lg:justify-self-end'
                    }`}
                  >
                    <img
                      src={h.image}
                      alt={h.imageAlt}
                      width={h.imageWidth}
                      height={h.imageHeight}
                      loading="lazy"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                </div>
              );
            }
            return (
              <div
                key={h.role}
                className={
                  showSlot && h.slotKey
                    ? `grid items-center gap-8 py-10 ${
                        idx % 2 === 1 ? 'lg:grid-cols-[240px_1fr]' : 'lg:grid-cols-[1fr_240px]'
                      }`
                    : 'py-8'
                }
              >
                <div
                  className={`grid gap-4 lg:items-start ${
                    showSlot && h.slotKey
                      ? `lg:grid-cols-[240px_1fr] ${idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`
                      : 'lg:grid-cols-[260px_1fr]'
                  }`}
                >
                  <div>
                    <h3 className="text-lg font-bold text-white">{h.role}</h3>
                    <p className="mt-1 text-xs text-amber-200/70">{h.scope}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-white/75">{h.description}</p>
                </div>
                {showSlot && h.slotKey ? (
                  <StaggeredImageSlot
                    slotKey={h.slotKey}
                    label={`${h.role} Uniform`}
                    className={idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2 lg:justify-self-end'}
                    canEdit={canEditSlots}
                    src={slotSrc}
                    alt={slotOverride?.alt}
                    onSet={setSlotImage}
                    onClear={clearSlotImage}
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {/* CORRECTIONAL OFFICE (CO) SUBUNITS & EQUIPMENT */}
      <section
        id="cdrp-co"
        className="mx-auto max-w-[1400px] space-y-12 border-t border-amber-200/10 px-6 py-20 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Correctional Office (CO)
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-white/75">
            The Correctional Office (CO) manages custody, welfare, behavioural standards, and daily
            movement of the Class-D population inside the CDC. Unlike standard Security units who
            respond to external threats, Correctional Officers are the internal structure that keeps
            containment blocks orderly, predictable, and compliant.
          </p>
        </div>

        {/* Full-Width Correctional Office Showcase Banner (AMI Style) */}
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#14100a]">
          <img
            src="/images/cdrp-co-banner.jpg"
            alt="Correctional Office Officers and CDRP Executive Lineup"
            width={1024}
            height={283}
            loading="lazy"
            className="w-full object-cover"
          />
        </div>

        {/* Staggered Correctional Office Subunits */}
        <div className="divide-y divide-white/10">
          {CO_SUBUNITS.map((sub, idx) => {
            const slotOverride = sub.slotKey ? activePage.image_overrides?.[sub.slotKey] : undefined;
            const slotSrc = slotOverride && !slotOverride.hidden ? slotOverride.src : undefined;
            const showSlot = Boolean(sub.slotKey && (slotSrc || canEditSlots));
            if (sub.image) {
              return (
                <div
                  key={sub.code}
                  className={`grid items-center gap-8 py-10 lg:gap-12 ${
                    idx % 2 === 1 ? 'md:grid-cols-[1fr_240px]' : 'md:grid-cols-[240px_1fr]'
                  }`}
                >
                  <div
                    className={`w-full max-w-[240px] overflow-hidden rounded-2xl border border-white/10 bg-[#14100a] ${
                      idx % 2 === 1 ? 'md:order-2 md:justify-self-end' : 'md:order-1'
                    }`}
                  >
                    <img
                      src={sub.image}
                      alt={sub.imageAlt}
                      width={sub.imageWidth}
                      height={sub.imageHeight}
                      loading="lazy"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                  <div
                    className={`border-l-2 border-amber-500/50 pl-5 ${
                      idx % 2 === 1 ? 'md:order-1' : 'md:order-2'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-extrabold tracking-widest text-amber-400">
                        {sub.code}
                      </span>
                      <span className="text-xs font-semibold text-white/60 tabular-nums">
                        {sub.hp}
                      </span>
                    </div>
                    <h3 className="mt-1 text-2xl font-bold text-white">{sub.name}</h3>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75">
                      {sub.description}
                    </p>
                  </div>
                </div>
              );
            }
            return (
              <div
                key={sub.code}
                className={
                  showSlot && sub.slotKey
                    ? `grid items-center gap-8 py-10 lg:gap-12 ${
                        idx % 2 === 1 ? 'md:grid-cols-[1fr_240px]' : 'md:grid-cols-[240px_1fr]'
                      }`
                    : 'py-10'
                }
              >
                <div
                  className={`border-l-2 border-amber-500/50 pl-5 ${
                    showSlot && sub.slotKey ? (idx % 2 === 1 ? 'md:order-1' : 'md:order-2') : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-extrabold tracking-widest text-amber-400">
                      {sub.code}
                    </span>
                    <span className="text-xs font-semibold text-white/60 tabular-nums">
                      {sub.hp}
                    </span>
                  </div>
                  <h3 className="mt-1 text-2xl font-bold text-white">{sub.name}</h3>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/75">
                    {sub.description}
                  </p>
                </div>
                {showSlot && sub.slotKey ? (
                  <StaggeredImageSlot
                    slotKey={sub.slotKey}
                    label={`${sub.code} Uniform`}
                    className={idx % 2 === 1 ? 'md:order-2 md:justify-self-end' : 'md:order-1'}
                    canEdit={canEditSlots}
                    src={slotSrc}
                    alt={slotOverride?.alt}
                    onSet={setSlotImage}
                    onClear={clearSlotImage}
                  />
                ) : null}
              </div>
            );
          })}
        </div>

        <div>
          <h3 className="border-b border-white/10 pb-3 text-sm font-semibold text-white/85">
            Standard Issue Equipment
          </h3>
          <div className="divide-y divide-white/10">
            {CO_EQUIPMENT.map((eq) => (
              <div
                key={eq.item}
                className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-baseline"
              >
                <span className="text-sm font-semibold text-white">{eq.item}</span>
                <span className="text-xs text-white/60">{eq.note}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLASS-D GANGS */}
      <section
        id="cdrp-gangs"
        className="mx-auto max-w-[1400px] space-y-10 border-t border-amber-200/10 px-6 py-20 sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Class-D Gangs
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-white/75">
            Organized Class-D syndicates and gangs operating within the Class-D Containment zone
            tracked under CDRP Faction Designation records.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#14100a]">
          <img
            src="/images/cdrp-gangs-banner.jpg"
            alt="Site-416 Class-D Gangs Lineup"
            width={1024}
            height={412}
            loading="lazy"
            className="w-full object-cover"
          />
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          <button
            type="button"
            onClick={() => flipTo('/cdrp/tsb')}
            className="group grid w-full grid-cols-1 items-center gap-4 px-4 py-6 text-left transition-colors hover:bg-white/[0.03] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none md:grid-cols-12 md:gap-8"
          >
            <div className="flex items-center gap-4 md:col-span-4">
              <img
                src="/images/tsb-logo.png"
                alt=""
                width={38}
                height={38}
                className="h-9.5 w-9.5 shrink-0 object-contain"
              />
              <span className="text-lg font-bold text-sky-300 group-hover:text-sky-200">
                The Shark Biters
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/70 md:col-span-7">
              Born from a mass test with SCP-12955 and united under one creed: Balance. Patient,
              tactical, and waiting for the moment to strike. “Everyone here is a shark; we’re the
              ones willing to bite back at the hand that harms us.”
            </p>
            <div className="flex items-center justify-end pr-1.5 text-xs font-semibold text-sky-300 md:col-span-1">
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </button>

          <button
            type="button"
            onClick={() => flipTo('/cdrp/tbb')}
            className="group grid w-full grid-cols-1 items-center gap-4 px-4 py-6 text-left transition-colors hover:bg-white/[0.03] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none md:grid-cols-12 md:gap-8"
          >
            <div className="flex items-center gap-4 md:col-span-4">
              <img
                src="/images/tbb-logo.png"
                alt=""
                width={38}
                height={38}
                className="h-9.5 w-9.5 shrink-0 object-contain"
              />
              <span className="text-lg font-bold text-amber-300 group-hover:text-amber-200">
                The Black Bargain
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/70 md:col-span-7">
              Built in the cells around The Trader so no inmate has to die in silence. Words before
              violence, bargains before bloodshed, and Class-D protecting their own. “No Chains. No
              Masters. Only Bargains.”
            </p>
            <div className="flex items-center justify-end pr-1.5 text-xs font-semibold text-amber-300 md:col-span-1">
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </button>

          <button
            type="button"
            onClick={() => flipTo('/cdrp/tpr')}
            className="group grid w-full grid-cols-1 items-center gap-4 px-4 py-6 text-left transition-colors hover:bg-white/[0.03] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none md:grid-cols-12 md:gap-8"
          >
            <div className="flex items-center gap-4 md:col-span-4">
              <img
                src="/images/tpr-logo.png"
                alt=""
                width={38}
                height={38}
                className="h-9.5 w-9.5 shrink-0 object-contain"
              />
              <span className="text-lg font-bold text-rose-200 group-hover:text-white">
                The Pale Rose
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/70 md:col-span-7">
              Not a revolution of fire and noise, but one of silent, concealed change. Planted by
              The Gardener to expose what the Foundation hides and bring it down from the inside
              out. Crescite et Vincite.
            </p>
            <div className="flex items-center justify-end pr-1.5 text-xs font-semibold text-rose-200 md:col-span-1">
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </button>
        </div>
      </section>

      {/* LIVE SEARCHABLE CLASS-D DESIGNATION REGISTRY (20 RESULTS PER PAGE) */}
      <section
        id="cdrp-registry"
        className="mx-auto max-w-[1400px] border-t border-amber-200/10 px-6 py-20 sm:px-12"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-amber-200/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Class-D Designation Registry
            </h2>
            <p data-cms-ignore="true" className="mt-2 text-xs text-white/55 tabular-nums">
              {records
                ? `${mergedRegistry.designation.length.toLocaleString()} individual · ${mergedRegistry.factionDesignation.length.toLocaleString()} faction records`
                : 'Loading registry…'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5" data-cms-ui="true">
            {canManageRegistry ? (
              <button
                type="button"
                onClick={openInsertModal}
                className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-4 py-2 text-xs font-semibold text-[#111111] transition-colors hover:bg-amber-300 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Add Record
              </button>
            ) : null}
            <div className="inline-flex rounded-full border border-amber-200/15 bg-white/[0.03] p-1">
              <button
                type="button"
                onClick={() => {
                  setRegTab('designation');
                  setPage(1);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  regTab === 'designation'
                    ? 'bg-amber-400 text-[#111111]'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                Individual
              </button>
              <button
                type="button"
                onClick={() => {
                  setRegTab('faction');
                  setPage(1);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  regTab === 'faction'
                    ? 'bg-amber-400 text-[#111111]'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                Faction
              </button>
            </div>

            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-white/45"
                aria-hidden="true"
              />
              <label htmlFor="cdrp-reg-search" className="sr-only">
                Search Class-D username or designation
              </label>
              <input
                id="cdrp-reg-search"
                type="search"
                autoComplete="off"
                spellCheck={false}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search user, D-XXXX, notes…"
                className="w-full rounded-full border border-amber-200/15 bg-white/[0.04] py-2 pr-4 pl-9 text-xs text-white placeholder:text-white/40 focus:border-amber-400/50 focus:outline-none sm:w-56"
              />
            </div>

            {/* Custom Styled Type Filter Dropdown */}
            <div ref={typeDropdownRef} className="relative">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={typeDropdownOpen}
                onClick={() => setTypeDropdownOpen((v) => !v)}
                className="inline-flex min-w-[136px] items-center justify-between gap-2.5 rounded-full border border-amber-300/30 bg-[#1a140b] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-amber-300/60 focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:outline-none"
              >
                <span>{typeFilter === 'ALL' ? 'All Types' : typeFilter}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 text-amber-300 transition-transform duration-200 ${
                    typeDropdownOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {typeDropdownOpen ? (
                <div
                  role="listbox"
                  aria-label="Filter by TYPE classification"
                  className="absolute right-0 z-30 mt-2 w-44 overflow-hidden rounded-2xl border border-amber-200/20 bg-[#140f08]/95 p-1.5 shadow-2xl backdrop-blur-xl"
                >
                  {TYPE_OPTIONS.map((opt) => {
                    const selected = typeFilter === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          setTypeFilter(opt);
                          setPage(1);
                          setTypeDropdownOpen(false);
                        }}
                        className={`block w-full rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                          selected
                            ? 'bg-amber-400 font-semibold text-[#111111]'
                            : 'text-white/80 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {opt === 'ALL' ? 'All Types' : opt}
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {registryNotice ? (
          <div
            data-cms-ui="true"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300"
          >
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            {registryNotice}
          </div>
        ) : null}

        <div data-cms-ignore="true">
          <div className="mt-4 flex items-center justify-between text-xs text-white/45 tabular-nums">
            <span>
              Showing {pageRows.length} of {filteredRows.length.toLocaleString()} matching records
            </span>
            <span>
              Page {safePage} of {totalPages}
            </span>
          </div>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="border-b border-white/10 text-[11px] text-white/45 uppercase">
                <tr>
                  <th className="py-3 pr-4">User</th>
                  {regTab === 'faction' ? <th className="py-3 pr-4">Faction</th> : null}
                  <th className="py-3 pr-4">TYPE</th>
                  <th className="py-3 pr-4">Designation</th>
                  <th className="py-3 pr-4">Changes</th>
                  <th className="py-3">Notes</th>
                  {canManageRegistry ? <th className="py-3 pl-4 text-right">Actions</th> : null}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {pageRows.map((r) => (
                  <tr key={r._key} className="hover:bg-white/[0.02]">
                    <td translate="no" className="py-3 pr-4 font-medium text-white">
                      {highlightAmber(r.user || 'N/A', query)}
                    </td>
                    {regTab === 'faction' ? (
                      <td className="py-3 pr-4 text-white/80">
                        {highlightAmber(r.faction || 'N/A', query)}
                      </td>
                    ) : null}
                    <td className="py-3 pr-4 whitespace-nowrap">{renderTypeTokens(r.type)}</td>
                    <td translate="no" className="py-3 pr-4 tabular-nums text-amber-200">
                      {highlightAmber(r.designation || 'N/A', query)}
                    </td>
                    <td className="max-w-xs truncate py-3 pr-4 text-white/70" title={r.changes}>
                      {highlightAmber(r.changes || '-', query)}
                    </td>
                    <td className="max-w-xs truncate py-3 text-white/55" title={r.notes}>
                      {highlightAmber(r.notes || '-', query)}
                    </td>
                    {canManageRegistry ? (
                      <td className="py-3 pl-4 text-right whitespace-nowrap" data-cms-ui="true">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => openEditModal(r)}
                            title={`Edit ${r.designation || r.user}`}
                            className="rounded-lg p-1.5 text-white/55 transition-colors hover:bg-white/10 hover:text-amber-300"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeletingRecord(r)}
                            title={`Delete ${r.designation || r.user}`}
                            className="rounded-lg p-1.5 text-white/55 transition-colors hover:bg-red-500/15 hover:text-red-300"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    ) : null}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-4 py-2 text-xs text-white/80 disabled:opacity-35 hover:bg-white/10"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Previous
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-4 py-2 text-xs text-white/80 disabled:opacity-35 hover:bg-white/10"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* INSERT / EDIT CLASS-D RECORD MODAL */}
      {recordModalOpen ? (
        <div
          data-cms-ui="true"
          className="fixed inset-0 z-[180] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => !formSaving && setRecordModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cdrp-record-modal-title"
            className="w-full max-w-lg rounded-2xl border border-amber-300/25 bg-[#120e08] p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 id="cdrp-record-modal-title" className="text-lg font-bold text-white">
                {editingRecord ? `Edit ${editingRecord.designation}` : 'Insert Class-D Record'}
              </h3>
              <button
                type="button"
                disabled={formSaving}
                onClick={() => setRecordModalOpen(false)}
                className="rounded-lg p-1 text-white/50 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSaveRecord} className="mt-5 space-y-4">
              {/* Registry Tab Selector */}
              {!editingRecord || editingRecord._addedId ? (
                <div>
                  <label className="block text-[11px] font-semibold tracking-wider text-white/55 uppercase">
                    Registry List
                  </label>
                  <div className="mt-1.5 inline-flex rounded-full border border-amber-200/15 bg-white/[0.03] p-1">
                    <button
                      type="button"
                      onClick={() => setFormTab('designation')}
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                        formTab === 'designation'
                          ? 'bg-amber-400 text-[#111111]'
                          : 'text-white/65 hover:text-white'
                      }`}
                    >
                      Individual
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormTab('faction')}
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                        formTab === 'faction'
                          ? 'bg-amber-400 text-[#111111]'
                          : 'text-white/65 hover:text-white'
                      }`}
                    >
                      Faction
                    </button>
                  </div>
                </div>
              ) : null}

              {/* Designation Number + Live Duplicate Checker */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cdrp-form-no"
                    className="block text-[11px] font-semibold tracking-wider text-white/55 uppercase"
                  >
                    Designation No. *
                  </label>
                  <input
                    id="cdrp-form-no"
                    type="text"
                    required
                    autoComplete="off"
                    value={formNo}
                    onChange={(e) => setFormNo(e.target.value)}
                    placeholder="D-4160 or 4160"
                    className={`mt-1.5 w-full rounded-xl border bg-white/[0.04] px-3.5 py-2 text-xs text-white placeholder:text-white/35 focus:outline-none ${
                      duplicateMatch
                        ? 'border-red-400/70 focus:border-red-400'
                        : normalizedFormNo
                          ? 'border-emerald-400/50 focus:border-emerald-400'
                          : 'border-white/15 focus:border-amber-400/60'
                    }`}
                  />
                  {normalizedFormNo ? (
                    duplicateMatch ? (
                      <div className="mt-1.5 flex items-start gap-1.5 text-[11px] text-red-300">
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          {normalizedFormNo} already exists ({duplicateMatch.user} ·{' '}
                          {duplicateMatch.type})
                        </span>
                      </div>
                    ) : (
                      <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{normalizedFormNo} is available</span>
                      </div>
                    )
                  ) : null}
                </div>

                <div ref={formTypeRef} className="relative">
                  <span className="block text-[11px] font-semibold tracking-wider text-white/55 uppercase">
                    Classification
                  </span>
                  <button
                    id="cdrp-form-type"
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={formTypeOpen}
                    onClick={() => setFormTypeOpen((v) => !v)}
                    className="mt-1.5 flex w-full items-center justify-between gap-2 rounded-xl border border-amber-300/30 bg-[#1b150c] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-amber-300/60 focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:outline-none"
                  >
                    <span>{formType}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 shrink-0 text-amber-300 transition-transform duration-200 ${
                        formTypeOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {formTypeOpen ? (
                    <div
                      role="listbox"
                      aria-label="Select TYPE classification"
                      className="absolute right-0 left-0 z-40 mt-1.5 overflow-hidden rounded-2xl border border-amber-200/20 bg-[#140f08]/98 p-1.5 shadow-2xl backdrop-blur-xl"
                    >
                      {RECORD_TYPES.map((t) => {
                        const selected = formType === t;
                        return (
                          <button
                            key={t}
                            type="button"
                            role="option"
                            aria-selected={selected}
                            onClick={() => {
                              setFormType(t);
                              setFormTypeOpen(false);
                            }}
                            className={`block w-full rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                              selected
                                ? 'bg-amber-400 font-semibold text-[#111111]'
                                : 'text-white/80 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              </div>

              {/* Username (+ optional Faction) */}
              <div className={`grid grid-cols-1 gap-4 ${formTab === 'faction' ? 'sm:grid-cols-2' : ''}`}>
                <div>
                  <label
                    htmlFor="cdrp-form-user"
                    className="block text-[11px] font-semibold tracking-wider text-white/55 uppercase"
                  >
                    Username *
                  </label>
                  <input
                    id="cdrp-form-user"
                    type="text"
                    required
                    autoComplete="off"
                    value={formUser}
                    onChange={(e) => setFormUser(e.target.value)}
                    placeholder="Roblox username"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs text-white placeholder:text-white/35 focus:border-amber-400/60 focus:outline-none"
                  />
                  {existingUserMatch ? (
                    <div className="mt-1 text-[11px] text-amber-300/80">
                      Note: {existingUserMatch.user} also holds {existingUserMatch.designation}.
                    </div>
                  ) : null}
                </div>

                {formTab === 'faction' ? (
                  <div>
                    <label
                      htmlFor="cdrp-form-faction"
                      className="block text-[11px] font-semibold tracking-wider text-white/55 uppercase"
                    >
                      Faction
                    </label>
                    <input
                      id="cdrp-form-faction"
                      type="text"
                      autoComplete="off"
                      value={formFaction}
                      onChange={(e) => setFormFaction(e.target.value)}
                      placeholder="TSB, TBB, TPR (comma for multiple)"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs text-white placeholder:text-white/35 focus:border-amber-400/60 focus:outline-none"
                    />
                    {formFaction.trim() ? (
                      <div className="mt-1 text-[11px] text-emerald-300/85">
                        Saved as: {normalizeFactionInput(formFaction)}
                      </div>
                    ) : null}
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {KNOWN_FACTIONS.map((f) => {
                        const currentList = normalizeFactionInput(formFaction)
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean);
                        const active = currentList.includes(f.canonical);
                        return (
                          <button
                            key={f.abbr}
                            type="button"
                            onClick={() => {
                              const next = active
                                ? currentList.filter((x) => x !== f.canonical)
                                : [...currentList, f.canonical];
                              setFormFaction(next.join(', '));
                            }}
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold transition-colors ${
                              active
                                ? 'border-amber-300/70 bg-amber-400/20 text-amber-200'
                                : 'border-white/15 bg-white/[0.03] text-white/55 hover:text-white'
                            }`}
                          >
                            {f.abbr}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Changes */}
              <div>
                <label
                  htmlFor="cdrp-form-changes"
                  className="block text-[11px] font-semibold tracking-wider text-white/55 uppercase"
                >
                  Changes (Optional)
                </label>
                <input
                  id="cdrp-form-changes"
                  type="text"
                  value={formChanges}
                  onChange={(e) => setFormChanges(e.target.value)}
                  placeholder="e.g. Type-III -> Type-II (22/12/26)"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs text-white placeholder:text-white/35 focus:border-amber-400/60 focus:outline-none"
                />
              </div>

              {/* Notes */}
              <div>
                <label
                  htmlFor="cdrp-form-notes"
                  className="block text-[11px] font-semibold tracking-wider text-white/55 uppercase"
                >
                  Notes (Optional)
                </label>
                <textarea
                  id="cdrp-form-notes"
                  rows={2}
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder="e.g. Promoted via TSEM, legacy number, etc."
                  className="mt-1.5 w-full resize-none rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs text-white placeholder:text-white/35 focus:border-amber-400/60 focus:outline-none"
                />
              </div>

              {formError ? (
                <div className="rounded-xl border border-red-400/35 bg-red-500/10 px-3.5 py-2 text-xs text-red-200">
                  {formError}
                </div>
              ) : null}

              <div className="flex items-center justify-end gap-2.5 border-t border-white/10 pt-4">
                <button
                  type="button"
                  disabled={formSaving}
                  onClick={() => setRecordModalOpen(false)}
                  className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white/75 hover:bg-white/10 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={formSaving || Boolean(duplicateMatch)}
                  className="rounded-full bg-amber-400 px-5 py-2 text-xs font-semibold text-[#111111] transition-colors hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {formSaving
                    ? 'Saving…'
                    : editingRecord
                      ? 'Save Changes'
                      : 'Insert Record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {/* DELETE CONFIRMATION MODAL */}
      {deletingRecord ? (
        <div
          data-cms-ui="true"
          className="fixed inset-0 z-[180] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => !deleteSaving && setDeletingRecord(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-sm rounded-2xl border border-red-400/30 bg-[#140c0c] p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold text-white">Delete Class-D Record?</h3>
            <p className="mt-2 text-xs leading-relaxed text-white/70">
              Remove{' '}
              <strong className="text-amber-200">{deletingRecord.designation || 'N/A'}</strong>{' '}
              assigned to <strong className="text-white">{deletingRecord.user}</strong> from the
              live registry?
            </p>
            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={deleteSaving}
                onClick={() => setDeletingRecord(null)}
                className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white/75 hover:bg-white/10 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleteSaving}
                onClick={handleConfirmDelete}
                className="rounded-full bg-red-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-400 disabled:opacity-50"
              >
                {deleteSaving ? 'Deleting…' : 'Delete Record'}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* OFFICIAL CDRP SIGNATORIES (3x3 CALLIGRAPHIC PLAQUE) */}
      <footer className="mx-auto max-w-[1400px] border-t border-amber-200/10 px-6 py-20 sm:px-12">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white">Signatories</h2>
          <p className="mt-2 text-xs text-white/50">
            CDRP Operating Manual (CDRP-OM-01) · Public Release
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl gap-x-10 gap-y-12 text-center sm:grid-cols-3">
          {CDRP_SIGNATORIES.map((s) => (
            <div key={`${s.sig}-${s.title}`}>
              <p style={{ fontFamily: s.font }} className="text-3xl text-white/95">
                {s.sig}
              </p>
              <div className="mx-auto mt-2 h-px w-48 bg-white/25" />
              {s.handle !== 'Classified' ? (
                <p translate="no" className="mt-2 text-xs font-medium text-white/75">
                  {s.handle}
                </p>
              ) : null}
              <p className="mt-1 text-[11px] tracking-wider text-amber-200/65">{s.title}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            href="https://discord.gg/dQbUyH5zay"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-amber-300 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            Join CDRP Discord
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}
