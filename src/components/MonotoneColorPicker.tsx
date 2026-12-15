import { useEffect, useRef, useState } from 'react';
import { Pipette } from 'lucide-react';

interface EyeDropperCtor {
  new (): { open: () => Promise<{ sRGBHex: string }> };
}

interface MonotoneColorPickerProps {
  label: string;
  value: string;
  allowTransparent?: boolean;
  quickSwatches?: string[];
  onChange: (value: string) => void;
}

const DEFAULT_SWATCHES = [
  '#ffffff',
  '#e5e5e5',
  '#a1a1aa',
  '#18181b',
  '#0a0a0b',
  '#f87171',
  '#fbbf24',
  '#34d399',
  '#60a5fa',
  '#c4b5fd',
];

export function MonotoneColorPicker({
  label,
  value,
  allowTransparent = false,
  quickSwatches = [],
  onChange,
}: MonotoneColorPickerProps) {
  const [open, setOpen] = useState(false);
  const [hexDraft, setHexDraft] = useState(value || 'transparent');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHexDraft(value || (allowTransparent ? 'transparent' : '#ffffff'));
  }, [allowTransparent, value]);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, []);

  const isTransparent = !value || value === 'transparent' || value === 'none';
  const swatches = Array.from(
    new Set([...quickSwatches.filter((c) => c.startsWith('#')), ...DEFAULT_SWATCHES])
  ).slice(0, 12);

  const pickWithEyeDropper = async () => {
    const Ctor = (window as unknown as { EyeDropper?: EyeDropperCtor }).EyeDropper;
    if (!Ctor) return;
    try {
      const dropper = new Ctor();
      const res = await dropper.open();
      if (res?.sRGBHex) {
        onChange(res.sRGBHex);
        setHexDraft(res.sRGBHex);
      }
    } catch {
      // User cancelled eyedropper
    }
  };

  const hasEyeDropper =
    typeof window !== 'undefined' &&
    Boolean((window as unknown as { EyeDropper?: EyeDropperCtor }).EyeDropper);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full flex-col items-center gap-1.5 rounded-xl border border-white/[0.06] bg-[#1c1c1f] p-2 transition hover:border-white/20"
      >
        <span className="text-[10px] text-white/55">{label}</span>
        <span
          className="h-5 w-full rounded-md border border-white/15"
          style={
            isTransparent
              ? {
                  backgroundImage:
                    'linear-gradient(45deg, #2a2a2e 25%, transparent 25%), linear-gradient(-45deg, #2a2a2e 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #2a2a2e 75%), linear-gradient(-45deg, transparent 75%, #2a2a2e 75%)',
                  backgroundSize: '8px 8px',
                  backgroundPosition: '0 0, 0 4px, 4px -4px, -4px 0px',
                  backgroundColor: '#141416',
                }
              : { backgroundColor: value }
          }
        />
      </button>

      {open ? (
        <div className="absolute right-0 bottom-full z-[170] mb-2 w-56 rounded-2xl border border-white/12 bg-[#161619] p-3 shadow-2xl">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-white/85">{label}</span>
            <div className="flex items-center gap-1">
              {allowTransparent ? (
                <button
                  type="button"
                  onClick={() => {
                    onChange('transparent');
                    setHexDraft('transparent');
                  }}
                  title="Set Transparent"
                  className={`rounded-lg border px-2 py-1 text-[10px] font-medium ${
                    isTransparent
                      ? 'border-white bg-[#efefef] text-[#0b0b0c]'
                      : 'border-white/12 bg-[#1e1e22] text-white/75 hover:text-white'
                  }`}
                >
                  None
                </button>
              ) : null}
              {hasEyeDropper ? (
                <button
                  type="button"
                  onClick={() => void pickWithEyeDropper()}
                  title="Eyedropper (Pick color from page)"
                  className="rounded-lg border border-white/12 bg-[#1e1e22] p-1.5 text-white/80 hover:bg-white/15 hover:text-white"
                >
                  <Pipette className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          <div className="mt-2.5 grid grid-cols-6 gap-1.5">
            {swatches.map((hex) => (
              <button
                key={hex}
                type="button"
                onClick={() => {
                  onChange(hex);
                  setHexDraft(hex);
                }}
                style={{ backgroundColor: hex }}
                className={`h-6 w-full rounded-md border transition hover:scale-105 ${
                  value?.toLowerCase() === hex.toLowerCase()
                    ? 'border-white ring-1 ring-white'
                    : 'border-white/15'
                }`}
              />
            ))}
          </div>

          <div className="mt-3 flex items-center gap-2">
            <input
              type="color"
              value={value?.startsWith('#') && value.length === 7 ? value : '#ffffff'}
              onChange={(e) => {
                onChange(e.target.value);
                setHexDraft(e.target.value);
              }}
              className="h-7 w-9 shrink-0 cursor-pointer rounded border border-white/15 bg-transparent"
            />
            <input
              type="text"
              value={hexDraft}
              onChange={(e) => {
                setHexDraft(e.target.value);
                if (
                  e.target.value === 'transparent' ||
                  /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(e.target.value)
                ) {
                  onChange(e.target.value);
                }
              }}
              placeholder="#ffffff or transparent"
              className="w-full rounded-full border border-white/10 bg-[#1e1e22] px-3 py-1 font-mono text-[11px] text-white outline-none focus:border-white/30"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
