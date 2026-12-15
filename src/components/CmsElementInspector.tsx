import { useState } from 'react';
import {
  AlignCenter,
  AlignCenterHorizontal,
  AlignCenterVertical,
  AlignEndHorizontal,
  AlignEndVertical,
  AlignLeft,
  AlignRight,
  AlignStartHorizontal,
  AlignStartVertical,
  Copy,
  Layers,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { CmsCanvasElement, CmsTextboxStylePreset } from '../types/cms';
import { THEME_PRESETS, getPageTheme } from '../lib/pageThemes';
import { mirrorExternalImageUrl, uploadCmsImage } from '../lib/cmsStore';
import { ensureGoogleFontLoaded } from '../lib/googleFonts';
import { MonotoneSelect } from './MonotoneSelect';
import { MonotoneColorPicker } from './MonotoneColorPicker';

const TEXTBOX_PRESETS: Array<{ id: CmsTextboxStylePreset; label: string }> = [
  { id: 'vertical-bar', label: 'Left Vertical Bar' },
  { id: 'divider-ledger', label: 'Top Divider Rule' },
  { id: 'editorial-quote', label: 'Editorial Quote' },
  { id: 'nordic-stone', label: 'Nordic Runestone' },
  { id: 'classified', label: 'Classified Redacted' },
  { id: 'tactical', label: 'Tactical Briefing' },
  { id: 'glass-panel', label: 'Frosted Glass' },
  { id: 'borderless', label: 'Clean Borderless' },
];

const FONT_OPTIONS = [
  { value: 'auto', label: 'Auto (Match Page)' },
  { value: "'Plus Jakarta Sans', sans-serif", label: 'Plus Jakarta Sans' },
  { value: "'Cinzel', serif", label: 'Cinzel (Nordic Carved)' },
  { value: "'Cormorant Garamond', Georgia, serif", label: 'Cormorant Garamond' },
  { value: "'Chakra Petch', sans-serif", label: 'Chakra Petch (Tactical)' },
  { value: "Georgia, 'Times New Roman', serif", label: 'Georgia (Legal Serif)' },
  { value: "'JetBrains Mono', monospace", label: 'JetBrains Mono' },
];

const BORDER_STYLE_OPTIONS = [
  { value: 'solid', label: 'Solid' },
  { value: 'dashed', label: 'Dashed' },
  { value: 'dotted', label: 'Dotted' },
  { value: 'none', label: 'None' },
];

const SHADOW_OPTIONS = [
  { value: 'none', label: 'No Shadow' },
  { value: 'subtle', label: 'Subtle Shadow' },
  { value: 'deep', label: 'Deep Shadow' },
];

interface CmsElementInspectorProps {
  route: string;
  element: CmsCanvasElement;
  onChange: (patch: Partial<CmsCanvasElement>) => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onClose: () => void;
}

export function CmsElementInspector({
  route,
  element,
  onChange,
  onDuplicate,
  onDelete,
  onClose,
}: CmsElementInspectorProps) {
  const [uploading, setUploading] = useState(false);
  const [customFontInput, setCustomFontInput] = useState('');
  const activeTheme = getPageTheme(route, element.themeOverride);

  const themeOptions = [
    { value: 'auto', label: `Auto (${getPageTheme(route).label})` },
    ...Object.values(THEME_PRESETS).map((tp) => ({ value: tp.id, label: tp.label })),
  ];

  const pageSwatches = [
    activeTheme.accent,
    activeTheme.text,
    activeTheme.surface,
    activeTheme.bg,
  ];

  const alignHorizontal = (mode: 'left' | 'center' | 'right') => {
    const vw = window.innerWidth;
    const containerMax = Math.min(vw, 1280);
    const margin = Math.max(24, Math.round((vw - containerMax) / 2));
    if (mode === 'left') onChange({ x: margin });
    if (mode === 'center') onChange({ x: Math.max(0, Math.round((vw - element.width) / 2)) });
    if (mode === 'right') onChange({ x: Math.max(0, vw - margin - element.width) });
  };

  const alignVertical = (mode: 'top' | 'middle' | 'bottom') => {
    const sy = window.scrollY;
    const vh = window.innerHeight;
    if (mode === 'top') onChange({ y: Math.round(sy + 96) });
    if (mode === 'middle') onChange({ y: Math.round(sy + (vh - element.height) / 2) });
    if (mode === 'bottom') onChange({ y: Math.round(sy + vh - element.height - 96) });
  };

  return (
    <aside
      data-cms-ui="true"
      className="fixed top-20 right-4 bottom-20 z-[115] flex w-80 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214]/95 text-white shadow-2xl backdrop-blur-xl"
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3.5">
        <div>
          <div className="text-xs font-semibold text-white">
            {element.kind === 'image'
              ? 'Image Container'
              : element.kind === 'divider'
                ? 'Divider'
                : 'Text Box'}{' '}
            Inspector
          </div>
          <div className="font-mono text-[10px] text-[#75757d]">
            {element.x}, {element.y} · {element.width}×{element.height}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onDuplicate}
            title="Duplicate"
            className="rounded-lg p-1.5 text-white/55 hover:bg-white/10 hover:text-white"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onDelete}
            title="Delete"
            className="rounded-lg p-1.5 text-white/55 hover:bg-white/10 hover:text-white"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-white/55 hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto p-4 text-xs">
        {/* Divider, Image Upload, or Textbox Style Presets */}
        {element.kind === 'divider' ? (
          <div className="space-y-3">
            <div className="text-[10px] font-semibold tracking-wider text-white/45 uppercase">
              Divider Line
            </div>
            <div className="flex gap-1.5">
              {(['horizontal', 'vertical'] as const).map((orient) => (
                <button
                  key={orient}
                  type="button"
                  onClick={() => {
                    const swapping = (element.dividerOrientation ?? 'horizontal') !== orient;
                    onChange({
                      dividerOrientation: orient,
                      ...(swapping
                        ? {
                            width: orient === 'vertical' ? 24 : Math.max(240, element.height),
                            height: orient === 'vertical' ? Math.max(180, element.width) : 24,
                          }
                        : {}),
                    });
                  }}
                  className={`flex-1 rounded-full py-1.5 text-[11px] font-medium capitalize ${
                    (element.dividerOrientation ?? 'horizontal') === orient
                      ? 'bg-[#efefef] text-[#0b0b0c]'
                      : 'border border-white/[0.08] bg-[#1e1e22] text-white/75'
                  }`}
                >
                  {orient}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <label className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#1c1c1f] px-3 py-1.5">
                <span className="text-[11px] text-white/50">Thickness</span>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={element.dividerThickness ?? 1}
                  onChange={(e) => onChange({ dividerThickness: Math.max(1, Number(e.target.value) || 1) })}
                  className="w-12 bg-transparent text-right font-mono text-xs text-white outline-none"
                />
              </label>
              <MonotoneSelect
                value={element.borderStyle === 'none' ? 'solid' : (element.borderStyle ?? 'solid')}
                options={BORDER_STYLE_OPTIONS.filter((o) => o.value !== 'none')}
                onChange={(val) =>
                  onChange({ borderStyle: val as CmsCanvasElement['borderStyle'] })
                }
              />
            </div>
            <MonotoneColorPicker
              label="Divider Color"
              value={element.borderColor || activeTheme.accent}
              quickSwatches={pageSwatches}
              onChange={(c) => onChange({ borderColor: c })}
            />
          </div>
        ) : element.kind === 'image' ? (
          <div className="space-y-2.5">
            <div className="text-[10px] font-semibold tracking-wider text-white/45 uppercase">
              Image Source
            </div>
            <label className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#efefef] py-2 font-semibold text-[#0b0b0c] hover:bg-white">
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              {uploading ? 'Uploading...' : 'Upload Image'}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  setUploading(true);
                  try {
                    const url = await uploadCmsImage(f, route);
                    onChange({ imageUrl: url });
                  } finally {
                    setUploading(false);
                  }
                }}
              />
            </label>
            <input
              type="text"
              value={element.imageUrl || ''}
              onChange={(e) => onChange({ imageUrl: e.target.value })}
              onBlur={async (e) => {
                const raw = e.target.value.trim();
                if (!raw || !/^https?:\/\//i.test(raw)) return;
                setUploading(true);
                try {
                  const res = await mirrorExternalImageUrl(raw, route);
                  if (res.mirrored) onChange({ imageUrl: res.url });
                } finally {
                  setUploading(false);
                }
              }}
              placeholder="Paste image URL (auto-saves to Supabase)..."
              className="w-full rounded-full border border-white/[0.08] bg-[#1e1e22] px-3.5 py-2 text-xs text-white outline-none"
            />
            <div className="flex gap-1.5">
              {(['cover', 'contain'] as const).map((fit) => (
                <button
                  key={fit}
                  type="button"
                  onClick={() => onChange({ objectFit: fit })}
                  className={`flex-1 rounded-full py-1.5 text-[11px] font-medium capitalize ${
                    (element.objectFit ?? 'cover') === fit
                      ? 'bg-[#efefef] text-[#0b0b0c]'
                      : 'border border-white/[0.08] bg-[#1e1e22] text-white/75'
                  }`}
                >
                  {fit}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="text-[10px] font-semibold tracking-wider text-white/45 uppercase">
              Site-416 Style Preset
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {TEXTBOX_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    const presetPatches: Record<CmsTextboxStylePreset, Partial<CmsCanvasElement>> = {
                      'vertical-bar': {
                        bgColor: 'transparent',
                        borderWidth: 0,
                        borderStyle: 'none',
                        borderRadius: 0,
                        leftBarWidth: 2,
                        leftBarColor: activeTheme.accent,
                        padding: 18,
                        backdropBlur: 0,
                        shadow: 'none',
                      },
                      'divider-ledger': {
                        bgColor: 'transparent',
                        borderWidth: 1,
                        borderStyle: 'solid',
                        borderRadius: 0,
                        leftBarWidth: 0,
                        padding: 16,
                        backdropBlur: 0,
                        shadow: 'none',
                      },
                      'editorial-quote': {
                        bgColor: 'transparent',
                        borderWidth: 0,
                        borderStyle: 'none',
                        borderRadius: 0,
                        leftBarWidth: 2,
                        leftBarColor: activeTheme.accent,
                        padding: 18,
                        backdropBlur: 0,
                        shadow: 'none',
                      },
                      'nordic-stone': {
                        bgColor: activeTheme.surface,
                        borderWidth: 1,
                        borderStyle: 'solid',
                        borderRadius: 0,
                        leftBarWidth: 0,
                        padding: 20,
                        backdropBlur: 0,
                        shadow: 'subtle',
                      },
                      classified: {
                        bgColor: '#09090b',
                        borderWidth: 1,
                        borderStyle: 'dashed',
                        borderRadius: 0,
                        leftBarWidth: 3,
                        leftBarColor: '#dc2626',
                        padding: 18,
                        backdropBlur: 0,
                        shadow: 'none',
                      },
                      tactical: {
                        bgColor: activeTheme.surface,
                        borderWidth: 1,
                        borderStyle: 'solid',
                        borderRadius: 2,
                        leftBarWidth: 3,
                        leftBarColor: activeTheme.accent,
                        padding: 18,
                        backdropBlur: 0,
                        shadow: 'none',
                      },
                      'glass-panel': {
                        bgColor: activeTheme.isLight
                          ? 'rgba(255,255,255,0.75)'
                          : 'rgba(18,18,22,0.75)',
                        borderWidth: 1,
                        borderStyle: 'solid',
                        borderRadius: 16,
                        leftBarWidth: 0,
                        padding: 20,
                        backdropBlur: 14,
                        shadow: 'subtle',
                      },
                      borderless: {
                        bgColor: 'transparent',
                        borderWidth: 0,
                        borderStyle: 'none',
                        borderRadius: 0,
                        leftBarWidth: 0,
                        padding: 10,
                        backdropBlur: 0,
                        shadow: 'none',
                      },
                    };
                    onChange({ preset: p.id, ...presetPatches[p.id] });
                  }}
                  className={`rounded-xl border px-2.5 py-2 text-left text-[11px] font-medium transition ${
                    element.preset === p.id
                      ? 'border-white bg-[#efefef] text-[#0b0b0c]'
                      : 'border-white/[0.08] bg-[#1a1a1d] text-white/75 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Smart Page Theme Palette (Custom MonotoneSelect) */}
        <div className="space-y-2">
          <div className="text-[10px] font-semibold tracking-wider text-white/45 uppercase">
            Page Theme Palette
          </div>
          <MonotoneSelect
            value={element.themeOverride || 'auto'}
            options={themeOptions}
            onChange={(val) => onChange({ themeOverride: val })}
          />
        </div>

        {/* Adobe-Style Alignment Bar */}
        <div className="space-y-2 border-t border-white/[0.08] pt-4">
          <div className="text-[10px] font-semibold tracking-wider text-white/45 uppercase">
            Align on Page
          </div>
          <div className="grid grid-cols-6 gap-1 rounded-xl border border-white/[0.06] bg-[#1a1a1d] p-1">
            <button
              type="button"
              onClick={() => alignHorizontal('left')}
              title="Align Left"
              className="flex items-center justify-center rounded-lg py-1.5 text-white/70 hover:bg-white/10 hover:text-white"
            >
              <AlignStartVertical className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => alignHorizontal('center')}
              title="Align Horizontal Center"
              className="flex items-center justify-center rounded-lg py-1.5 text-white/70 hover:bg-white/10 hover:text-white"
            >
              <AlignCenterVertical className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => alignHorizontal('right')}
              title="Align Right"
              className="flex items-center justify-center rounded-lg py-1.5 text-white/70 hover:bg-white/10 hover:text-white"
            >
              <AlignEndVertical className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => alignVertical('top')}
              title="Align Top of View"
              className="flex items-center justify-center rounded-lg py-1.5 text-white/70 hover:bg-white/10 hover:text-white"
            >
              <AlignStartHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => alignVertical('middle')}
              title="Align Vertical Center"
              className="flex items-center justify-center rounded-lg py-1.5 text-white/70 hover:bg-white/10 hover:text-white"
            >
              <AlignCenterHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => alignVertical('bottom')}
              title="Align Bottom of View"
              className="flex items-center justify-center rounded-lg py-1.5 text-white/70 hover:bg-white/10 hover:text-white"
            >
              <AlignEndHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Position, Size & Layering */}
        <div className="space-y-2.5 border-t border-white/[0.08] pt-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-wider text-white/45 uppercase">
              Position &amp; Layering
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-white/60">
              <Layers className="h-3 w-3" aria-hidden="true" /> z-{element.zIndex}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ['X', 'x'],
                ['Y', 'y'],
                ['Width', 'width'],
                ['Height', 'height'],
              ] as const
            ).map(([label, key]) => (
              <label
                key={key}
                className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#1c1c1f] px-3 py-1.5"
              >
                <span className="text-[11px] text-white/50">{label}</span>
                <input
                  type="number"
                  value={element[key]}
                  onChange={(e) => onChange({ [key]: Number(e.target.value) || 0 })}
                  className="w-16 bg-transparent text-right font-mono text-xs text-white outline-none"
                />
              </label>
            ))}
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            <button
              type="button"
              onClick={() => onChange({ zIndex: 1 })}
              className="rounded-lg border border-white/[0.08] bg-[#1c1c1f] py-1 text-[10px] text-white/75 hover:bg-white/10"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => onChange({ zIndex: Math.max(1, element.zIndex - 1) })}
              className="rounded-lg border border-white/[0.08] bg-[#1c1c1f] py-1 text-[10px] text-white/75 hover:bg-white/10"
            >
              -1
            </button>
            <button
              type="button"
              onClick={() => onChange({ zIndex: element.zIndex + 1 })}
              className="rounded-lg border border-white/[0.08] bg-[#1c1c1f] py-1 text-[10px] text-white/75 hover:bg-white/10"
            >
              +1
            </button>
            <button
              type="button"
              onClick={() => onChange({ zIndex: 50 })}
              className="rounded-lg border border-white/[0.08] bg-[#1c1c1f] py-1 text-[10px] text-white/75 hover:bg-white/10"
            >
              Front
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <label className="space-y-1">
              <span className="text-[10px] text-white/50">Opacity ({element.opacity}%)</span>
              <input
                type="range"
                min={10}
                max={100}
                value={element.opacity}
                onChange={(e) => onChange({ opacity: Number(e.target.value) })}
                className="w-full accent-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] text-white/50">Rotate ({element.rotation}°)</span>
              <input
                type="range"
                min={-45}
                max={45}
                value={element.rotation}
                onChange={(e) => onChange({ rotation: Number(e.target.value) })}
                className="w-full accent-white"
              />
            </label>
          </div>
        </div>

        {/* Border, Stroke & Custom Color Pickers (with Transparent + Eyedropper) */}
        <div className="space-y-2.5 border-t border-white/[0.08] pt-4">
          <div className="text-[10px] font-semibold tracking-wider text-white/45 uppercase">
            Border, Stroke &amp; Surface
          </div>
          <div className="grid grid-cols-2 gap-2">
            <label className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#1c1c1f] px-3 py-1.5">
              <span className="text-[11px] text-white/50">Stroke</span>
              <input
                type="number"
                min={0}
                max={12}
                value={element.borderWidth ?? 0}
                onChange={(e) =>
                  onChange({
                    borderWidth: Number(e.target.value) || 0,
                    borderStyle:
                      element.borderStyle === 'none' ? 'solid' : element.borderStyle ?? 'solid',
                  })
                }
                className="w-12 bg-transparent text-right font-mono text-xs text-white outline-none"
              />
            </label>
            <MonotoneSelect
              value={element.borderStyle ?? 'solid'}
              options={BORDER_STYLE_OPTIONS}
              onChange={(val) =>
                onChange({ borderStyle: val as CmsCanvasElement['borderStyle'] })
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <label className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#1c1c1f] px-3 py-1.5">
              <span className="text-[11px] text-white/50">Radius</span>
              <input
                type="number"
                min={0}
                max={40}
                value={element.borderRadius ?? 0}
                onChange={(e) => onChange({ borderRadius: Number(e.target.value) || 0 })}
                className="w-12 bg-transparent text-right font-mono text-xs text-white outline-none"
              />
            </label>
            <label className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#1c1c1f] px-3 py-1.5">
              <span className="text-[11px] text-white/50">Left Bar</span>
              <input
                type="number"
                min={0}
                max={12}
                value={element.leftBarWidth ?? 0}
                onChange={(e) => onChange({ leftBarWidth: Number(e.target.value) || 0 })}
                className="w-12 bg-transparent text-right font-mono text-xs text-white outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <MonotoneColorPicker
              label="Stroke"
              value={element.borderColor || activeTheme.accent}
              quickSwatches={pageSwatches}
              onChange={(c) => onChange({ borderColor: c })}
            />
            <MonotoneColorPicker
              label="Bar"
              value={element.leftBarColor || activeTheme.accent}
              quickSwatches={pageSwatches}
              onChange={(c) => onChange({ leftBarColor: c })}
            />
            <MonotoneColorPicker
              label="Fill"
              value={element.bgColor ?? 'transparent'}
              allowTransparent
              quickSwatches={pageSwatches}
              onChange={(c) => onChange({ bgColor: c })}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <label className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#1c1c1f] px-3 py-1.5">
              <span className="text-[11px] text-white/50">Padding</span>
              <input
                type="number"
                min={0}
                max={48}
                value={element.padding ?? 16}
                onChange={(e) => onChange({ padding: Number(e.target.value) || 0 })}
                className="w-12 bg-transparent text-right font-mono text-xs text-white outline-none"
              />
            </label>
            <MonotoneSelect
              value={element.shadow ?? 'none'}
              options={SHADOW_OPTIONS}
              onChange={(val) => onChange({ shadow: val as CmsCanvasElement['shadow'] })}
            />
          </div>
        </div>

        {/* Typography (Text Box only) */}
        {element.kind === 'textbox' ? (
          <div className="space-y-2.5 border-t border-white/[0.08] pt-4">
            <div className="text-[10px] font-semibold tracking-wider text-white/45 uppercase">
              Typography
            </div>
            <MonotoneSelect
              value={
                FONT_OPTIONS.some((f) => f.value === (element.fontFamily || 'auto'))
                  ? (element.fontFamily || 'auto')
                  : 'auto'
              }
              options={FONT_OPTIONS}
              onChange={(val) => onChange({ fontFamily: val })}
            />
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={customFontInput}
                onChange={(e) => setCustomFontInput(e.target.value)}
                placeholder="Google Font name or URL..."
                className="min-w-0 flex-1 rounded-full border border-white/[0.08] bg-[#1e1e22] px-3 py-1.5 text-[11px] text-white outline-none focus:border-white/25"
              />
              <button
                type="button"
                onClick={() => {
                  const cssFamily = ensureGoogleFontLoaded(customFontInput);
                  if (cssFamily) {
                    onChange({ fontFamily: cssFamily });
                    setCustomFontInput('');
                  }
                }}
                className="shrink-0 rounded-full bg-[#efefef] px-3 py-1.5 text-[11px] font-semibold text-[#0b0b0c] hover:bg-white"
              >
                Load
              </button>
            </div>
            <div className="flex items-center gap-2">
              <label className="flex flex-1 items-center justify-between rounded-xl border border-white/[0.06] bg-[#1c1c1f] px-3 py-1.5">
                <span className="text-[11px] text-white/50">Size</span>
                <input
                  type="number"
                  min={11}
                  max={48}
                  value={element.fontSize ?? 15}
                  onChange={(e) => onChange({ fontSize: Number(e.target.value) || 15 })}
                  className="w-12 bg-transparent text-right font-mono text-xs text-white outline-none"
                />
              </label>
              <div className="flex gap-1 rounded-xl border border-white/[0.06] bg-[#1c1c1f] p-1">
                {(
                  [
                    ['left', AlignLeft],
                    ['center', AlignCenter],
                    ['right', AlignRight],
                  ] as const
                ).map(([align, Icon]) => (
                  <button
                    key={align}
                    type="button"
                    onClick={() => onChange({ textAlign: align })}
                    className={`rounded-lg p-1.5 ${
                      (element.textAlign ?? 'left') === align
                        ? 'bg-[#efefef] text-[#0b0b0c]'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </aside>
  );
}
