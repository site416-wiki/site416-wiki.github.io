import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Bold,
  Check,
  Copy,
  Eye,
  EyeOff,
  FilePlus,
  GripHorizontal,
  History,
  Image as ImageIcon,
  Italic,
  Layers,
  Link2,
  Magnet,
  Minus,
  Pencil,
  Redo2,
  RotateCcw,
  Save,
  Shield,
  SlidersHorizontal,
  Strikethrough,
  Trash2,
  Type,
  Undo2,
  Upload,
  X,
} from 'lucide-react';
import { useCms } from './CmsProvider';
import { usePageFlip } from './DiagonalTransition';
import { CmsSectionRenderer } from './CmsSectionRenderer';
import { CmsSectionEditorModal } from './CmsSectionEditorModal';
import { CmsCanvasOverlay } from './CmsCanvasOverlay';
import { CmsElementInspector } from './CmsElementInspector';
import { MonotoneColorPicker } from './MonotoneColorPicker';
import { getPageTheme } from '../lib/pageThemes';
import {
  deleteCustomPage,
  fetchRevisions,
  mirrorExternalImageUrl,
  savePageWithRevision,
  uploadCmsImage,
} from '../lib/cmsStore';
import { ensureGoogleFontLoaded } from '../lib/googleFonts';
import { captureAndUploadHeroOg, hasHeroOverrides } from '../lib/ogCapture';
import {
  createEmptyPageRecord,
  type CmsCanvasElement,
  type CmsCustomSection,
  type CmsRevision,
  type CmsSectionStyle,
} from '../types/cms';

const TEXT_SELECTOR = 'h1, h2, h3, h4, p, li, blockquote, figcaption, td, th';
const SPAN_SELECTOR = 'span';
const INLINE_PARENT_SELECTOR = 'h1, h2, h3, h4, p, li, blockquote, figcaption, td, th, a, button';
const BLOCK_CHILD_SELECTOR = 'h1, h2, h3, h4, p, ul, ol, div, section, article, table, blockquote';

/** Whitespace-normalised plain text of an HTML string (used to fingerprint original text). */
function plainTextOfHtml(html: string): string {
  const d = document.createElement('div');
  d.innerHTML = html;
  return (d.textContent ?? '').replace(/\s+/g, ' ').trim();
}

function sanitizeInlineHtml(raw: string): string {
  const doc = new DOMParser().parseFromString(`<div>${raw}</div>`, 'text/html');
  const root = doc.body.firstElementChild;
  if (!root) return '';
  root.querySelectorAll('script, style, iframe, object, embed').forEach((el) => el.remove());
  root.querySelectorAll('*').forEach((el) => {
    for (const attr of Array.from(el.attributes)) {
      if (
        attr.name.startsWith('on') ||
        (attr.name === 'href' && attr.value.trim().toLowerCase().startsWith('javascript:'))
      ) {
        el.removeAttribute(attr.name);
      }
    }
  });
  return root.innerHTML;
}

export function CmsPageLayer({ children }: { children: ReactNode }) {
  const { flipTo } = usePageFlip();
  const {
    user,
    pagesReady,
    activeRoute,
    activePage,
    customPages,
    canEditRoute,
    isFmEditSession,
    enterFmEditSession,
    editMode,
    setEditMode,
    isDirty,
    canUndo,
    canRedo,
    undo,
    redo,
    beginTransaction,
    endTransaction,
    updateDraft,
    discardDraft,
    publishDraft,
    rollbackToRevision,
    refreshPages,
  } = useCms();

  const containerRef = useRef<HTMLDivElement>(null);
  const activeEditableElRef = useRef<HTMLElement | null>(null);
  const canEdit = isFmEditSession && canEditRoute(activeRoute) && activeRoute !== '/admin';
  const pageTheme = useMemo(() => getPageTheme(activeRoute), [activeRoute]);

  // Direct-on-canvas inline text editing state
  const [activeInlineKey, setActiveInlineKey] = useState<string | null>(null);
  const [toolbarPos, setToolbarPos] = useState<{ top: number; left: number } | null>(null);

  // Selected freeform canvas element (Textbox, Image Container, or Divider)
  const [selectedCanvasId, setSelectedCanvasId] = useState<string | null>(null);
  const [snapEnabled, setSnapEnabled] = useState(true);

  // Selected coded section for restyling (background, border, padding)
  const [stylingSectionKey, setStylingSectionKey] = useState<string | null>(null);

  // Custom Right-Click Context Menu for FM in Edit Mode (replaces disappearing hover pill!)
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    pageX: number;
    pageY: number;
    canvasElId?: string;
    itemKey?: string;
    cloneId?: string;
    imgKey?: string;
    secKey?: string;
  } | null>(null);

  // Draggable Outline panel coordinates
  const [outlineOpen, setOutlineOpen] = useState(false);
  const [outlinePos, setOutlinePos] = useState({ x: 16, y: 84 });

  // Existing coded image replacement modal
  const [editingImage, setEditingImage] = useState<{
    key: string;
    originalSrc: string;
    src: string;
    alt: string;
    hidden: boolean;
  } | null>(null);
  const [imgUploading, setImgUploading] = useState(false);

  // Section Builder modal
  const [sectionModal, setSectionModal] = useState<{
    open: boolean;
    editing: CmsCustomSection | null;
  }>({ open: false, editing: null });

  // Subpage Creator modal
  const [subpageModalOpen, setSubpageModalOpen] = useState(false);
  const [subpageTitle, setSubpageTitle] = useState('');
  const [subpageSlug, setSubpageSlug] = useState('');
  const [subpageSubtitle, setSubpageSubtitle] = useState('');

  const [historyOpen, setHistoryOpen] = useState(false);
  const [revisions, setRevisions] = useState<CmsRevision[]>([]);
  const [codedSections, setCodedSections] = useState<Array<{ key: string; label: string }>>([]);

  const [saving, setSaving] = useState(false);
  const [saveSummary, setSaveSummary] = useState('');
  const [publishModalOpen, setPublishModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3200);
  };

  // Child subpages created under the current route
  const childSubpages = useMemo(
    () =>
      customPages.filter(
        (p) =>
          p.parent_route === activeRoute ||
          (activeRoute !== '/' && p.route.startsWith(activeRoute + '/'))
      ),
    [activeRoute, customPages]
  );

  // Commit the currently active contentEditable element into the draft
  const commitActiveInline = useCallback(() => {
    const el = activeEditableElRef.current;
    if (!el || !activeInlineKey) return;
    const html = sanitizeInlineHtml(el.innerHTML);
    const text = el.textContent ?? '';
    const origFingerprint = plainTextOfHtml(el.getAttribute('data-cms-orig-html') ?? '');
    el.contentEditable = 'false';
    el.removeAttribute('data-cms-editing-now');
    activeEditableElRef.current = null;
    setActiveInlineKey(null);
    setToolbarPos(null);

    updateDraft((prev) => ({
      ...prev,
      text_overrides: {
        ...prev.text_overrides,
        [activeInlineKey]: {
          ...prev.text_overrides[activeInlineKey],
          text,
          html,
          orig: origFingerprint,
        },
      },
    }));
  }, [activeInlineKey, updateDraft]);

  useEffect(() => {
    if (!editMode) {
      commitActiveInline();
      setOutlineOpen(false);
      setSelectedCanvasId(null);
      setStylingSectionKey(null);
      setContextMenu(null);
    }
  }, [commitActiveInline, editMode]);

  // Clear selection when changing routes
  useEffect(() => {
    setSelectedCanvasId(null);
    setStylingSectionKey(null);
    setContextMenu(null);
  }, [activeRoute]);

  // Hydrate text/image overrides, section order, section styles, hidden items & cloned items
  // synchronously BEFORE browser paint (useLayoutEffect) so default hero/text NEVER flash or ghost!
  useLayoutEffect(() => {
    const root = containerRef.current;
    if (!root || !pagesReady || activeRoute === '/admin') return;

    const mainEl = (root.querySelector('main') ?? root) as HTMLElement;
    let sections = Array.from(
      mainEl.querySelectorAll(':scope > section, :scope > article, :scope > footer')
    ).filter((el) => !el.hasAttribute('data-cms-custom-section') && !el.closest('[data-cms-ui]'));
    if (sections.length === 0) {
      sections = Array.from(mainEl.children).filter(
        (el) => !el.hasAttribute('data-cms-custom-section') && !el.closest('[data-cms-ui]')
      );
    }

    // Apply React-safe section reordering via flexbox order
    const orderList = activePage.section_order ?? [];
    if (orderList.length > 0) {
      mainEl.style.display = 'flex';
      mainEl.style.flexDirection = 'column';
    } else {
      mainEl.style.display = '';
      mainEl.style.flexDirection = '';
    }

    const discovered: Array<{ key: string; label: string }> = [];

    sections.forEach((sec, secIdx) => {
      const secEl = sec as HTMLElement;
      const secKey = sec.id || `sec-${secIdx}`;
      sec.setAttribute('data-cms-sec-key', secKey);
      const heading =
        sec.querySelector('h1, h2, h3')?.textContent?.trim() ||
        sec.getAttribute('aria-label') ||
        `Section ${secIdx + 1}`;
      discovered.push({ key: secKey, label: heading.slice(0, 44) });

      // Apply section order
      if (orderList.length > 0) {
        const idx = orderList.indexOf(secKey);
        secEl.style.order = String(idx >= 0 ? idx : orderList.length + secIdx);
      } else {
        secEl.style.order = '';
      }

      // Apply section visibility
      const isHidden = activePage.hidden_sections.includes(secKey);
      secEl.style.display = isHidden ? 'none' : '';

      // Apply section style overrides (background, border, vertical padding)
      const secStyle = activePage.section_styles?.[secKey];
      secEl.style.backgroundColor = secStyle?.bgColor || '';
      if (secStyle?.borderWidth && secStyle.borderWidth > 0) {
        secEl.style.borderTopWidth = `${secStyle.borderWidth}px`;
        secEl.style.borderBottomWidth = `${secStyle.borderWidth}px`;
        secEl.style.borderTopStyle = 'solid';
        secEl.style.borderBottomStyle = 'solid';
        secEl.style.borderColor = secStyle.borderColor || 'rgba(255,255,255,0.14)';
      } else {
        secEl.style.borderTopWidth = '';
        secEl.style.borderBottomWidth = '';
        secEl.style.borderTopStyle = '';
        secEl.style.borderBottomStyle = '';
        secEl.style.borderColor = '';
      }
      if (secStyle?.paddingY !== undefined) {
        secEl.style.paddingTop = `${secStyle.paddingY}px`;
        secEl.style.paddingBottom = `${secStyle.paddingY}px`;
      } else {
        secEl.style.paddingTop = '';
        secEl.style.paddingBottom = '';
      }

      // Clean previously injected clones before re-syncing
      sec.querySelectorAll('[data-cms-clone-id]').forEach((n) => n.remove());

      // Discover ONLY true vertical repeating lists (divide-y, ul, ol) or symmetric multi-card grids
      // Explicitly exclude asymmetric layout grids (grid-cols-[...], grid-cols-12) so columns never duplicate sideways!
      const listContainers = Array.from(
        sec.querySelectorAll('[class*="divide-y"], ul, ol, [class*="grid-cols-2"], [class*="grid-cols-3"], [class*="grid-cols-4"]')
      ).filter((c) => {
        if (c.closest('[data-cms-ui]') || c.closest('[data-cms-ignore]')) return false;
        const cls = typeof c.className === 'string' ? c.className : '';
        if (cls.includes('grid-cols-[') || cls.includes('grid-cols-12')) return false;
        // Skip nested grids inside an already-tracked repeating row (e.g. a grid row inside divide-y)
        if (c.parentElement?.closest('[class*="divide-y"]')) return false;
        const kids = Array.from(c.children).filter(
          (k) => !k.hasAttribute('data-cms-clone-id') && k.tagName !== 'BUTTON'
        );
        return kids.length >= 2 && kids.length <= 24;
      });

      listContainers.forEach((container, lIdx) => {
        const kids = Array.from(container.children).filter(
          (k) => !k.hasAttribute('data-cms-clone-id') && k.tagName !== 'BUTTON'
        );
        kids.forEach((item, iIdx) => {
          const itemKey = `${secKey}::list-${lIdx}::item-${iIdx}`;
          item.setAttribute('data-cms-item-key', itemKey);
          const itemHidden = (activePage.hidden_items ?? []).includes(itemKey);
          (item as HTMLElement).style.display = itemHidden ? 'none' : '';

          // Inject any cloned items right after their source item
          const clones = (activePage.cloned_items ?? []).filter(
            (cl) => cl.sourceItemKey === itemKey
          );
          let anchor: Element = item;
          clones.forEach((cl) => {
            const temp = document.createElement('div');
            temp.innerHTML = cl.html;
            const node = temp.firstElementChild as HTMLElement | null;
            if (node) {
              node.setAttribute('data-cms-clone-id', cl.id);
              node.setAttribute('data-cms-item-key', `${itemKey}::clone-${cl.id}`);
              node.style.display = '';
              anchor.insertAdjacentElement('afterend', node);
              anchor = node;
            }
          });
        });
      });

      // Inject any FM-added images inside repeating items (stored in image_overrides under 'add::<itemKey>')
      sec.querySelectorAll('[data-cms-added-item-img]').forEach((n) => n.remove());
      sec.querySelectorAll<HTMLElement>('[data-cms-item-key]').forEach((itemEl) => {
        const ik = itemEl.getAttribute('data-cms-item-key')!;
        const added = activePage.image_overrides[`add::${ik}`];
        if (added && added.src && !added.hidden) {
          const wrap = document.createElement('div');
          wrap.setAttribute('data-cms-added-item-img', ik);
          wrap.className = 'col-span-full mt-4 overflow-hidden rounded-xl border border-white/10';
          const img = document.createElement('img');
          img.src = added.src;
          img.alt = added.alt || '';
          img.setAttribute('data-cms-img-key', `add::${ik}`);
          img.setAttribute('data-cms-orig-src', added.src);
          img.className = 'max-h-[420px] w-full object-cover';
          wrap.appendChild(img);
          itemEl.appendChild(wrap);
        }
      });

      // ---- STABLE KEY ASSIGNMENT -------------------------------------------------
      // Keys (txt-N / span-N / img-N) must ALWAYS be computed against the ORIGINAL page
      // structure. Anything the CMS itself inserts (override HTML, duplicated items, added
      // images, live typing) must never be counted, otherwise every element after it
      // shifts onto the wrong key and one edit silently lands on a different element.
      const isCmsInjected = (el: Element) =>
        Boolean(
          el.closest('[data-cms-injected]') ||
            el.closest('[data-cms-added-item-img]') ||
            el.parentElement?.closest('[contenteditable="true"]')
        );

      // Elements inside a duplicated item get their own key namespace, so duplicating
      // an item can never shift the keys of anything after it.
      const keyCounters = new Map<string, number>();
      const nextKey = (el: Element, kind: 'txt' | 'span' | 'img') => {
        const cloneEl = el.closest('[data-cms-clone-id]');
        const prefix = cloneEl ? `${secKey}::clone-${cloneEl.getAttribute('data-cms-clone-id')}` : secKey;
        const counterId = `${prefix}|${kind}`;
        const n = keyCounters.get(counterId) ?? 0;
        keyCounters.set(counterId, n + 1);
        return `${prefix}::${kind}-${n}`;
      };

      const applyEditableText = (el: Element, key: string) => {
        el.setAttribute('data-cms-text-key', key);
        if (!el.hasAttribute('data-cms-orig-html')) {
          el.setAttribute('data-cms-orig-html', el.innerHTML);
        }
        if (activeEditableElRef.current === el) return;

        let override = activePage.text_overrides[key];
        // Safeguard: if this edit remembers the original text it replaced and the element
        // at this key now holds something different, the page layout changed. Skip it
        // instead of overwriting the wrong element.
        if (override?.orig !== undefined) {
          const currentOrig = plainTextOfHtml(el.getAttribute('data-cms-orig-html') ?? '');
          if (currentOrig !== override.orig) {
            console.warn(`[CMS] Skipped edit "${key}": original text no longer matches.`);
            override = undefined as unknown as typeof override;
          }
        }
        const targetHtml = override
          ? (override.html ?? override.text)
          : (el.getAttribute('data-cms-orig-html') ?? '');
        if (el.innerHTML !== targetHtml) {
          el.innerHTML = targetHtml;
        }
        // Tag everything we just inserted so key counting ignores it
        if (override) {
          el.querySelectorAll('*').forEach((n) => n.setAttribute('data-cms-injected', '1'));
        }
        // Remember the font the CODE gave this element (e.g. signature fonts) so we never wipe it
        const htmlEl = el as HTMLElement;
        if (!htmlEl.hasAttribute('data-cms-orig-font')) {
          htmlEl.setAttribute('data-cms-orig-font', htmlEl.style.fontFamily);
        }
        if (override?.fontFamily) {
          ensureGoogleFontLoaded(override.fontFamily);
          htmlEl.style.fontFamily = override.fontFamily;
        } else {
          htmlEl.style.fontFamily = htmlEl.getAttribute('data-cms-orig-font') ?? '';
        }
      };

      // Structural exclusions shared by text, span and image discovery
      const isEditableCandidate = (el: Element) => {
        if (el.closest('[data-cms-ignore]') || el.closest('[data-cms-ui]')) return false;
        if (el.closest('[data-cms-canvas-el]')) return false;
        if (el.closest('button') || el.closest('header, nav')) return false;
        if (el.closest('[aria-hidden="true"]')) return false;
        if (isCmsInjected(el)) return false;
        return true;
      };

      // An element that already carries a key was counted on a previous pass of the PRISTINE
      // page, so it keeps counting even if its text was edited to empty or its HTML changed.
      const textEls = Array.from(sec.querySelectorAll(TEXT_SELECTOR)).filter((el) => {
        if (!isEditableCandidate(el)) return false;
        if (el.hasAttribute('data-cms-text-key')) return true;
        if (el.querySelector(BLOCK_CHILD_SELECTOR)) return false;
        return (el.textContent ?? '').trim().length > 0;
      });
      textEls.forEach((el) => applyEditableText(el, nextKey(el, 'txt')));

      // Standalone <span> numbers/labels get their own namespace (`::span-N`) so they NEVER shift `::txt-N` indices
      const spanEls = Array.from(sec.querySelectorAll(SPAN_SELECTOR)).filter((el) => {
        if (!isEditableCandidate(el)) return false;
        if (el.hasAttribute('data-cms-text-key')) return true;
        if (el.parentElement?.closest(INLINE_PARENT_SELECTOR)) return false;
        if (el.querySelector(BLOCK_CHILD_SELECTOR)) return false;
        return (el.textContent ?? '').trim().length > 0;
      });
      spanEls.forEach((el) => applyEditableText(el, nextKey(el, 'span')));

      const imgEls = Array.from(sec.querySelectorAll('img')).filter(
        (el) =>
          !el.closest('[data-cms-ignore]') &&
          !el.closest('[data-cms-ui]') &&
          !el.closest('[data-cms-canvas-el]') &&
          !el.closest('[data-cms-added-item-img]')
      );
      imgEls.forEach((img) => {
        const key = nextKey(img, 'img');
        img.setAttribute('data-cms-img-key', key);
        if (!img.hasAttribute('data-cms-orig-src')) {
          img.setAttribute('data-cms-orig-src', img.getAttribute('src') ?? '');
          img.setAttribute('data-cms-orig-alt', img.getAttribute('alt') ?? '');
        }
        const override = activePage.image_overrides[key];
        if (override) {
          if (override.hidden) {
            img.style.display = 'none';
          } else {
            img.style.display = '';
            if (override.src && img.getAttribute('src') !== override.src) {
              img.setAttribute('src', override.src);
            }
            if (override.alt !== undefined) {
              img.setAttribute('alt', override.alt);
            }
          }
        } else {
          img.style.display = '';
          const origSrc = img.getAttribute('data-cms-orig-src');
          const origAlt = img.getAttribute('data-cms-orig-alt');
          if (origSrc && img.getAttribute('src') !== origSrc) {
            img.setAttribute('src', origSrc);
          }
          if (origAlt !== null) img.setAttribute('alt', origAlt);
        }
      });
    });

    setCodedSections(discovered);

    // Ensure any custom Google Fonts used by canvas elements are loaded for all visitors
    (activePage.canvas_elements ?? []).forEach((el) => {
      if (el.fontFamily && el.fontFamily !== 'auto') {
        ensureGoogleFontLoaded(el.fontFamily);
      }
    });
  }, [activeRoute, activePage, pagesReady, editMode, isFmEditSession, children]);

  // Direct-on-canvas click handler for existing coded text & images
  useEffect(() => {
    const root = containerRef.current;
    if (!root || !editMode || !canEdit) return;

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target || target.closest('[data-cms-ui]') || target.closest('[data-cms-canvas-el]')) {
        return;
      }

      if (activeEditableElRef.current && activeEditableElRef.current.contains(target)) {
        return;
      }

      if (activeEditableElRef.current) {
        commitActiveInline();
      }
      setSelectedCanvasId(null);

      const img = target.closest<HTMLImageElement>('img[data-cms-img-key]');
      if (img) {
        e.preventDefault();
        e.stopPropagation();
        const key = img.getAttribute('data-cms-img-key')!;
        const origSrc = img.getAttribute('data-cms-orig-src') || img.src;
        const existing = activePage.image_overrides[key];
        setEditingImage({
          key,
          originalSrc: origSrc,
          src: existing?.src || origSrc,
          alt: existing?.alt ?? img.alt ?? '',
          hidden: existing?.hidden ?? false,
        });
        return;
      }

      const txt = target.closest<HTMLElement>('[data-cms-text-key]');
      if (txt) {
        e.preventDefault();
        e.stopPropagation();
        const key = txt.getAttribute('data-cms-text-key')!;
        txt.contentEditable = 'true';
        txt.setAttribute('data-cms-editing-now', 'true');
        txt.focus();
        activeEditableElRef.current = txt;
        setActiveInlineKey(key);

        const rect = txt.getBoundingClientRect();
        const minLeft = outlineOpen ? outlinePos.x + 304 : 16;
        setToolbarPos({
          top: Math.max(76, rect.top - 48),
          left: Math.min(window.innerWidth - 310, Math.max(minLeft, rect.left)),
        });
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeEditableElRef.current) commitActiveInline();
        setSelectedCanvasId(null);
      }
    };

    root.addEventListener('click', onClick, true);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      root.removeEventListener('click', onClick, true);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [activePage.image_overrides, canEdit, commitActiveInline, editMode]);

  // Drag Outline Panel smoothly anywhere on screen
  const startDragOutline = (e: React.PointerEvent) => {
    e.preventDefault();
    const startX = e.clientX;
    const startY = e.clientY;
    const origX = outlinePos.x;
    const origY = outlinePos.y;

    const onMove = (ev: PointerEvent) => {
      const nx = Math.min(window.innerWidth - 296, Math.max(8, origX + (ev.clientX - startX)));
      const ny = Math.min(window.innerHeight - 160, Math.max(64, origY + (ev.clientY - startY)));
      setOutlinePos({ x: nx, y: ny });
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  // Add a page-theme-matched Text Box, Image Container, or Divider (at right-click coords if provided)
  const addCanvasElement = (
    kind: 'textbox' | 'image' | 'divider',
    coords?: { x: number; y: number }
  ) => {
    const id = `el-${Date.now().toString(36)}`;
    const existing = activePage.canvas_elements ?? [];
    const maxZ = existing.reduce((m, e) => Math.max(m, e.zIndex), 10);
    const stagger = (existing.length % 5) * 32;
    const baseY = coords ? Math.max(0, Math.round(coords.y)) : Math.round(window.scrollY + 150 + stagger);
    const baseX = coords
      ? Math.max(16, Math.round(coords.x))
      : Math.max(310, Math.round(window.innerWidth / 2 - 210 + stagger));

    const newEl: CmsCanvasElement =
      kind === 'divider'
        ? {
            id,
            kind: 'divider',
            x: baseX,
            y: baseY,
            width: 520,
            height: 24,
            zIndex: maxZ + 1,
            rotation: 0,
            opacity: 100,
            preset: 'borderless',
            themeOverride: 'auto',
            dividerOrientation: 'horizontal',
            dividerThickness: 1,
            borderStyle: 'solid',
            borderColor: pageTheme.border,
            padding: 0,
            shadow: 'none',
          }
        : kind === 'textbox'
          ? {
              id,
              kind: 'textbox',
              x: baseX,
              y: baseY,
              width: 420,
              height: 140,
              zIndex: maxZ + 1,
              rotation: 0,
              opacity: 100,
              preset: pageTheme.defaultTextboxPreset,
              themeOverride: 'auto',
              bgColor:
                pageTheme.defaultTextboxPreset === 'vertical-bar' ||
                pageTheme.defaultTextboxPreset === 'divider-ledger'
                  ? 'transparent'
                  : pageTheme.surface,
              leftBarWidth: pageTheme.defaultTextboxPreset === 'vertical-bar' ? 2 : 0,
              leftBarColor: pageTheme.accent,
              borderWidth:
                pageTheme.defaultTextboxPreset === 'nordic-stone' ||
                pageTheme.defaultTextboxPreset === 'tactical'
                  ? 1
                  : 0,
              borderStyle: 'solid',
              padding: 18,
              heading: 'New Text Box',
              html: 'Click directly inside to edit this text box, drag the handle above to position it anywhere, or customize stroke, borders, and layering in the Inspector.',
              shadow: 'none',
            }
          : {
              id,
              kind: 'image',
              x: baseX + 24,
              y: baseY + 24,
              width: 420,
              height: 250,
              zIndex: maxZ + 1,
              rotation: 0,
              opacity: 100,
              preset: 'borderless',
              themeOverride: 'auto',
              imageUrl: '',
              imageAlt: '',
              objectFit: 'cover',
              borderWidth: 1,
              borderStyle: 'solid',
              borderRadius: 8,
              padding: 0,
              shadow: 'subtle',
            };

    updateDraft((prev) => ({
      ...prev,
      canvas_elements: [...(prev.canvas_elements ?? []), newEl],
    }));
    setSelectedCanvasId(id);
  };

  const updateCanvasElement = (
    id: string,
    patch: Partial<CmsCanvasElement>,
    recordHistory = true
  ) => {
    updateDraft(
      (prev) => ({
        ...prev,
        canvas_elements: (prev.canvas_elements ?? []).map((el) =>
          el.id === id ? { ...el, ...patch } : el
        ),
      }),
      { recordHistory }
    );
  };

  const duplicateCanvasElement = (el: CmsCanvasElement) => {
    const id = `el-${Date.now().toString(36)}`;
    const clone: CmsCanvasElement = {
      ...structuredClone(el),
      id,
      x: el.x + 28,
      y: el.y + 28,
      zIndex: el.zIndex + 1,
    };
    updateDraft((prev) => ({
      ...prev,
      canvas_elements: [...(prev.canvas_elements ?? []), clone],
    }));
    setSelectedCanvasId(id);
  };

  const deleteCanvasElement = (id: string) => {
    updateDraft((prev) => ({
      ...prev,
      canvas_elements: (prev.canvas_elements ?? []).filter((el) => el.id !== id),
    }));
    if (selectedCanvasId === id) setSelectedCanvasId(null);
  };

  const handleCreateSubpage = async () => {
    if (!user || !subpageTitle.trim() || !subpageSlug.trim()) return;
    const cleanSlug = subpageSlug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
    const base = activeRoute === '/' ? '/custom' : activeRoute;
    const route = `${base}/${cleanSlug}`;

    const record = {
      ...createEmptyPageRecord(route),
      parent_route: activeRoute,
      title: subpageTitle.trim(),
      category: 'custom' as const,
      is_custom_page: true,
      theme_preset: pageTheme.id,
      logo_url: '/images/ec-official-seal.png',
      hero_image_url: '/images/site416-hero.jpg',
      hero_subtitle: subpageSubtitle.trim(),
    };

    await savePageWithRevision(record, user, `Created subpage under ${activeRoute}: ${record.title}`);
    await refreshPages();
    setSubpageModalOpen(false);
    setSubpageTitle('');
    setSubpageSlug('');
    setSubpageSubtitle('');
    showToast(`Created subpage ${route}`);
    enterFmEditSession(route);
    window.setTimeout(() => flipTo(route), 450);
  };

  const applyFormat = (cmd: string, value?: string) => {
    document.execCommand(cmd, false, value);
    activeEditableElRef.current?.focus();
  };

  const resetActiveInline = () => {
    const el = activeEditableElRef.current;
    if (!el || !activeInlineKey) return;
    const origHtml = el.getAttribute('data-cms-orig-html') ?? '';
    el.innerHTML = origHtml;
    el.contentEditable = 'false';
    el.removeAttribute('data-cms-editing-now');
    activeEditableElRef.current = null;
    const keyToClear = activeInlineKey;
    setActiveInlineKey(null);
    setToolbarPos(null);

    updateDraft((prev) => {
      const next = { ...prev.text_overrides };
      delete next[keyToClear];
      return { ...prev, text_overrides: next };
    });
  };

  const openHistory = async () => {
    setHistoryOpen(true);
    try {
      const list = await fetchRevisions(activeRoute);
      setRevisions(list);
    } catch {
      setRevisions([]);
    }
  };

  const handlePublish = async () => {
    if (activeEditableElRef.current) commitActiveInline();
    setSaving(true);
    try {
      let ogPatch: { og_image_url: string } | undefined;
      if (hasHeroOverrides(containerRef.current, activePage)) {
        try {
          const ogUrl = await captureAndUploadHeroOg(containerRef.current, activeRoute, activePage);
          if (ogUrl) ogPatch = { og_image_url: ogUrl };
        } catch {
          // Non-fatal: still publish the page even if OG canvas capture fails
        }
      } else if (activePage.og_image_url) {
        // Hero overrides were reverted back to default; clear custom OG so static OG is used again
        ogPatch = { og_image_url: '' };
      }
      const rev = await publishDraft(saveSummary || 'Page content update', ogPatch);
      setPublishModalOpen(false);
      setSaveSummary('');
      showToast(
        ogPatch?.og_image_url
          ? `Published v${rev.version_num} · OG preview & backup updated`
          : `Published v${rev.version_num} · Backup snapshot saved`
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const moveCustomSection = (idx: number, delta: -1 | 1) => {
    updateDraft((prev) => {
      const arr = [...prev.custom_sections];
      const nextIdx = idx + delta;
      if (nextIdx < 0 || nextIdx >= arr.length) return prev;
      [arr[idx], arr[nextIdx]] = [arr[nextIdx], arr[idx]];
      return { ...prev, custom_sections: arr };
    });
  };

  // Custom Right-Click Context Menu listener in Edit Mode (stays open until clicked or dismissed)
  useEffect(() => {
    if (!editMode || !canEdit) {
      setContextMenu(null);
      return;
    }

    const onContextMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target || target.closest('[data-cms-ui]')) return;
      // Allow native browser context menu if user is actively selecting text inside contentEditable
      if (target.closest('[data-cms-editing-now="true"]')) return;

      e.preventDefault();
      const canvasEl = target.closest<HTMLElement>('[data-cms-canvas-el]');
      const itemEl = target.closest<HTMLElement>('[data-cms-item-key]');
      const imgEl = target.closest<HTMLImageElement>('img[data-cms-img-key]');
      const secEl = target.closest<HTMLElement>('[data-cms-sec-key]');

      const menuW = 236;
      const menuH = 320;
      const clampedX = Math.min(window.innerWidth - menuW - 12, Math.max(12, e.clientX));
      const clampedY = Math.min(window.innerHeight - menuH - 12, Math.max(12, e.clientY));

      setContextMenu({
        x: clampedX,
        y: clampedY,
        pageX: e.pageX,
        pageY: e.pageY,
        canvasElId: canvasEl?.getAttribute('data-cms-canvas-el') || undefined,
        itemKey: itemEl?.getAttribute('data-cms-item-key') || undefined,
        cloneId: itemEl?.getAttribute('data-cms-clone-id') || undefined,
        imgKey: imgEl?.getAttribute('data-cms-img-key') || undefined,
        secKey: secEl?.getAttribute('data-cms-sec-key') || undefined,
      });
    };

    const onClose = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-cms-context-menu]')) return;
      setContextMenu(null);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setContextMenu(null);
    };

    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('mousedown', onClose);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('mousedown', onClose);
      document.removeEventListener('keydown', onKey);
    };
  }, [canEdit, editMode]);

  const orderedCodedSections = useMemo(() => {
    const order = activePage.section_order ?? [];
    if (order.length === 0) return codedSections;
    return [...codedSections].sort((a, b) => {
      const ia = order.indexOf(a.key);
      const ib = order.indexOf(b.key);
      return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    });
  }, [activePage.section_order, codedSections]);

  const moveCodedSection = (secKey: string, delta: -1 | 1) => {
    const keys = orderedCodedSections.map((s) => s.key);
    const idx = keys.indexOf(secKey);
    const nextIdx = idx + delta;
    if (idx < 0 || nextIdx < 0 || nextIdx >= keys.length) return;
    [keys[idx], keys[nextIdx]] = [keys[nextIdx], keys[idx]];
    updateDraft((prev) => ({ ...prev, section_order: keys }));
  };

  const updateSectionStyle = (secKey: string, patch: Partial<CmsSectionStyle> | null) => {
    updateDraft((prev) => {
      const styles = { ...(prev.section_styles ?? {}) };
      if (patch === null) {
        delete styles[secKey];
      } else {
        styles[secKey] = { ...(styles[secKey] ?? {}), ...patch };
      }
      return { ...prev, section_styles: styles };
    });
  };

  const duplicateCodedItem = (itemKey: string) => {
    const root = containerRef.current;
    if (!root) return;
    const el = root.querySelector<HTMLElement>(`[data-cms-item-key="${itemKey}"]`);
    if (!el) return;
    const baseSourceKey = itemKey.split('::clone-')[0];
    const cloneEl = el.cloneNode(true) as HTMLElement;
    cloneEl.removeAttribute('data-cms-item-key');
    cloneEl.removeAttribute('data-cms-clone-id');
    cloneEl.querySelectorAll('[data-cms-text-key]').forEach((n) => {
      n.removeAttribute('data-cms-text-key');
      n.removeAttribute('data-cms-orig-html');
    });
    cloneEl.querySelectorAll('[data-cms-img-key]').forEach((n) => {
      n.removeAttribute('data-cms-img-key');
      n.removeAttribute('data-cms-orig-src');
      n.removeAttribute('data-cms-orig-alt');
    });
    cloneEl.querySelectorAll('[data-cms-injected]').forEach((n) => n.removeAttribute('data-cms-injected'));
    const newId = `cl-${Date.now().toString(36)}`;
    updateDraft((prev) => ({
      ...prev,
      cloned_items: [
        ...(prev.cloned_items ?? []),
        { id: newId, sourceItemKey: baseSourceKey, html: cloneEl.outerHTML },
      ],
    }));
    showToast('Duplicated item — click inside to edit its text or image');
  };

  const moveClonedItem = (cloneId: string, delta: -1 | 1) => {
    updateDraft((prev) => {
      const list = [...(prev.cloned_items ?? [])];
      const idx = list.findIndex((c) => c.id === cloneId);
      if (idx < 0) return prev;
      const srcKey = list[idx].sourceItemKey;
      // Swap with nearest sibling clone belonging to the same sourceItemKey
      let targetIdx = idx + delta;
      while (targetIdx >= 0 && targetIdx < list.length && list[targetIdx].sourceItemKey !== srcKey) {
        targetIdx += delta;
      }
      if (targetIdx < 0 || targetIdx >= list.length) return prev;
      [list[idx], list[targetIdx]] = [list[targetIdx], list[idx]];
      return { ...prev, cloned_items: list };
    });
  };

  const removeCodedItem = (itemKey: string, cloneId?: string) => {
    if (cloneId) {
      updateDraft((prev) => ({
        ...prev,
        cloned_items: (prev.cloned_items ?? []).filter((c) => c.id !== cloneId),
      }));
    } else {
      updateDraft((prev) => ({
        ...prev,
        hidden_items: Array.from(new Set([...(prev.hidden_items ?? []), itemKey])),
      }));
    }
    setContextMenu(null);
  };

  const scrollToSection = (secKey: string) => {
    const el = containerRef.current?.querySelector(`[data-cms-sec-key="${secKey}"]`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const selectedCanvasElement =
    (activePage.canvas_elements ?? []).find((e) => e.id === selectedCanvasId) ?? null;

  if (!pagesReady && activeRoute !== '/admin') {
    return <div className="min-h-screen bg-[#08090c]" />;
  }

  return (
    <div className={`relative ${editMode ? 'cms-edit-active' : ''}`}>
      <div ref={containerRef}>{children}</div>

      {/* Freeform Draggable/Resizable Textboxes, Image Containers & Dividers Layer */}
      {activeRoute !== '/admin' ? (
        <CmsCanvasOverlay
          route={activeRoute}
          elements={activePage.canvas_elements ?? []}
          editMode={editMode && canEdit}
          snapEnabled={snapEnabled}
          selectedId={selectedCanvasId}
          onSelect={setSelectedCanvasId}
          onChange={updateCanvasElement}
          onDuplicate={duplicateCanvasElement}
          onDragStart={beginTransaction}
          onDragEnd={endTransaction}
        />
      ) : null}

      {/* Child Subpages Strip (Auto-rendered when FM creates subpages under this route) */}
      {activeRoute !== '/admin' && childSubpages.length > 0 ? (
        <section
          style={{
            backgroundColor: pageTheme.bg,
            color: pageTheme.text,
            borderColor: pageTheme.border,
          }}
          className="border-t px-6 py-14 sm:px-10"
        >
          <div className="mx-auto max-w-6xl">
            <h2
              style={{ fontFamily: pageTheme.displayFont }}
              className="text-xl font-bold tracking-tight sm:text-2xl"
            >
              Subpages
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {childSubpages.map((sp) => (
                <div
                  key={sp.route}
                  style={{
                    borderColor: pageTheme.border,
                    backgroundColor: pageTheme.surface,
                  }}
                  className="flex items-center justify-between gap-2 border px-4 py-3.5 text-left transition"
                >
                  <button
                    type="button"
                    onClick={() => flipTo(sp.route)}
                    className="min-w-0 flex-1 text-left hover:opacity-85"
                  >
                    <div className="truncate text-sm font-semibold">{sp.title}</div>
                    {sp.hero_subtitle ? (
                      <div className="mt-0.5 truncate text-xs opacity-65">{sp.hero_subtitle}</div>
                    ) : null}
                  </button>
                  <div className="flex shrink-0 items-center gap-1">
                    {editMode && canEdit ? (
                      <button
                        type="button"
                        onClick={async () => {
                          if (!window.confirm(`Delete subpage "${sp.title}" (${sp.route})?`)) return;
                          await deleteCustomPage(sp.route);
                          await refreshPages();
                          showToast(`Deleted subpage ${sp.title}`);
                        }}
                        title="Delete subpage"
                        className="rounded-lg p-1.5 text-red-300 hover:bg-red-500/15"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => flipTo(sp.route)}
                      aria-label={`Open ${sp.title}`}
                      className="rounded-lg p-1 opacity-60 hover:opacity-100"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Custom CMS Sections (Automatically inheriting active page theme!) */}
      {activeRoute !== '/admin' && activePage.custom_sections.length > 0 ? (
        <div>
          {activePage.custom_sections.map((sec, idx) => (
            <CmsSectionRenderer
              key={sec.id}
              route={activeRoute}
              section={sec}
              editMode={editMode && canEdit}
              canMoveUp={idx > 0}
              canMoveDown={idx < activePage.custom_sections.length - 1}
              onMoveUp={() => moveCustomSection(idx, -1)}
              onMoveDown={() => moveCustomSection(idx, 1)}
              onEdit={() => setSectionModal({ open: true, editing: sec })}
              onDelete={() =>
                updateDraft((prev) => ({
                  ...prev,
                  custom_sections: prev.custom_sections.filter((s) => s.id !== sec.id),
                }))
              }
            />
          ))}
        </div>
      ) : null}

      {/* Custom Right-Click Context Menu for FM (stays open at cursor until action or outside click) */}
      {editMode && canEdit && contextMenu ? (
        <div
          data-cms-ui="true"
          data-cms-context-menu="true"
          style={{ top: `${contextMenu.y}px`, left: `${contextMenu.x}px` }}
          className="fixed z-[165] w-60 rounded-2xl border border-white/12 bg-[#161619]/98 p-1.5 text-xs text-white shadow-2xl backdrop-blur-xl"
        >
          {/* Canvas Element Actions */}
          {contextMenu.canvasElId ? (() => {
            const el = (activePage.canvas_elements ?? []).find(
              (c) => c.id === contextMenu.canvasElId
            );
            if (!el) return null;
            return (
              <div className="space-y-0.5 pb-1">
                <div className="px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white/40 uppercase">
                  {el.kind === 'image' ? 'Image Container' : el.kind === 'divider' ? 'Divider' : 'Text Box'}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCanvasId(el.id);
                    setContextMenu(null);
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-white/85 hover:bg-white/10 hover:text-white"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  Inspect &amp; Style
                </button>
                <button
                  type="button"
                  onClick={() => {
                    duplicateCanvasElement(el);
                    setContextMenu(null);
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-white/85 hover:bg-white/10 hover:text-white"
                >
                  <Copy className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  Duplicate
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateCanvasElement(el.id, { zIndex: el.zIndex + 1 });
                    setContextMenu(null);
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-white/85 hover:bg-white/10 hover:text-white"
                >
                  <ArrowUp className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  Bring Forward (z{el.zIndex + 1})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateCanvasElement(el.id, { zIndex: Math.max(1, el.zIndex - 1) });
                    setContextMenu(null);
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-white/85 hover:bg-white/10 hover:text-white"
                >
                  <ArrowDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  Send Backward
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteCanvasElement(el.id);
                    setContextMenu(null);
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-red-300 hover:bg-red-500/15"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Delete Element
                </button>
                <div className="my-1 border-t border-white/10" />
              </div>
            );
          })() : null}

          {/* Coded Repeating Item Actions */}
          {contextMenu.itemKey && !contextMenu.canvasElId ? (
            <div className="space-y-0.5 pb-1">
              <div className="px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white/40 uppercase">
                List / Grid Item
              </div>
              <button
                type="button"
                onClick={() => {
                  const key = `add::${contextMenu.itemKey!}`;
                  const existing = activePage.image_overrides[key];
                  setEditingImage({
                    key,
                    originalSrc: existing?.src || '',
                    src: existing?.src || '',
                    alt: existing?.alt || '',
                    hidden: existing?.hidden ?? false,
                  });
                  setContextMenu(null);
                }}
                className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-white/85 hover:bg-white/10 hover:text-white"
              >
                <ImageIcon className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                Add / Edit Item Image
              </button>
              <button
                type="button"
                onClick={() => {
                  duplicateCodedItem(contextMenu.itemKey!);
                  setContextMenu(null);
                }}
                className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-white/85 hover:bg-white/10 hover:text-white"
              >
                <Copy className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                Duplicate Item
              </button>
              {contextMenu.cloneId ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      moveClonedItem(contextMenu.cloneId!, -1);
                      setContextMenu(null);
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-white/85 hover:bg-white/10 hover:text-white"
                  >
                    <ArrowUp className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                    Move Item Up
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      moveClonedItem(contextMenu.cloneId!, 1);
                      setContextMenu(null);
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-white/85 hover:bg-white/10 hover:text-white"
                  >
                    <ArrowDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                    Move Item Down
                  </button>
                </>
              ) : null}
              <button
                type="button"
                onClick={() => removeCodedItem(contextMenu.itemKey!, contextMenu.cloneId)}
                className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-red-300 hover:bg-red-500/15"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                {contextMenu.cloneId ? 'Delete Clone' : 'Hide Item'}
              </button>
              <div className="my-1 border-t border-white/10" />
            </div>
          ) : null}

          {/* Coded Section Actions */}
          {contextMenu.secKey ? (
            <div className="space-y-0.5 pb-1">
              <div className="px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white/40 uppercase">
                Section · {contextMenu.secKey}
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedCanvasId(null);
                  setStylingSectionKey(contextMenu.secKey!);
                  setContextMenu(null);
                }}
                className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-white/85 hover:bg-white/10 hover:text-white"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                Style Section
              </button>
              <button
                type="button"
                onClick={() => {
                  moveCodedSection(contextMenu.secKey!, -1);
                  setContextMenu(null);
                }}
                className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-white/85 hover:bg-white/10 hover:text-white"
              >
                <ArrowUp className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                Move Section Up
              </button>
              <button
                type="button"
                onClick={() => {
                  moveCodedSection(contextMenu.secKey!, 1);
                  setContextMenu(null);
                }}
                className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-white/85 hover:bg-white/10 hover:text-white"
              >
                <ArrowDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                Move Section Down
              </button>
              <button
                type="button"
                onClick={() => {
                  updateDraft((prev) => ({
                    ...prev,
                    hidden_sections: Array.from(
                      new Set([...prev.hidden_sections, contextMenu.secKey!])
                    ),
                  }));
                  setContextMenu(null);
                }}
                className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-white/65 hover:bg-white/10 hover:text-white"
              >
                <EyeOff className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                Hide Section
              </button>
              <div className="my-1 border-t border-white/10" />
            </div>
          ) : null}

          {/* Insert Here Actions */}
          <div className="space-y-0.5">
            <div className="px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white/40 uppercase">
              Insert Here
            </div>
            <button
              type="button"
              onClick={() => {
                addCanvasElement('textbox', { x: contextMenu.pageX, y: contextMenu.pageY });
                setContextMenu(null);
              }}
              className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-white/85 hover:bg-white/10 hover:text-white"
            >
              <Type className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              Add Text Box Here
            </button>
            <button
              type="button"
              onClick={() => {
                addCanvasElement('image', { x: contextMenu.pageX, y: contextMenu.pageY });
                setContextMenu(null);
              }}
              className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-white/85 hover:bg-white/10 hover:text-white"
            >
              <ImageIcon className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              Add Image Here
            </button>
            <button
              type="button"
              onClick={() => {
                addCanvasElement('divider', { x: contextMenu.pageX, y: contextMenu.pageY });
                setContextMenu(null);
              }}
              className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-white/85 hover:bg-white/10 hover:text-white"
            >
              <Minus className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              Add Divider Here
            </button>
          </div>
        </div>
      ) : null}

      {/* Existing Coded Section Style Inspector */}
      {editMode && canEdit && stylingSectionKey && !selectedCanvasElement ? (
        <aside
          data-cms-ui="true"
          className="fixed top-20 right-4 z-[115] w-80 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214]/95 text-white shadow-2xl backdrop-blur-xl"
        >
          <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3.5">
            <div>
              <div className="text-xs font-semibold text-white">Section Style</div>
              <div className="font-mono text-[10px] text-[#75757d]">{stylingSectionKey}</div>
            </div>
            <button
              type="button"
              onClick={() => setStylingSectionKey(null)}
              className="rounded-lg p-1 text-white/55 hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <div className="space-y-4 p-4 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <MonotoneColorPicker
                label="Background"
                value={activePage.section_styles?.[stylingSectionKey]?.bgColor ?? 'transparent'}
                allowTransparent
                quickSwatches={[pageTheme.bg, pageTheme.surface, pageTheme.accent]}
                onChange={(c) => updateSectionStyle(stylingSectionKey, { bgColor: c })}
              />
              <MonotoneColorPicker
                label="Border"
                value={activePage.section_styles?.[stylingSectionKey]?.borderColor || pageTheme.accent}
                allowTransparent
                quickSwatches={[pageTheme.accent, pageTheme.border, '#ffffff']}
                onChange={(c) =>
                  updateSectionStyle(stylingSectionKey, {
                    borderColor: c,
                    borderWidth: activePage.section_styles?.[stylingSectionKey]?.borderWidth || 1,
                  })
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <label className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#1c1c1f] px-3 py-1.5">
                <span className="text-[11px] text-white/50">Border px</span>
                <input
                  type="number"
                  min={0}
                  max={8}
                  value={activePage.section_styles?.[stylingSectionKey]?.borderWidth ?? 0}
                  onChange={(e) =>
                    updateSectionStyle(stylingSectionKey, {
                      borderWidth: Number(e.target.value) || 0,
                    })
                  }
                  className="w-12 bg-transparent text-right font-mono text-xs text-white outline-none"
                />
              </label>
              <label className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#1c1c1f] px-3 py-1.5">
                <span className="text-[11px] text-white/50">Pad Y</span>
                <input
                  type="number"
                  min={0}
                  max={180}
                  value={activePage.section_styles?.[stylingSectionKey]?.paddingY ?? 64}
                  onChange={(e) =>
                    updateSectionStyle(stylingSectionKey, {
                      paddingY: Number(e.target.value) || 0,
                    })
                  }
                  className="w-12 bg-transparent text-right font-mono text-xs text-white outline-none"
                />
              </label>
            </div>
            <button
              type="button"
              onClick={() => updateSectionStyle(stylingSectionKey, null)}
              className="w-full rounded-full border border-white/12 bg-white/5 py-2 text-xs font-medium text-white/75 hover:bg-white/10 hover:text-white"
            >
              Reset Section Style
            </button>
          </div>
        </aside>
      ) : null}

      {/* Visual Inspector for Selected Text Box / Image Container */}
      {editMode && canEdit && selectedCanvasElement ? (
        <CmsElementInspector
          route={activeRoute}
          element={selectedCanvasElement}
          onChange={(patch) => updateCanvasElement(selectedCanvasElement.id, patch)}
          onDuplicate={() => duplicateCanvasElement(selectedCanvasElement)}
          onDelete={() => deleteCanvasElement(selectedCanvasElement.id)}
          onClose={() => setSelectedCanvasId(null)}
        />
      ) : null}

      {/* Monotone Floating Inline Formatting Bar */}
      {activeInlineKey && toolbarPos ? (
        <div
          data-cms-ui="true"
          style={{ top: toolbarPos.top, left: toolbarPos.left }}
          className="fixed z-[135] flex items-center gap-1 rounded-full border border-white/15 bg-[#121214]/95 px-2.5 py-1.5 text-xs text-white shadow-2xl backdrop-blur-xl"
        >
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              applyFormat('bold');
            }}
            title="Bold"
            className="rounded-full p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
          >
            <Bold className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              applyFormat('italic');
            }}
            title="Italic"
            className="rounded-full p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
          >
            <Italic className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              applyFormat('strikeThrough');
            }}
            title="Strikethrough"
            className="rounded-full p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
          >
            <Strikethrough className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              const url = window.prompt('Enter link URL (https://...)');
              if (url) applyFormat('createLink', url);
            }}
            title="Add Link"
            className="rounded-full p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
          >
            <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              const input = window.prompt(
                'Enter Google Font name or link (e.g. Playfair Display, Orbitron, or https://fonts.google.com/specimen/...):'
              );
              if (!input || !activeInlineKey) return;
              const cssFamily = ensureGoogleFontLoaded(input);
              if (!cssFamily) return;
              if (activeEditableElRef.current) {
                activeEditableElRef.current.style.fontFamily = cssFamily;
              }
              updateDraft((prev) => ({
                ...prev,
                text_overrides: {
                  ...prev.text_overrides,
                  [activeInlineKey]: {
                    text: activeEditableElRef.current?.textContent ?? '',
                    html: sanitizeInlineHtml(activeEditableElRef.current?.innerHTML ?? ''),
                    fontFamily: cssFamily,
                  },
                },
              }));
              showToast(`Loaded Google Font: ${cssFamily.split(',')[0].replace(/'/g, '')}`);
            }}
            title="Set Google Font (name or URL)"
            className="rounded-full px-2 py-1 text-[11px] font-medium text-white/80 hover:bg-white/10 hover:text-white"
          >
            Font
          </button>
          <span className="mx-1 h-4 w-px bg-white/15" />
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              resetActiveInline();
            }}
            className="rounded-full px-2.5 py-1 text-[11px] text-white/60 hover:bg-white/10 hover:text-white"
          >
            Reset
          </button>
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              commitActiveInline();
            }}
            className="inline-flex items-center gap-1 rounded-full bg-[#efefef] px-3 py-1 text-[11px] font-semibold text-[#0b0b0c] hover:bg-white"
          >
            <Check className="h-3 w-3" aria-hidden="true" />
            Done
          </button>
        </div>
      ) : null}

      {/* Monotone Toast */}
      {toast ? (
        <div
          data-cms-ui="true"
          className="fixed bottom-20 left-1/2 z-[130] -translate-x-1/2 rounded-full border border-white/15 bg-[#121214]/95 px-5 py-2 text-xs font-medium text-white shadow-2xl backdrop-blur-xl"
        >
          {toast}
        </div>
      ) : null}

      {/* Monotone Floating FM Edit Dock */}
      {canEdit ? (
        <div
          data-cms-ui="true"
          className="fixed right-4 bottom-4 z-[110] flex flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-white/[0.08] bg-[#121214]/95 px-2 py-1.5 text-[11px] text-white shadow-2xl backdrop-blur-xl"
        >
          <button
            type="button"
            onClick={() => {
              const next = !editMode;
              setEditMode(next);
              if (next) setOutlineOpen(true);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-semibold transition ${
              editMode
                ? 'bg-[#efefef] text-[#0b0b0c]'
                : 'bg-white/10 text-white hover:bg-white/15'
            }`}
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            {editMode ? 'Editing' : 'Edit Page'}
          </button>

          {editMode ? (
            <>
              <button
                type="button"
                onClick={undo}
                disabled={!canUndo}
                title="Undo (Ctrl+Z)"
                className="rounded-full p-1.5 text-white/75 transition hover:bg-white/10 hover:text-white disabled:opacity-30"
              >
                <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={redo}
                disabled={!canRedo}
                title="Redo (Ctrl+Shift+Z)"
                className="rounded-full p-1.5 text-white/75 transition hover:bg-white/10 hover:text-white disabled:opacity-30"
              >
                <Redo2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setOutlineOpen((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium transition ${
                  outlineOpen
                    ? 'bg-white/15 text-white'
                    : 'text-white/75 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                Outline
              </button>

              <button
                type="button"
                onClick={() => setSnapEnabled((v) => !v)}
                title={snapEnabled ? 'Smart Snap Guides: ON (hold Alt to bypass)' : 'Smart Snap Guides: OFF'}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 font-medium transition ${
                  snapEnabled
                    ? 'bg-white/15 text-white'
                    : 'text-white/50 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Magnet className="h-3.5 w-3.5" aria-hidden="true" />
                Snap
              </button>

              <button
                type="button"
                onClick={() => addCanvasElement('textbox')}
                className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 font-medium text-white/85 transition hover:bg-white/10 hover:text-white"
              >
                <Type className="h-3.5 w-3.5" aria-hidden="true" />
                + Text
              </button>

              <button
                type="button"
                onClick={() => addCanvasElement('image')}
                className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 font-medium text-white/85 transition hover:bg-white/10 hover:text-white"
              >
                <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                + Image
              </button>

              <button
                type="button"
                onClick={() => addCanvasElement('divider')}
                className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 font-medium text-white/85 transition hover:bg-white/10 hover:text-white"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                + Divider
              </button>

              <button
                type="button"
                onClick={() => setSubpageModalOpen(true)}
                className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 font-medium text-white/85 transition hover:bg-white/10 hover:text-white"
              >
                <FilePlus className="h-3.5 w-3.5" aria-hidden="true" />
                + Subpage
              </button>

              {isDirty ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      if (activeEditableElRef.current) commitActiveInline();
                      discardDraft();
                    }}
                    className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-white/60 transition hover:bg-white/10 hover:text-white"
                  >
                    <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Discard
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (activeEditableElRef.current) commitActiveInline();
                      setPublishModalOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#efefef] px-4 py-1.5 font-semibold text-[#0b0b0c] transition hover:bg-white"
                  >
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    Publish
                  </button>
                </>
              ) : null}
            </>
          ) : null}

          <button
            type="button"
            onClick={() => void openHistory()}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium text-white/75 transition hover:bg-white/10 hover:text-white"
          >
            <History className="h-3.5 w-3.5" aria-hidden="true" />
            Backups
          </button>

          <button
            type="button"
            onClick={() => flipTo('/admin')}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium text-white/75 transition hover:bg-white/10 hover:text-white"
          >
            <Shield className="h-3.5 w-3.5" aria-hidden="true" />
            Portal
          </button>
        </div>
      ) : null}

      {/* Draggable Floating Page Outline Panel (Consistent #121214 surface) */}
      {editMode && outlineOpen ? (
        <aside
          data-cms-ui="true"
          style={{ left: `${outlinePos.x}px`, top: `${outlinePos.y}px` }}
          className="fixed z-[105] flex max-h-[72vh] w-72 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214]/95 text-white shadow-2xl backdrop-blur-xl"
        >
          <div
            onPointerDown={startDragOutline}
            title="Drag to move Outline anywhere"
            className="flex cursor-grab items-center justify-between border-b border-white/10 px-4 py-3 select-none active:cursor-grabbing"
          >
            <div className="flex items-center gap-2">
              <GripHorizontal className="h-3.5 w-3.5 text-white/45" aria-hidden="true" />
              <div>
                <div className="text-xs font-semibold text-white">Page Outline</div>
                <div className="font-mono text-[10px] text-white/45">
                  Theme: {pageTheme.label}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOutlineOpen(false)}
              className="rounded-lg p-1 text-white/50 hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-3 text-xs">
            {/* Quick Insert Actions */}
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => addCanvasElement('textbox')}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#1a1a1e] py-2 text-[11px] font-medium text-white hover:bg-white/15"
              >
                <Type className="h-3.5 w-3.5" aria-hidden="true" />
                Text Box
              </button>
              <button
                type="button"
                onClick={() => addCanvasElement('image')}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#1a1a1e] py-2 text-[11px] font-medium text-white hover:bg-white/15"
              >
                <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                Image Box
              </button>
              <button
                type="button"
                onClick={() => addCanvasElement('divider')}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#1a1a1e] py-2 text-[11px] font-medium text-white hover:bg-white/15"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                Divider
              </button>
              <button
                type="button"
                onClick={() => setSubpageModalOpen(true)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#1a1a1e] py-2 text-[11px] font-medium text-white hover:bg-white/15"
              >
                <FilePlus className="h-3.5 w-3.5" aria-hidden="true" />
                Subpage
              </button>
            </div>

            {/* Canvas Layers (Text Boxes & Image Containers) */}
            {(activePage.canvas_elements ?? []).length > 0 ? (
              <div>
                <div className="mb-1.5 px-1 text-[10px] font-semibold tracking-wider text-white/40 uppercase">
                  Canvas Layers ({activePage.canvas_elements.length})
                </div>
                <div className="space-y-1">
                  {activePage.canvas_elements.map((el) => (
                    <div
                      key={el.id}
                      className={`flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 ${
                        selectedCanvasId === el.id ? 'bg-white/15 text-white' : 'bg-white/[0.03] text-white/80 hover:bg-white/10'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCanvasId(el.id);
                          window.scrollTo({ top: Math.max(0, el.y - 140), behavior: 'smooth' });
                        }}
                        className="flex min-w-0 items-center gap-2 truncate text-left"
                      >
                        {el.kind === 'image' ? (
                          <ImageIcon className="h-3.5 w-3.5 shrink-0 opacity-65" aria-hidden="true" />
                        ) : (
                          <Type className="h-3.5 w-3.5 shrink-0 opacity-65" aria-hidden="true" />
                        )}
                        <span className="truncate">
                          {el.kind === 'image' ? el.imageAlt || 'Image Container' : el.heading || 'Text Box'}
                        </span>
                      </button>
                      <span className="font-mono text-[10px] text-white/40">z{el.zIndex}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Coded Sections (Reorder, Style, Hide/Show) */}
            <div>
              <div className="mb-1.5 flex items-center justify-between px-1">
                <span className="text-[10px] font-semibold tracking-wider text-white/40 uppercase">
                  Page Sections
                </span>
                {(activePage.hidden_items ?? []).length > 0 ? (
                  <button
                    type="button"
                    onClick={() => updateDraft((prev) => ({ ...prev, hidden_items: [] }))}
                    className="text-[10px] text-white/60 underline hover:text-white"
                  >
                    Restore {(activePage.hidden_items ?? []).length} items
                  </button>
                ) : null}
              </div>
              <div className="space-y-1">
                {orderedCodedSections.map((sec, idx) => {
                  const hidden = activePage.hidden_sections.includes(sec.key);
                  return (
                    <div
                      key={sec.key}
                      className={`flex items-center justify-between gap-1 rounded-xl px-2 py-1.5 hover:bg-white/5 ${
                        stylingSectionKey === sec.key ? 'bg-white/10' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => scrollToSection(sec.key)}
                        className={`min-w-0 flex-1 truncate text-left ${
                          hidden ? 'text-white/35 line-through' : 'text-white/85 hover:text-white'
                        }`}
                      >
                        {sec.label}
                      </button>
                      <div className="flex shrink-0 items-center gap-0.5">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveCodedSection(sec.key, -1)}
                          title="Move section up"
                          className="rounded p-1 text-white/45 hover:bg-white/10 hover:text-white disabled:opacity-20"
                        >
                          <ArrowUp className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === orderedCodedSections.length - 1}
                          onClick={() => moveCodedSection(sec.key, 1)}
                          title="Move section down"
                          className="rounded p-1 text-white/45 hover:bg-white/10 hover:text-white disabled:opacity-20"
                        >
                          <ArrowDown className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCanvasId(null);
                            setStylingSectionKey((cur) => (cur === sec.key ? null : sec.key));
                          }}
                          title="Style section (background, border, padding)"
                          className={`rounded p-1 hover:bg-white/10 hover:text-white ${
                            stylingSectionKey === sec.key ? 'text-white' : 'text-white/45'
                          }`}
                        >
                          <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateDraft((prev) => ({
                              ...prev,
                              hidden_sections: hidden
                                ? prev.hidden_sections.filter((k) => k !== sec.key)
                                : [...prev.hidden_sections, sec.key],
                            }))
                          }
                          title={hidden ? 'Restore section' : 'Hide section'}
                          className="rounded p-1 text-white/45 hover:bg-white/10 hover:text-white"
                        >
                          {hidden ? (
                            <EyeOff className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            <Eye className="h-3 w-3" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Custom Flow Sections */}
            {activePage.custom_sections.length > 0 ? (
              <div>
                <div className="mb-1.5 px-1 text-[10px] font-semibold tracking-wider text-white/40 uppercase">
                  Added Sections
                </div>
                <div className="space-y-1">
                  {activePage.custom_sections.map((sec, idx) => (
                    <div
                      key={sec.id}
                      className="flex items-center justify-between gap-1 rounded-xl bg-white/[0.04] px-2.5 py-1.5"
                    >
                      <button
                        type="button"
                        onClick={() => setSectionModal({ open: true, editing: sec })}
                        className="truncate text-left text-white/90 hover:text-white"
                      >
                        {sec.heading || sec.type}
                      </button>
                      <div className="flex shrink-0 items-center gap-0.5">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveCustomSection(idx, -1)}
                          className="rounded p-1 text-white/50 hover:bg-white/10 hover:text-white disabled:opacity-25"
                        >
                          <ArrowUp className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === activePage.custom_sections.length - 1}
                          onClick={() => moveCustomSection(idx, 1)}
                          className="rounded p-1 text-white/50 hover:bg-white/10 hover:text-white disabled:opacity-25"
                        >
                          <ArrowDown className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateDraft((prev) => ({
                              ...prev,
                              custom_sections: prev.custom_sections.filter((s) => s.id !== sec.id),
                            }))
                          }
                          className="rounded p-1 text-white/45 hover:bg-white/10 hover:text-white"
                        >
                          <Trash2 className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </aside>
      ) : null}

      {/* Create Subpage Modal */}
      {subpageModalOpen ? (
        <div
          data-cms-ui="true"
          className="fixed inset-0 z-[125] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#121214] p-6 text-white shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold">Add Subpage</h3>
              <button
                type="button"
                onClick={() => setSubpageModalOpen(false)}
                className="rounded-lg p-1 text-white/50 hover:bg-white/10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-1 text-xs text-[#8a8a93]">
              Inherits the <strong>{pageTheme.label}</strong> style automatically under{' '}
              <code className="text-white/80">{activeRoute}</code>.
            </p>
            <div className="mt-4 space-y-3 text-xs">
              <input
                type="text"
                value={subpageTitle}
                onChange={(e) => setSubpageTitle(e.target.value)}
                placeholder="Subpage Title (e.g. Rituals & Relics)"
                className="w-full rounded-full border border-white/10 bg-[#1e1e22] px-4 py-2.5 text-white outline-none"
              />
              <input
                type="text"
                value={subpageSlug}
                onChange={(e) => setSubpageSlug(e.target.value)}
                placeholder="url-slug (e.g. rituals)"
                className="w-full rounded-full border border-white/10 bg-[#1e1e22] px-4 py-2.5 font-mono text-white outline-none"
              />
              <input
                type="text"
                value={subpageSubtitle}
                onChange={(e) => setSubpageSubtitle(e.target.value)}
                placeholder="Optional motto or subtitle"
                className="w-full rounded-full border border-white/10 bg-[#1e1e22] px-4 py-2.5 text-white outline-none"
              />
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSubpageModalOpen(false)}
                className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/75 hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!subpageTitle.trim() || !subpageSlug.trim()}
                onClick={() => void handleCreateSubpage()}
                className="rounded-full bg-[#efefef] px-5 py-2 text-xs font-semibold text-[#0b0b0c] hover:bg-white disabled:opacity-40"
              >
                Create &amp; Publish Subpage
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Monotone Coded Image Replacement Modal */}
      {editingImage ? (
        <div
          data-cms-ui="true"
          className="fixed inset-0 z-[125] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#121214] p-6 text-white shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold">Replace Image</h3>
              <button
                type="button"
                onClick={() => setEditingImage(null)}
                className="rounded-lg p-1 text-white/50 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div className="flex items-center gap-2">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#efefef] px-4 py-2 font-semibold text-[#0b0b0c] hover:bg-white">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  {imgUploading ? 'Uploading...' : 'Upload Image'}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      setImgUploading(true);
                      try {
                        const url = await uploadCmsImage(f, activeRoute);
                        setEditingImage((im) => (im ? { ...im, src: url, hidden: false } : null));
                      } finally {
                        setImgUploading(false);
                      }
                    }}
                  />
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setEditingImage((im) => (im ? { ...im, hidden: !im.hidden } : null))
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-white/80 hover:bg-white/10"
                >
                  {editingImage.hidden ? (
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {editingImage.hidden ? 'Hidden' : 'Hide'}
                </button>
              </div>
              <input
                type="text"
                value={editingImage.src}
                onChange={(e) =>
                  setEditingImage((im) => (im ? { ...im, src: e.target.value } : null))
                }
                placeholder="Image URL"
                className="w-full rounded-full border border-white/10 bg-[#1c1c1f] px-4 py-2.5 text-xs text-white outline-none focus:border-white/30"
              />
              <input
                type="text"
                value={editingImage.alt}
                onChange={(e) =>
                  setEditingImage((im) => (im ? { ...im, alt: e.target.value } : null))
                }
                placeholder="Alt description"
                className="w-full rounded-full border border-white/10 bg-[#1c1c1f] px-4 py-2.5 text-xs text-white outline-none focus:border-white/30"
              />
              {editingImage.src && !editingImage.hidden ? (
                <img
                  src={editingImage.src}
                  alt={editingImage.alt}
                  className="max-h-44 w-full rounded-xl border border-white/10 object-cover"
                />
              ) : null}
            </div>
            <div className="mt-5 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  updateDraft((prev) => {
                    const next = { ...prev.image_overrides };
                    delete next[editingImage.key];
                    return { ...prev, image_overrides: next };
                  });
                  setEditingImage(null);
                }}
                className="text-xs text-white/55 hover:text-white"
              >
                Restore Original
              </button>
              <button
                type="button"
                disabled={imgUploading}
                onClick={async () => {
                  setImgUploading(true);
                  try {
                    let finalSrc = editingImage.src;
                    if (finalSrc && !editingImage.hidden) {
                      const res = await mirrorExternalImageUrl(finalSrc, activeRoute);
                      finalSrc = res.url;
                      if (res.mirrored) {
                        showToast('Saved permanent image copy to Supabase Storage');
                      }
                    }
                    updateDraft((prev) => ({
                      ...prev,
                      image_overrides: {
                        ...prev.image_overrides,
                        [editingImage.key]: {
                          src: finalSrc,
                          alt: editingImage.alt,
                          hidden: editingImage.hidden,
                        },
                      },
                    }));
                    setEditingImage(null);
                  } finally {
                    setImgUploading(false);
                  }
                }}
                className="rounded-full bg-[#efefef] px-5 py-2 text-xs font-semibold text-[#0b0b0c] hover:bg-white disabled:opacity-50"
              >
                {imgUploading ? 'Saving...' : 'Apply'}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Publish Confirmation Modal */}
      {publishModalOpen ? (
        <div
          data-cms-ui="true"
          className="fixed inset-0 z-[125] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#121214] p-6 text-white shadow-2xl">
            <h3 className="text-base font-semibold">Publish Changes</h3>
            <p className="mt-1.5 text-xs text-white/55">
              A versioned backup snapshot is automatically recorded so you can restore in one click.
            </p>
            <input
              type="text"
              value={saveSummary}
              onChange={(e) => setSaveSummary(e.target.value)}
              placeholder="Summary of changes"
              className="mt-4 w-full rounded-full border border-white/10 bg-[#1c1c1f] px-4 py-2.5 text-xs text-white outline-none focus:border-white/30"
            />
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPublishModalOpen(false)}
                className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/75 hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => void handlePublish()}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#efefef] px-5 py-2 text-xs font-semibold text-[#0b0b0c] hover:bg-white disabled:opacity-50"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                {saving ? 'Publishing...' : 'Publish'}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Backup History Drawer */}
      {historyOpen ? (
        <div
          data-cms-ui="true"
          className="fixed inset-0 z-[125] flex justify-end bg-black/65 backdrop-blur-sm"
        >
          <div className="flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#111113] text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <h3 className="text-sm font-semibold">Backup History</h3>
                <div className="font-mono text-[11px] text-white/45">{activeRoute}</div>
              </div>
              <button
                type="button"
                onClick={() => setHistoryOpen(false)}
                className="rounded-lg p-1 text-white/50 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 space-y-2.5 overflow-y-auto p-5 text-xs">
              {revisions.length === 0 ? (
                <p className="text-white/50">
                  No backup snapshots recorded for this page yet. Publish an edit to create the
                  first snapshot.
                </p>
              ) : (
                revisions.map((rev) => (
                  <div
                    key={rev.id}
                    className="space-y-2 rounded-xl border border-white/10 bg-[#18181b] p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-semibold text-white">v{rev.version_num}</span>
                      <span className="text-[11px] text-white/45">
                        {new Date(rev.created_at).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-white/85">{rev.change_summary}</p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-mono text-[11px] text-white/45">
                        {rev.editor_name}
                      </span>
                      <button
                        type="button"
                        onClick={async () => {
                          await rollbackToRevision(rev);
                          const updated = await fetchRevisions(activeRoute);
                          setRevisions(updated);
                          showToast(`Restored page to v${rev.version_num}`);
                        }}
                        className="inline-flex items-center gap-1 rounded-full bg-[#efefef] px-3 py-1 text-[11px] font-semibold text-[#0b0b0c] hover:bg-white"
                      >
                        <RotateCcw className="h-3 w-3" aria-hidden="true" />
                        Restore
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="border-t border-white/10 p-4">
              <button
                type="button"
                onClick={async () => {
                  updateDraft(() => createEmptyPageRecord(activeRoute));
                  setHistoryOpen(false);
                  showToast('Staged clean reset: click Publish to restore original code');
                }}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 py-2 text-xs font-medium text-white/80 hover:bg-white/15 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Page to Original Default
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Section Builder Modal */}
      {sectionModal.open ? (
        <div data-cms-ui="true">
          <CmsSectionEditorModal
            route={activeRoute}
            initial={sectionModal.editing}
            onClose={() => setSectionModal({ open: false, editing: null })}
            onSave={(sec) => {
              updateDraft((prev) => {
                const exists = prev.custom_sections.some((s) => s.id === sec.id);
                return {
                  ...prev,
                  custom_sections: exists
                    ? prev.custom_sections.map((s) => (s.id === sec.id ? sec : s))
                    : [...prev.custom_sections, sec],
                };
              });
              setSectionModal({ open: false, editing: null });
            }}
          />
        </div>
      ) : null}
    </div>
  );
}
