import { useRef, useState, type CSSProperties } from 'react';
import { Copy, GripHorizontal, Image as ImageIcon } from 'lucide-react';
import type { CmsCanvasElement } from '../types/cms';
import { getPageTheme } from '../lib/pageThemes';

const NOTCH_CLIP =
  'polygon(10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px), 0 10px)';

const SNAP_THRESHOLD = 10;

interface CmsCanvasOverlayProps {
  route: string;
  elements: CmsCanvasElement[];
  editMode: boolean;
  snapEnabled: boolean;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onChange: (id: string, patch: Partial<CmsCanvasElement>, recordHistory?: boolean) => void;
  onDuplicate: (el: CmsCanvasElement) => void;
  onDragStart: () => void;
  onDragEnd: () => void;
}

export function CmsCanvasOverlay({
  route,
  elements,
  editMode,
  snapEnabled,
  selectedId,
  onSelect,
  onChange,
  onDuplicate,
  onDragStart,
  onDragEnd,
}: CmsCanvasOverlayProps) {
  const [guides, setGuides] = useState<{ v: number[]; h: number[] }>({ v: [], h: [] });

  const dragState = useRef<{
    mode: 'move' | 'resize';
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    origW: number;
    origH: number;
  } | null>(null);

  const startPointer = (
    e: React.PointerEvent,
    el: CmsCanvasElement,
    mode: 'move' | 'resize'
  ) => {
    if (!editMode) return;
    e.preventDefault();
    e.stopPropagation();
    onSelect(el.id);
    onDragStart();

    dragState.current = {
      mode,
      id: el.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: el.x,
      origY: el.y,
      origW: el.width,
      origH: el.height,
    };

    const others = elements.filter((o) => o.id !== el.id);
    const vw = window.innerWidth;
    const pageCenterX = Math.round(vw / 2);
    const containerHalf = Math.min(vw - 48, 1280) / 2;
    const containerLeft = Math.round(pageCenterX - containerHalf);
    const containerRight = Math.round(pageCenterX + containerHalf);

    // Also collect visible coded section & image edges as snap targets (Adobe Smart Guides!)
    const domXTargets: number[] = [pageCenterX, containerLeft, containerRight];
    const domYTargets: number[] = [];
    document
      .querySelectorAll<HTMLElement>('[data-cms-sec-key], img[data-cms-img-key]')
      .forEach((node) => {
        const r = node.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return;
        const absTop = Math.round(r.top + window.scrollY);
        const absBottom = Math.round(r.bottom + window.scrollY);
        domYTargets.push(absTop, absBottom);
        if (node.tagName === 'IMG') {
          domXTargets.push(
            Math.round(r.left),
            Math.round(r.left + r.width / 2),
            Math.round(r.right)
          );
        }
      });

    const onMove = (ev: PointerEvent) => {
      const st = dragState.current;
      if (!st) return;
      const dx = ev.clientX - st.startX;
      const dy = ev.clientY - st.startY;

      if (st.mode === 'move') {
        let nx = Math.max(0, Math.round(st.origX + dx));
        let ny = Math.max(0, Math.round(st.origY + dy));
        const w = st.origW;
        const h = st.origH;

        const vLines: number[] = [];
        const hLines: number[] = [];

        // Snap active unless toggled OFF or user holds Alt (Adobe shortcut)
        if (snapEnabled && !ev.altKey) {
          const xTargets: number[] = [...domXTargets];
          for (const o of others) {
            xTargets.push(o.x, Math.round(o.x + o.width / 2), o.x + o.width);
          }
          const myXPoints = [
            { offset: 0, val: nx },
            { offset: Math.round(w / 2), val: nx + Math.round(w / 2) },
            { offset: w, val: nx + w },
          ];
          let snappedX = false;
          for (const pt of myXPoints) {
            for (const t of xTargets) {
              if (Math.abs(pt.val - t) <= SNAP_THRESHOLD) {
                nx = Math.max(0, t - pt.offset);
                vLines.push(t);
                snappedX = true;
                break;
              }
            }
            if (snappedX) break;
          }

          const yTargets: number[] = [...domYTargets];
          for (const o of others) {
            yTargets.push(o.y, Math.round(o.y + o.height / 2), o.y + o.height);
          }
          const myYPoints = [
            { offset: 0, val: ny },
            { offset: Math.round(h / 2), val: ny + Math.round(h / 2) },
            { offset: h, val: ny + h },
          ];
          let snappedY = false;
          for (const pt of myYPoints) {
            for (const t of yTargets) {
              if (Math.abs(pt.val - t) <= SNAP_THRESHOLD) {
                ny = Math.max(0, t - pt.offset);
                hLines.push(t);
                snappedY = true;
                break;
              }
            }
            if (snappedY) break;
          }
        }

        setGuides({ v: vLines, h: hLines });
        onChange(st.id, { x: nx, y: ny }, false);
      } else {
        onChange(
          st.id,
          {
            width: Math.max(el.kind === 'divider' ? 16 : 140, Math.round(st.origW + dx)),
            height: Math.max(el.kind === 'divider' ? 16 : 60, Math.round(st.origH + dy)),
          },
          false
        );
      }
    };

    const onUp = () => {
      dragState.current = null;
      setGuides({ v: [], h: [] });
      onDragEnd();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  if (elements.length === 0) return null;

  return (
    <div
      data-cms-canvas-layer="true"
      className="pointer-events-none absolute inset-0 overflow-visible"
      style={{ zIndex: 35 }}
    >
      {/* Adobe-Style Smart Alignment Snap Guides */}
      {editMode &&
        guides.v.map((x, i) => (
          <div
            key={`v-${i}`}
            style={{ left: `${x}px` }}
            className="pointer-events-none fixed inset-y-0 z-[140] w-px bg-fuchsia-400/85 shadow-[0_0_6px_rgba(232,121,249,0.7)]"
          />
        ))}
      {editMode &&
        guides.h.map((y, i) => (
          <div
            key={`h-${i}`}
            style={{ top: `${y}px` }}
            className="pointer-events-none absolute inset-x-0 z-[140] h-px bg-fuchsia-400/85 shadow-[0_0_6px_rgba(232,121,249,0.7)]"
          />
        ))}

      {elements.map((el) => {
        const theme = getPageTheme(route, el.themeOverride);
        const isSelected = editMode && selectedId === el.id;

        // Authentic Site-416 styles matching our real department & subfaction pages
        const presetDefaults = (() => {
          switch (el.preset) {
            case 'vertical-bar':
              return {
                bg: 'transparent',
                borderW: 0,
                borderTopOnly: false,
                borderStyle: 'none' as const,
                radius: 0,
                leftBarW: 2,
                leftBarColor: theme.accent,
                padding: 18,
                blur: 0,
                clip: undefined,
                font: theme.bodyFont,
              };
            case 'divider-ledger':
              return {
                bg: 'transparent',
                borderW: 1,
                borderTopOnly: true,
                borderStyle: 'solid' as const,
                radius: 0,
                leftBarW: 0,
                leftBarColor: theme.accent,
                padding: 16,
                blur: 0,
                clip: undefined,
                font: theme.bodyFont,
              };
            case 'editorial-quote':
              return {
                bg: 'transparent',
                borderW: 0,
                borderTopOnly: false,
                borderStyle: 'none' as const,
                radius: 0,
                leftBarW: 2,
                leftBarColor: theme.accent,
                padding: 18,
                blur: 0,
                clip: undefined,
                font: "'Cormorant Garamond', Georgia, serif",
              };
            case 'nordic-stone':
              return {
                bg: theme.surface,
                borderW: 1,
                borderTopOnly: false,
                borderStyle: 'solid' as const,
                radius: 0,
                leftBarW: 0,
                leftBarColor: theme.accent,
                padding: 20,
                blur: 0,
                clip: NOTCH_CLIP,
                font: "'Cinzel', serif",
              };
            case 'classified':
              return {
                bg: '#09090b',
                borderW: 1,
                borderTopOnly: false,
                borderStyle: 'dashed' as const,
                radius: 0,
                leftBarW: 3,
                leftBarColor: '#dc2626',
                padding: 18,
                blur: 0,
                clip: undefined,
                font: "'JetBrains Mono', monospace",
              };
            case 'tactical':
              return {
                bg: theme.surface,
                borderW: 1,
                borderTopOnly: false,
                borderStyle: 'solid' as const,
                radius: 2,
                leftBarW: 3,
                leftBarColor: theme.accent,
                padding: 18,
                blur: 0,
                clip: undefined,
                font: "'Chakra Petch', sans-serif",
              };
            case 'glass-panel':
              return {
                bg: theme.isLight ? 'rgba(255,255,255,0.72)' : 'rgba(18,18,22,0.72)',
                borderW: 1,
                borderTopOnly: false,
                borderStyle: 'solid' as const,
                radius: 16,
                leftBarW: 0,
                leftBarColor: theme.accent,
                padding: 20,
                blur: 14,
                clip: undefined,
                font: theme.bodyFont,
              };
            case 'borderless':
            default:
              return {
                bg: 'transparent',
                borderW: 0,
                borderTopOnly: false,
                borderStyle: 'none' as const,
                radius: 0,
                leftBarW: 0,
                leftBarColor: theme.accent,
                padding: 10,
                blur: 0,
                clip: undefined,
                font: theme.bodyFont,
              };
          }
        })();

        const bg =
          el.bgColor !== undefined && el.bgColor !== '' ? el.bgColor : presetDefaults.bg;
        const borderW = el.borderWidth ?? presetDefaults.borderW;
        const borderStyle = el.borderStyle ?? presetDefaults.borderStyle;
        const borderColor = el.borderColor || theme.border;
        const radius = el.borderRadius ?? presetDefaults.radius;
        const leftBarW = el.leftBarWidth ?? presetDefaults.leftBarW;
        const leftBarColor = el.leftBarColor || presetDefaults.leftBarColor;
        const padding = el.padding ?? presetDefaults.padding;
        const blur = el.backdropBlur ?? presetDefaults.blur;

        const shadowCss =
          el.shadow === 'deep'
            ? '0 24px 60px rgba(0,0,0,0.55)'
            : el.shadow === 'subtle'
              ? '0 8px 24px rgba(0,0,0,0.28)'
              : 'none';

        const showFullBorder = !presetDefaults.borderTopOnly && borderW > 0 && borderStyle !== 'none';
        const showTopBorder = presetDefaults.borderTopOnly && borderW > 0 && borderStyle !== 'none';

        const boxStyle: CSSProperties = {
          position: 'absolute',
          left: `${el.x}px`,
          top: `${el.y}px`,
          width: `${el.width}px`,
          minHeight: `${el.height}px`,
          zIndex: el.zIndex,
          opacity: (el.opacity ?? 100) / 100,
          transform: el.rotation ? `rotate(${el.rotation}deg)` : undefined,
          backgroundColor: el.kind === 'image' ? el.bgColor || 'transparent' : bg,
          color: el.textColor || theme.text,
          borderWidth: showFullBorder ? `${borderW}px` : undefined,
          borderStyle: showFullBorder ? borderStyle : undefined,
          borderColor: showFullBorder ? borderColor : undefined,
          borderTopWidth: showTopBorder ? `${borderW}px` : undefined,
          borderTopStyle: showTopBorder ? borderStyle : undefined,
          borderTopColor: showTopBorder ? borderColor : undefined,
          borderLeftWidth: leftBarW > 0 ? `${leftBarW}px` : undefined,
          borderLeftStyle: leftBarW > 0 ? 'solid' : undefined,
          borderLeftColor: leftBarW > 0 ? leftBarColor : undefined,
          borderRadius: presetDefaults.clip ? undefined : `${radius}px`,
          clipPath: presetDefaults.clip,
          padding: el.kind === 'image' ? `${el.padding ?? 0}px` : `${padding}px`,
          backdropFilter: blur > 0 ? `blur(${blur}px)` : undefined,
          boxShadow: shadowCss,
          fontFamily:
            el.fontFamily && el.fontFamily !== 'auto' ? el.fontFamily : presetDefaults.font,
          fontSize: el.fontSize ? `${el.fontSize}px` : undefined,
          textAlign: el.textAlign ?? 'left',
        };

        return (
          <div
            key={el.id}
            data-cms-canvas-el={el.id}
            style={boxStyle}
            onClick={(e) => {
              if (!editMode) return;
              e.stopPropagation();
              onSelect(el.id);
            }}
            className={`pointer-events-auto transition-shadow ${
              editMode
                ? isSelected
                  ? 'ring-1 ring-white ring-offset-2 ring-offset-black/50'
                  : 'hover:ring-1 hover:ring-white/40'
                : ''
            }`}
          >
            {/* Drag Handle + Quick Duplicate Bar in Edit Mode */}
            {editMode ? (
              <div
                data-cms-ui="true"
                className={`absolute -top-7 left-0 flex items-center gap-1 rounded-full border border-white/15 bg-[#121214]/95 px-2 py-0.5 text-[10px] font-medium text-white/80 shadow-lg ${
                  isSelected ? 'opacity-100' : 'opacity-0 hover:opacity-100'
                }`}
              >
                <span
                  onPointerDown={(e) => startPointer(e, el, 'move')}
                  title="Drag to move (snaps to center & elements)"
                  className="inline-flex cursor-grab items-center gap-1 pr-1 active:cursor-grabbing"
                >
                  <GripHorizontal className="h-3 w-3" aria-hidden="true" />
                  {el.kind === 'image' ? 'Image' : el.kind === 'divider' ? 'Divider' : 'Text Box'} · z{el.zIndex}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDuplicate(el);
                  }}
                  title="Duplicate element"
                  className="rounded-full p-0.5 text-white/60 hover:bg-white/15 hover:text-white"
                >
                  <Copy className="h-2.5 w-2.5" aria-hidden="true" />
                </button>
              </div>
            ) : null}

            {/* Element Body */}
            {el.kind === 'divider' ? (
              <div
                style={{ height: `${el.height}px` }}
                className="flex w-full items-center justify-center"
              >
                {(el.dividerOrientation ?? 'horizontal') === 'horizontal' ? (
                  <div
                    style={{
                      width: '100%',
                      borderTopWidth: `${el.dividerThickness ?? 1}px`,
                      borderTopStyle: el.borderStyle === 'none' ? 'solid' : (el.borderStyle ?? 'solid'),
                      borderTopColor: el.borderColor || theme.border,
                    }}
                  />
                ) : (
                  <div
                    style={{
                      height: '100%',
                      borderLeftWidth: `${el.dividerThickness ?? 1}px`,
                      borderLeftStyle: el.borderStyle === 'none' ? 'solid' : (el.borderStyle ?? 'solid'),
                      borderLeftColor: el.borderColor || theme.border,
                    }}
                  />
                )}
              </div>
            ) : el.kind === 'image' ? (
              el.imageUrl ? (
                <img
                  src={el.imageUrl}
                  alt={el.imageAlt || ''}
                  draggable={false}
                  style={{
                    height: `${el.height}px`,
                    objectFit: el.objectFit ?? 'cover',
                    borderRadius: presetDefaults.clip ? undefined : `${Math.max(0, radius - 2)}px`,
                  }}
                  className="block w-full select-none"
                />
              ) : editMode ? (
                <div
                  style={{ height: `${el.height}px` }}
                  className="flex flex-col items-center justify-center gap-2 border border-dashed border-white/25 bg-black/60 text-xs text-white/70"
                >
                  <ImageIcon className="h-6 w-6 opacity-60" aria-hidden="true" />
                  <span>Select to upload image</span>
                </div>
              ) : null
            ) : (
              <div className="space-y-2">
                {el.heading !== undefined && (el.heading.length > 0 || editMode) ? (
                  <div
                    contentEditable={editMode}
                    suppressContentEditableWarning
                    onBlur={(e) => onChange(el.id, { heading: e.currentTarget.textContent ?? '' })}
                    style={{
                      fontFamily:
                        el.fontFamily && el.fontFamily !== 'auto'
                          ? el.fontFamily
                          : theme.displayFont,
                      color:
                        el.accentColor || (el.preset === 'classified' ? '#f87171' : theme.text),
                    }}
                    className="text-lg font-bold tracking-tight outline-none"
                  >
                    {el.heading}
                  </div>
                ) : null}
                <div
                  contentEditable={editMode}
                  suppressContentEditableWarning
                  onBlur={(e) => onChange(el.id, { html: e.currentTarget.innerHTML })}
                  dangerouslySetInnerHTML={{
                    __html: el.html || 'Click to edit text box...',
                  }}
                  className={`text-sm leading-relaxed outline-none ${
                    el.preset === 'editorial-quote' ? 'text-base italic' : ''
                  }`}
                />
              </div>
            )}

            {/* Bottom-Right Resize Handle */}
            {editMode && isSelected ? (
              <div
                data-cms-ui="true"
                onPointerDown={(e) => startPointer(e, el, 'resize')}
                title="Drag to resize"
                className="absolute -right-1.5 -bottom-1.5 h-3.5 w-3.5 cursor-nwse-resize rounded-sm border border-[#0b0b0c] bg-[#efefef] shadow"
              />
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
