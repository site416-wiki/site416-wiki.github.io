const loadedFamilies = new Set<string>();

/**
 * Extracts a clean Google Font family name from either:
 * - A plain font name: "Playfair Display", "Orbitron"
 * - A Google Fonts CSS URL: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&display=swap"
 * - A Google Fonts specimen URL: "https://fonts.google.com/specimen/Space+Grotesk"
 */
export function parseGoogleFontInput(raw: string): { family: string; stylesheetUrl: string } | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // CSS URL: https://fonts.googleapis.com/css2?family=Name+Here...
  if (trimmed.includes('fonts.googleapis.com')) {
    const m = trimmed.match(/family=([^&:]+)/i);
    if (!m) return null;
    const family = decodeURIComponent(m[1].replace(/\+/g, ' ')).trim();
    return { family, stylesheetUrl: trimmed };
  }

  // Specimen URL: https://fonts.google.com/specimen/Name+Here
  if (trimmed.includes('fonts.google.com/specimen/')) {
    const part = trimmed.split('/specimen/')[1]?.split(/[/?#]/)[0];
    if (!part) return null;
    const family = decodeURIComponent(part.replace(/\+/g, ' ')).trim();
    const encoded = encodeURIComponent(family).replace(/%20/g, '+');
    return {
      family,
      stylesheetUrl: `https://fonts.googleapis.com/css2?family=${encoded}:ital,wght@0,400;0,600;0,700;1,400&display=swap`,
    };
  }

  // Plain font family name (strip quotes if pasted from CSS)
  const family = trimmed.replace(/^['"]|['"]$/g, '').split(',')[0].trim();
  if (!family || family === 'auto' || family.toLowerCase() === 'inherit') return null;
  const encoded = encodeURIComponent(family).replace(/%20/g, '+');
  return {
    family,
    stylesheetUrl: `https://fonts.googleapis.com/css2?family=${encoded}:ital,wght@0,400;0,600;0,700;1,400&display=swap`,
  };
}

export function ensureGoogleFontLoaded(rawOrCssFamily: string): string | null {
  const parsed = parseGoogleFontInput(rawOrCssFamily);
  if (!parsed) return null;

  const key = parsed.family.toLowerCase();
  const BUILTIN = new Set([
    'plus jakarta sans',
    'cinzel',
    'cormorant garamond',
    'chakra petch',
    'jetbrains mono',
    'georgia',
    'times new roman',
    'caveat',
    'great vibes',
    'dancing script',
    'sans-serif',
    'serif',
    'monospace',
  ]);

  if (!BUILTIN.has(key) && !loadedFamilies.has(key) && typeof document !== 'undefined') {
    loadedFamilies.add(key);
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = parsed.stylesheetUrl;
    link.setAttribute('data-cms-gfont', parsed.family);
    document.head.appendChild(link);
  }

  return `'${parsed.family}', sans-serif`;
}
