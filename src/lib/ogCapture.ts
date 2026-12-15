import { uploadCmsImage } from './cmsStore';
import type { CmsPageRecord } from '../types/cms';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load hero image: ${src}`));
    img.src = src;
  });
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number
) {
  const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
  const canvasRatio = w / h;
  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;

  if (imgRatio > canvasRatio) {
    sw = img.naturalHeight * canvasRatio;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / canvasRatio;
    sy = (img.naturalHeight - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
}

/**
 * Checks if the hero section of the current page has any FM image or text edits.
 */
export function hasHeroOverrides(rootEl: HTMLElement | null, page: CmsPageRecord): boolean {
  if (!rootEl) return false;
  if (page.is_custom_page && page.hero_image_url) return true;
  const heroSec = rootEl.querySelector<HTMLElement>('section');
  if (!heroSec) return false;

  const heroImgs = Array.from(heroSec.querySelectorAll<HTMLImageElement>('img[data-cms-img-key]')).filter(
    (img) => !img.closest('header, nav')
  );
  for (const img of heroImgs) {
    const k = img.getAttribute('data-cms-img-key');
    if (k && page.image_overrides[k]) return true;
  }

  const heroTexts = Array.from(heroSec.querySelectorAll<HTMLElement>('[data-cms-text-key]')).filter(
    (el) => !el.closest('header, nav')
  );
  for (const el of heroTexts) {
    const k = el.getAttribute('data-cms-text-key');
    if (k && page.text_overrides[k]) return true;
  }

  return false;
}

/**
 * Renders a 1200x630 OpenGraph image directly from the live Hero section's
 * background image + display title + motto text, then uploads it to Supabase Storage
 * (`cms-media/og/...`) so Discord/Twitter embeds reflect hero edits immediately.
 */
export async function captureAndUploadHeroOg(
  rootEl: HTMLElement | null,
  route: string,
  page: CmsPageRecord
): Promise<string | null> {
  if (!rootEl) return null;
  const heroSec = rootEl.querySelector<HTMLElement>('section');
  if (!heroSec) return null;

  // 1. Find hero background image (ignoring navbar logos)
  const heroImgEl = Array.from(heroSec.querySelectorAll<HTMLImageElement>('img')).find(
    (img) =>
      !img.closest('header, nav') &&
      !img.closest('[data-cms-ui]') &&
      img.style.display !== 'none' &&
      Boolean(img.getAttribute('src'))
  );
  const heroSrc = heroImgEl?.currentSrc || heroImgEl?.getAttribute('src') || page.hero_image_url || '';

  // 2. Find hero display title (big watermark span or hero h1) and optional motto/subtitle <p>
  let titleText = '';
  let titleFont = "'Plus Jakarta Sans', system-ui, sans-serif";
  let titleUppercase = true;
  let bestSize = 0;

  const candidates = Array.from(heroSec.querySelectorAll<HTMLElement>('h1, h2, span')).filter(
    (el) => !el.closest('header, nav') && !el.closest('[data-cms-ui]') && (el.textContent ?? '').trim().length > 0
  );
  for (const el of candidates) {
    const cs = window.getComputedStyle(el);
    const fs = parseFloat(cs.fontSize) || 0;
    if (fs > bestSize) {
      bestSize = fs;
      titleText = (el.textContent ?? '').replace(/\s+/g, ' ').trim();
      titleFont = cs.fontFamily || titleFont;
      titleUppercase = cs.textTransform === 'uppercase';
    }
  }
  if (!titleText && page.title) {
    titleText = page.title;
  }

  const subtitleEl = Array.from(heroSec.querySelectorAll<HTMLElement>('p')).find(
    (p) => !p.closest('header, nav') && !p.closest('[data-cms-ui]') && (p.textContent ?? '').trim().length > 0
  );
  const subtitleText =
    (subtitleEl?.textContent ?? '').replace(/\s+/g, ' ').trim() || page.hero_subtitle || '';
  const subtitleFont = subtitleEl
    ? window.getComputedStyle(subtitleEl).fontFamily
    : "'Cormorant Garamond', Georgia, serif";

  // 3. Draw 1200x630 canvas
  const W = 1200;
  const H = 630;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const bgColor = window.getComputedStyle(heroSec).backgroundColor || '#07090f';
  ctx.fillStyle = bgColor === 'rgba(0, 0, 0, 0)' ? '#07090f' : bgColor;
  ctx.fillRect(0, 0, W, H);

  if (heroSrc) {
    try {
      const loaded = await loadImage(heroSrc);
      drawCoverImage(ctx, loaded, W, H);
    } catch {
      // If cross-origin image fails to load onto canvas, keep solid background
    }
  }

  // Subtle top + bottom vignette matching the hero overlays
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, 'rgba(7, 9, 15, 0.35)');
  grad.addColorStop(0.45, 'rgba(7, 9, 15, 0.18)');
  grad.addColorStop(1, 'rgba(7, 9, 15, 0.88)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Draw big hero title
  if (titleText) {
    const displayTitle = titleUppercase ? titleText.toUpperCase() : titleText;
    let fontSize = displayTitle.length > 22 ? 68 : displayTitle.length > 12 ? 96 : 148;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `900 ${fontSize}px ${titleFont}`;
    while (ctx.measureText(displayTitle).width > W - 120 && fontSize > 38) {
      fontSize -= 4;
      ctx.font = `900 ${fontSize}px ${titleFont}`;
    }

    const ty = subtitleText ? H * 0.48 : H * 0.52;
    const textGrad = ctx.createLinearGradient(0, ty - fontSize * 0.55, 0, ty + fontSize * 0.55);
    textGrad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
    textGrad.addColorStop(0.65, 'rgba(255, 255, 255, 0.72)');
    textGrad.addColorStop(1, 'rgba(255, 255, 255, 0.28)');

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
    ctx.shadowBlur = 24;
    ctx.fillStyle = textGrad;
    ctx.fillText(displayTitle, W / 2, ty);
    ctx.restore();
  }

  // Draw subtitle / motto near bottom center
  if (subtitleText) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `500 22px ${subtitleFont}`;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
    ctx.shadowBlur = 12;
    const cleanSub = subtitleText.length > 90 ? `${subtitleText.slice(0, 87)}...` : subtitleText;
    ctx.fillText(cleanSub, W / 2, H - 56);
    ctx.restore();
  }

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((b) => resolve(b), 'image/jpeg', 0.9)
  );
  if (!blob) return null;

  const slug = route === '/' ? 'home' : route.replace(/^\/+/, '').replace(/[^a-z0-9-]/gi, '-');
  const file = new File([blob], `og-${slug}-${Date.now()}.jpg`, { type: 'image/jpeg' });
  return uploadCmsImage(file, 'og');
}
