import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve(process.cwd(), 'dist');
const BASE_URL = 'https://site416-wiki.github.io';
const DYNAMIC_OG_BASE = 'https://epophbfakokezttltugg.supabase.co/functions/v1/og';

const ROUTES = [
  {
    route: 'ec',
    title: 'Ethics Committee · Site-416',
    description:
      'Internal governing body maintaining ethical integrity across Site-416, backed by MTF Omega-1 and the Foreign Affairs Division.',
    og: 'og-ec.jpg',
    favicon: '/images/ec-logo.png',
    color: '#0b0c10',
  },
  {
    route: 'ec/fad',
    title: 'Foreign Affairs Division · Site-416',
    description:
      'Disciplina et aequitas. Ethics Committee division managing Groups of Interest, keycard clearances, and public affairs.',
    og: 'og-fad.jpg',
    favicon: '/images/fad-logo.png',
    color: '#071115',
  },
  {
    route: 'ica',
    title: 'Internal Compliance Authority · Site-416',
    description:
      'Audacibus annue coeptis. Primary law enforcement and judicial affairs body alongside CoTA and Beta-1 Cauterizers.',
    og: 'og-ica.jpg',
    favicon: '/images/ica-logo.png',
    color: '#140709',
  },
  {
    route: 'cdrp',
    title: 'Class-D Reform Programme · Site-416',
    description:
      'Class-D rehabilitation, TYPE-I through TYPE-IV classification, Correctional Office, and searchable Designation Registry.',
    og: 'og-cdrp.jpg',
    favicon: '/images/cdrp-logo.png',
    color: '#140f06',
  },
  {
    route: 'cdrp/tsb',
    title: 'The Shark Biters · Class-D Gangs · Site-416',
    description:
      'Everyone here is a shark; we are the ones willing to bite back at the hand that harms us. Class-D syndicate across Bite Force, Hammerhead, and Shark Eyes.',
    og: 'og-tsb.jpg',
    favicon: '/images/tsb-logo.png',
    color: '#060a10',
  },
  {
    route: 'cdrp/tbb',
    title: 'The Black Bargain · Class-D Gangs · Site-416',
    description:
      'No Chains. No Masters. Only Bargains. Revolutionary Class-D syndicate built around The Trader across Mainforce, TBB-C, and TBB-I.',
    og: 'og-tbb.jpg',
    favicon: '/images/tbb-logo.png',
    color: '#0a0806',
  },
  {
    route: 'cdrp/tpr',
    title: 'The Pale Rose · Class-D Gangs · Site-416',
    description:
      'Crescite et Vincite. Revolutionary Class-D faction across Iron Bloom, The Pale Bar, Combative Division, and The Hollow Oak.',
    og: 'og-tpr.jpg',
    favicon: '/images/tpr-logo.png',
    color: '#09090b',
  },
  {
    route: 'dri',
    title: 'Develon Research Institute · Site-416',
    description:
      'Research is the spark that ignites progress. Anomalous study, EIR, Develon Security Division, and official handbook.',
    og: 'og-dri.jpg',
    favicon: '/images/dri-logo.png',
    color: '#06120a',
  },
  {
    route: 'ami',
    title: 'Archangel Medical Institute · Site-416',
    description:
      'Official medical department of Site-416 across General Practice, Surgery, Psychiatry, and combative Sentinels / C.A.S.T.',
    og: 'og-ami.jpg',
    favicon: '/images/ami-logo.png',
    color: '#0d0a16',
  },
  {
    route: 'raisa',
    title: 'RAISA · Site-416',
    description:
      'Recordkeeping and Information Security Administration safeguarding Foundation databases and Level 0 to Level 5 keycard protocols.',
    og: 'og-raisa.jpg',
    favicon: '/images/raisa-logo.png',
    color: '#0c0c0a',
  },
  {
    route: 'ipb',
    title: 'Internal Press Bureau · Site-416',
    description:
      'Weekly Site-416 newsletter, interviews, event photojournalism, and broadcast coverage.',
    og: 'og-ipb.jpg',
    favicon: '/images/ipb-logo.png',
    color: '#120d0a',
  },
  {
    route: 'ettra',
    title: 'ETTRA · Site-416',
    description:
      'Emergent Threat Tactical Response Authority Station 42 Anchor-5 across four platoons and five specialized divisions.',
    og: 'og-ettra.jpg',
    favicon: '/images/ettra-logo.png',
    color: '#140b05',
  },
  {
    route: 'nrc',
    title: 'Nordic Regional Command · Site-416',
    description:
      'Primary executive administrative body overseeing Svalbard and Site-416 across AEED, FID, HRD, and SOD.',
    og: 'og-nrc.jpg',
    favicon: '/images/nrc-logo.png',
    color: '#081211',
  },
  {
    route: 'oota',
    title: 'Office of The Administrator & TF416 · Site-416',
    description:
      'Loyalty Above All. Apex Foundation governance protected by Task Force 416.',
    og: 'og-oota.jpg',
    favicon: '/images/tf416-logo.png',
    color: '#050506',
  },
  {
    route: 'ssf',
    title: 'Site Security Force · Site-416',
    description:
      'Frontline defense force guarding the CDC, LCZ patrols, escorts, Heavy Specialists, Combat Medics, BCD, EGD, and Military Police.',
    og: 'og-ssf.jpg',
    favicon: '/images/ssf-logo.png',
    color: '#080d16',
  },
  {
    route: 'ssf/mp',
    title: 'Military Police · Site Security Force · Site-416',
    description:
      'Internal law enforcement, emergency authority, and bodycam audit subdivision of the Site Security Force.',
    og: 'og-ssf-mp.jpg',
    favicon: '/images/ssf-logo.png',
    color: '#0d0c09',
  },
  {
    route: 'mtf/lambda-88',
    title: 'MTF λ-88 “The Bulwark” · Site-416',
    description:
      'Mobile Task Force dedicated to Sector 3 checkpoint security and Heavy Containment Zone order on Site-416.',
    og: 'og-lambda-88.jpg',
    favicon: '/images/l88-logo.png',
    color: '#100c08',
  },
  {
    route: 'mtf/zulu-9',
    title: 'Zulu-9 “Pax Praetoriana” · Site-416',
    description:
      'Personal protective detail of the Site Directorate safeguarding VIPs, continuity, and cabinet operations.',
    og: 'og-zulu-9.jpg',
    favicon: '/images/zulu9-logo.png',
    color: '#09090b',
  },
  {
    route: 'et',
    title: 'Engineering & Technical Department · Site-416',
    description:
      'In-roleplay facility maintenance, generator repair, containment inspections, and OORP Site-416 map development.',
    og: 'og-et.jpg',
    favicon: '/images/et-logo.png',
    color: '#0c0c0a',
  },
  {
    route: 'subfactions/iota-4',
    title: 'Iota-4 “Veilrunners” · Site-416',
    description:
      'If you want to matter, step into the Veil. Special Operations Cult Suppression Unit hunting para-esoteric threats across Site-416.',
    og: 'og-iota-4.jpg',
    favicon: '/images/iota4-logo.png',
    color: '#07050c',
  },
  {
    route: 'subfactions/ungoc',
    title: 'Global Occult Coalition · Site-416',
    description:
      'United Against the Paranormal. Council of 108 Coalition operating PHYSICS, PSYCHE, and PTOLEMY from Ganzir Sector-09.',
    og: 'og-ungoc.jpg',
    favicon: '/images/ungoc-logo.png',
    color: '#060a12',
  },
  {
    route: 'subfactions/ungoc/psyche',
    title: 'PSYCHE Embassy · Global Occult Coalition · Site-416',
    description:
      'External relations, negotiations, partnerships, alliances, Special Observers, and Ambassadors of the Global Occult Coalition.',
    og: 'og-ungoc-psyche.jpg',
    favicon: '/images/ungoc-psyche.png',
    color: '#060a12',
  },
  {
    route: 'subfactions/angus',
    title: 'ANGUS Corporation · Site-416',
    description:
      'Premium Anomalous Proteins, Delivered. Aberrant Nutritional Goods & Unusual Sustenance Corporation across Butchers, Ranchers, Fleshers, Reavers, and Enforcers.',
    og: 'og-angus.jpg',
    favicon: '/images/angus-logo.png',
    color: '#090606',
  },
  {
    route: 'subfactions/asc',
    title: 'Apex Stellar Control · Site-416',
    description:
      'NASA and SpaceX remnants operating Site-416’s FEVC-01 Reactor Core and studying extraterrestrial anomalies across Stellar Tribunal, RCD, AARD, Parallax-IX, Stellar Affairs, and Orion-X.',
    og: 'og-asc.jpg',
    favicon: '/images/asc-logo.png',
    color: '#07060d',
  },
  {
    route: 'subfactions/conas',
    title: 'CONAS · Site-416',
    description:
      'Cooperation Beyond Borders. Security Through The Unknown. Coalition of Nations for Anomalous Security across ODA, Praetor-1 Silent Watch, and Logistics & Engineering.',
    og: 'og-conas.jpg',
    favicon: '/images/conas-logo.png',
    color: '#060912',
  },
  {
    route: 'subfactions/virux',
    title: 'Virux Corporation & Associates · Site-416',
    description:
      'Not everything anomalous is an SCP. The rest is our problem. PROP Detection Agency, Ambassador’s & Affairs Corps, Corporative Intervention Forces, and PROP Classification Doctrine.',
    og: 'og-virux.jpg',
    favicon: '/images/virux-logo.png',
    color: '#050a0d',
  },
  {
    route: 'subfactions/furoshiwa',
    title: 'Furoshiwa Inc. · Site-416',
    description:
      'Antarctic Foundation-aligned firearms manufacturer across Icecore, Clearance, Coldframe, and The Knights of Furo, plus the 24-weapon Coldframe Firearms Handbook.',
    og: 'og-furoshiwa.jpg',
    favicon: '/images/furoshiwa-logo.png',
    color: '#070c10',
  },
  {
    route: 'subfactions/ambrose',
    title: 'Ambrose Restaurants · Site-416',
    description:
      'Servir le meilleur du meilleur. The premier inter-dimensional anomalous dining experience across Front of House, Back of House, Security Wing, and External Affairs.',
    og: 'og-ambrose.jpg',
    favicon: '/images/ambrose-logo.png',
    color: '#0d0812',
  },
  {
    route: 'subfactions/awcy',
    title: 'Are We Cool Yet? · Site-416',
    description:
      'Art for Art’s Sake! Anomalous art movement operating Official Anartists, RENA living paintings, and The High Art Council.',
    og: 'og-awcy.jpg',
    favicon: '/images/awcy-logo.png',
    color: '#090507',
  },
  {
    route: 'subfactions/ross',
    title: 'Ross & Co. · Attorneys at Law · Site-416',
    description:
      'Advocates of Your Interests. Law firm behind the Veil operating Legal Defense Department, Security and Compliance Bureau, and The Black Veil.',
    og: 'og-ross.jpg',
    favicon: '/images/ross-logo.png',
    color: '#121620',
  },
  {
    route: 'subfactions/gcf',
    title: 'Grand Cicada Front · Site-416',
    description:
      'Your Word, Our Commitment. Independent paramilitary collective forged from the Aurelian Collapse across Main Force and Cicada External Affairs.',
    og: 'og-gcf.jpg',
    favicon: '/images/gcf-logo.png',
    color: '#060907',
  },
  {
    route: 'subfactions/owl',
    title: 'Order of the White Lotus · Site-416',
    description:
      'Be Informed. Be Enlightened. Established May 2022 across Ground Team Division, Iron Lotus Battalion, The Order’s Mortician Wing, and The Masquerade.',
    og: 'og-owl.jpg',
    favicon: '/images/owl-logo.png',
    color: '#08080b',
  },
  {
    route: 'subfactions/sota',
    title: 'The Sons of The Allfather · Site-416',
    description:
      'Valhöll Bíðr. Norse pagan cult dedicated to The Wanderer across Mímisbrunnr, Mjölnir, Children of Loki, Dragonbane, and Allfather’s Law.',
    og: 'og-sota.jpg',
    favicon: '/images/sota-logo.png',
    color: '#080706',
  },
  {
    route: 'subfactions/cotsk',
    title: 'Children of the Scarlet King · Site-416',
    description:
      'Seven seals, Seven rings, Seven thrones for the Scarlet King. GoI-586 Threat Level Black: The Camopi Church across Children of Khahrahk, Camopi Knights, and Kueše-Tai-Daošre.',
    og: 'og-cotsk.jpg',
    favicon: '/images/cotsk-logo.png',
    color: '#060203',
  },
  {
    route: 'subfactions/ordo-divinus',
    title: 'Ordo Divinus · Site-416',
    description:
      'Weakness is a choice. Secure your place in the new world. Ancient transhuman collective across Order of Death, Legio Gladii, Fulgur Praefects, and Liber Primus.',
    og: 'og-ordo-divinus.jpg',
    favicon: '/images/ordo-logo.png',
    color: '#07070b',
  },
  {
    route: 'subfactions/gru-p',
    title: 'GRU Division “P” · Site-416',
    description:
      'Where others see threats to be contained, we see weapons to be controlled. Division Psychotronics and GRU-S Spetsnaz operations on Site-416.',
    og: 'og-grup.jpg',
    favicon: '/images/grup-logo.png',
    color: '#0b0d0a',
  },
  {
    route: 'subfactions/rho-12',
    title: 'Rho-12 “The Grace” · Site-416',
    description:
      'We don’t make exceptions. Global Redemption Association and Control Enforcement across Vanguard, Farwatch, Special Forces, and Operation DISSARAY.',
    og: 'og-rho12.jpg',
    favicon: '/images/rho12-logo.png',
    color: '#0c0d10',
  },
  {
    route: 'subfactions/serpents-hand',
    title: 'The Serpent’s Hand · Site-416',
    description:
      'The Garden is the Serpent’s place. Wanderers of the Library and Site-416 cell The Getula’s Venom opposing the 1868 Veil.',
    og: 'og-tsh.jpg',
    favicon: '/images/tsh-logo.png',
    color: '#050d08',
  },
  {
    route: 'oc-guide',
    title: 'Hitchhiker’s Guide to OCs · Site-416',
    description:
      'Official Site-416 Original Character creation guide covering submission rules, morph and permscale balance, SCiPnet formatting, writing 101, and glossary.',
    og: 'og-home.jpg',
    favicon: '/images/ec-official-seal.png',
    color: '#08090c',
  },
  {
    route: 'sid',
    title: 'Site Directorate (SiD) · Site-416',
    description:
      'Official Site-416 Site Directorate and Election Bylaws covering the Site Director, Cabinet Members, Direct Staff, Impeachment Hearings, Line of Succession, and Glossary.',
    og: 'og-home.jpg',
    favicon: '/images/ec-official-seal.png',
    color: '#060a13',
  },
  {
    route: 'pa',
    title: 'Public Teams & Roleplay Credits · Site-416',
    description:
      'Public Affairs Roleplay Credits guide, cumulative public team ranks across 12 teams, Team Coordinator rules, and one-off in-game item store.',
    og: 'og-home.jpg',
    favicon: '/images/ec-official-seal.png',
    color: '#08090c',
  },
];

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Build semantic crawlable directory HTML for pre-JS Googlebot indexing (replaced cleanly by React on mount)
const allRouteLinksHtml = ROUTES.map(
  (r) =>
    `<li><a href="${BASE_URL}/${r.route}/">${escapeHtml(r.title)}</a> · ${escapeHtml(r.description)}</li>`
).join('\n        ');

const homeJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Site-416 Unofficial Wiki',
  url: `${BASE_URL}/`,
  description:
    'Site-416 Unofficial Wiki covering Foundation departments, Mobile Task Forces, Groups of Interest, Site Directorate Bylaws, OC Creation Guide, and Public Affairs.',
});

const srOnlyStyle =
  'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0';

const homeStaticFallback = `<div id="root"><main style="${srOnlyStyle}">
      <h1>Site-416 Unofficial Wiki</h1>
      <p>Operations, departments, Groups of Interest, Site Directorate Bylaws, OC Creation Guide, and Public Affairs documentation for Site-416.</p>
      <nav aria-label="Site-416 Directory"><ul>
        ${allRouteLinksHtml}
      </ul></nav>
    </main></div>`;

// Inject JSON-LD and crawlable HTML into root dist/index.html
const homeHtml = template
  .replace('</head>', `    <script type="application/ld+json">${homeJsonLd}</script>\n  </head>`)
  .replace('<div id="root"></div>', homeStaticFallback);
fs.writeFileSync(path.join(DIST, 'index.html'), homeHtml, 'utf8');

for (const item of ROUTES) {
  const fullUrl = `${BASE_URL}/${item.route}/`;
  const imageUrl = `${DYNAMIC_OG_BASE}?route=/${item.route}`;
  const t = escapeHtml(item.title);
  const d = escapeHtml(item.description);

  const pageJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: item.title,
    url: fullUrl,
    description: item.description,
    isPartOf: {
      '@type': 'WebSite',
      name: 'Site-416 Unofficial Wiki',
      url: `${BASE_URL}/`,
    },
  });

  const pageStaticFallback = `<div id="root"><main style="${srOnlyStyle}">
      <nav><a href="${BASE_URL}/">Site-416 Unofficial Wiki</a></nav>
      <h1>${t}</h1>
      <p>${d}</p>
    </main></div>`;

  let html = template
    .replace(/<meta name="theme-color" content="[^"]*"\s*\/>/, `<meta name="theme-color" content="${item.color}" />`)
    .replace(/<link rel="icon" type="image\/png" href="[^"]*"\s*\/>/, `<link rel="icon" type="image/png" href="${item.favicon}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${fullUrl}" />`)
    .replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/s, `<meta name="description" content="${d}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${t}" />`)
    .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/s, `<meta property="og:description" content="${d}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${fullUrl}" />`)
    .replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${imageUrl}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${t}" />`)
    .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/s, `<meta name="twitter:description" content="${d}" />`)
    .replace(/<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${imageUrl}" />`)
    .replace('</head>', `    <script type="application/ld+json">${pageJsonLd}</script>\n  </head>`)
    .replace('<div id="root"></div>', pageStaticFallback);

  const dir = path.join(DIST, ...item.route.split('/'));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
}

// GitHub Pages SPA fallback (marked noindex so unknown 404 URLs never pollute Google Search Console)
const notFoundHtml = template
  .replace(/<meta name="robots" content="[^"]*"\s*\/>/, '<meta name="robots" content="noindex, follow" />')
  .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, '');
fs.writeFileSync(path.join(DIST, '404.html'), notFoundHtml, 'utf8');

// Generate sitemap.xml for Google Search Console
const today = new Date().toISOString().split('T')[0];
const sitemapUrls = [
  `${BASE_URL}/`,
  ...ROUTES.map((r) => `${BASE_URL}/${r.route}/`),
];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (u, idx) =>
      `  <url>\n    <loc>${u}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${idx === 0 ? '1.0' : '0.8'}</priority>\n  </url>`
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');

console.log(`Generated ${ROUTES.length} clean-URL OG route pages, sitemap.xml, and 404.html in dist/.`);
