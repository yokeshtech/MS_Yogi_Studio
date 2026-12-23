import fs from 'node:fs';
import path from 'node:path';

/**
 * Post-build SEO/GEO/AEO route HTML generator for Vite SPA.
 * Emits route-specific static HTML shells (dist/portfolio/index.html,
 * dist/services/<slug>/index.html) and dist/sitemap.xml so non-JS crawlers
 * (GPTBot, ClaudeBot, PerplexityBot, social scrapers, Google first-pass crawl)
 * receive exact <title>, meta description, canonical URL, OG/Twitter tags,
 * route-level JSON-LD, and semantic <noscript> content on HTTP 200.
 */

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const SITE_URL = 'https://msyogistudio.vercel.app';
const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const DEFAULT_OG = `${SITE_URL}/images/og-cover.jpg`;
const TODAY = new Date().toISOString().slice(0, 10);

const SERVICE_AREAS = [
  'Cuddalore',
  'Puducherry',
  'Chennai',
  'Coimbatore',
  'Tamil Nadu',
  'South India',
];

const ROUTES = [
  {
    path: '/portfolio',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Portfolio Gallery | MS Yogi Studio — Weddings, Pre-Wedding, Fashion & Cinema',
    description:
      'Explore the complete MS Yogi Studio portfolio archive featuring South Indian weddings, Puducherry pre-wedding stories, fashion editorials, family portraits, gold jewellery macro photography, and cinema frames.',
    keywords:
      'MS Yogi Studio portfolio, Tamil Nadu wedding photos, Kanjeevaram bridal photography, Puducherry couple shoot gallery, jewellery photography portfolio, Cuddalore photography archive',
    ogImage: DEFAULT_OG,
    ogImageAlt: 'Complete Photography & Cinema Archive by MS Yogi Studio',
    breadcrumbName: 'Portfolio',
    heading: 'MS Yogi Studio — Complete Portfolio Archive',
    body: 'Browse curated South Indian photography and cinematography across Weddings, Pre-Wedding, Fashion, Portraits, Commercial Jewellery, and Cinema from Cuddalore, Puducherry, Chennai, and Tamil Nadu.',
    images: [
      { loc: '/images/client/wedding-temple-hands.webp', title: 'Holding Hands at the Temple' },
      { loc: '/images/client/wedding-temple-steps-couple.webp', title: 'Smiling on the Temple Steps' },
      { loc: '/images/client/wedding-reception-adore.webp', title: 'Adore Always — Reception' },
      { loc: '/images/client/prewedding-heritage-forehead.webp', title: 'Yellow Street Love — Puducherry' },
      { loc: '/images/client/prewedding-beach-walk.webp', title: 'Walk by the Sea' },
      { loc: '/images/client/fashion-evening-editorial.webp', title: 'Evening Street Style' },
      { loc: '/images/client/portrait-moon-silhouette.webp', title: 'Moonlight Profile' },
      { loc: '/images/client/commercial-royal-jhumka.webp', title: 'Gold Jhumka Close-Up' },
      { loc: '/images/client/cinema-golden-hour-silhouette.webp', title: 'Sunset Love Frame' },
    ],
    schemaType: 'CollectionPage',
  },
  {
    path: '/services/weddings',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Wedding Photography in Cuddalore, Puducherry & Chennai | MS Yogi Studio',
    description:
      'Timeless Hindu, Christian & Muslim wedding photography by MS Yogi Studio. Temple rituals, Kanjeevaram bridal portraits, family moments, receptions, and Valaikappu coverage across Tamil Nadu.',
    keywords:
      'wedding photographer Cuddalore, Tamil Nadu wedding photography, South Indian bridal portraits, Hindu Christian Muslim wedding photographer, Valaikappu photography, Chennai reception photography',
    ogImage: `${SITE_URL}/images/client/wedding-kanjeevaram-bride-hero.webp`,
    ogImageAlt: 'South Indian bride in gold silk saree wearing her jhumka earring in front of a mirror',
    breadcrumbName: 'Weddings',
    heading: 'Wedding Photography — MS Yogi Studio',
    body: 'From morning temple weddings to evening receptions, MS Yogi Studio captures Hindu, Christian & Muslim weddings, bridal dress and jewellery portraits, family group photos, and Valaikappu celebrations across Cuddalore, Puducherry, Chennai, and Tamil Nadu.',
    images: [
      { loc: '/images/client/wedding-kanjeevaram-bride.webp', title: 'Bride in Mirror Light' },
      { loc: '/images/client/wedding-temple-hands.webp', title: 'Holding Hands at the Temple' },
      { loc: '/images/client/wedding-temple-garlands.webp', title: 'Yellow Silk & Jasmine' },
      { loc: '/images/client/wedding-temple-rituals-grid.webp', title: 'Temple Wedding Moments' },
      { loc: '/images/client/wedding-temple-steps-couple.webp', title: 'Smiling on the Temple Steps' },
      { loc: '/images/client/wedding-reception-adore.webp', title: 'Adore Always — Reception' },
      { loc: '/images/client/wedding-reception-close.webp', title: 'Warm Lights & Love' },
      { loc: '/images/client/wedding-valaikappu-bond.webp', title: 'Valaikappu Celebration' },
    ],
    schemaType: 'Service',
  },
  {
    path: '/services/pre-wedding',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Pre-Wedding Photography in Puducherry & Cuddalore | MS Yogi Studio',
    description:
      'Natural candid pre-wedding couple shoots on the Coromandel Coast, beaches, and Puducherry heritage streets with outfit and colour guidance from MS Yogi Studio.',
    keywords:
      'pre-wedding shoot Puducherry, beach couple photography Cuddalore, Coromandel Coast pre-wedding, candid couple photographer Tamil Nadu, Chennai pre-wedding shoot',
    ogImage: `${SITE_URL}/images/client/prewedding-beach-walk.webp`,
    ogImageAlt: 'Couple walking barefoot on the beach in matching red pre-wedding outfits',
    breadcrumbName: 'Pre-Wedding',
    heading: 'Pre-Wedding Photography — MS Yogi Studio',
    body: 'Relaxed outdoor couple shoots at beaches, Puducherry heritage streets, and scenic Coromandel Coast locations with outfit, matching colour, and morning or sunset lighting guidance.',
    images: [
      { loc: '/images/client/prewedding-beach-walk.webp', title: 'Walk by the Sea' },
      { loc: '/images/client/prewedding-heritage-forehead.webp', title: 'Yellow Street Love' },
      { loc: '/images/client/prewedding-heritage-embrace.webp', title: 'Afternoon Street Walk' },
      { loc: '/images/client/prewedding-beach-story-grid.webp', title: 'Red Outfits by the Beach' },
      { loc: '/images/client/prewedding-beach-waves.webp', title: 'Fun in the Waves' },
      { loc: '/images/client/prewedding-car-lifestyle.webp', title: 'Modern Couple Style' },
      { loc: '/images/client/prewedding-cabana-monochrome.webp', title: 'Matching Beach Look' },
    ],
    schemaType: 'Service',
  },
  {
    path: '/services/fashion',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Fashion & Editorial Photography in Tamil Nadu | MS Yogi Studio',
    description:
      'Stylish fashion editorial photography for clothing brands, designers, silk saree boutiques, and models in Cuddalore, Puducherry, and Chennai — ready for print and Instagram.',
    keywords:
      'fashion photographer Cuddalore, silk saree lookbook shoot, bridal wear editorial Tamil Nadu, boutique fashion photography Chennai, model portfolio shoot Puducherry',
    ogImage: `${SITE_URL}/images/client/fashion-evening-editorial.webp`,
    ogImageAlt: 'Evening street fashion photo of a woman in a sparkly dress with a handbag and city lights',
    breadcrumbName: 'Fashion',
    heading: 'Fashion & Editorial Photography — MS Yogi Studio',
    body: 'Sharp, stylish photography for designer dress collections, bridal wear boutiques, silk sarees, clothing shops, and models — ready for print campaigns and Instagram.',
    images: [
      { loc: '/images/client/fashion-evening-editorial.webp', title: 'Evening Street Style' },
      { loc: '/images/client/fashion-gold-silk-portrait.jpg', title: 'Gold Silk Smile' },
      { loc: '/images/client/fashion-temple-black-silk.webp', title: 'Black & Red Silk Look' },
    ],
    schemaType: 'Service',
  },
  {
    path: '/services/portraits',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Portrait & Family Photography Studio in Cuddalore | MS Yogi Studio',
    description:
      'Natural solo studio portraits, joyful family portraits, kids outdoor garden sessions, and professional headshots at MS Yogi Studio in Cuddalore, Tamil Nadu.',
    keywords:
      'portrait studio Cuddalore, family photography Cuddalore, kids outdoor photography Tamil Nadu, studio headshots Puducherry, traditional saree portrait photography',
    ogImage: `${SITE_URL}/images/client/fashion-gold-silk-portrait.jpg`,
    ogImageAlt: 'Smiling South Indian woman in a gold silk saree with traditional jewellery',
    breadcrumbName: 'Portraits',
    heading: 'Portrait & Family Photography — MS Yogi Studio',
    body: 'Solo studio portraits, family functions, kids outdoor garden shoots, and office profile headshots crafted with comfortable posing and natural lighting.',
    images: [
      { loc: '/images/client/portrait-moon-silhouette.webp', title: 'Moonlight Profile' },
      { loc: '/images/client/portrait-eternal-glow.webp', title: 'Purple Silk & Jasmine' },
      { loc: '/images/client/portrait-family-moments.webp', title: 'Family Moments' },
      { loc: '/images/client/portrait-floral-arch-night.webp', title: 'Garden Lights at Night' },
      { loc: '/images/client/portrait-crescent-moon-day.webp', title: 'Blue Flower Moon' },
      { loc: '/images/client/portrait-garden-carriage.webp', title: 'Garden Swing & Carriage' },
    ],
    schemaType: 'Service',
  },
  {
    path: '/services/commercial',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Jewellery & Commercial Product Photography | MS Yogi Studio',
    description:
      'Sharp macro gold and bridal jewellery photography and commercial product shoots for brands, shops, and online stores across Cuddalore, Puducherry, and Chennai.',
    keywords:
      'jewellery photographer Chennai, gold jhumka macro photography, commercial product shoot Tamil Nadu, brand photography Cuddalore, e-commerce product photos',
    ogImage: `${SITE_URL}/images/client/commercial-royal-jhumka.webp`,
    ogImageAlt: 'Close-up product photo of gold, pearl, and green stone jhumka earrings on fresh green leaves',
    breadcrumbName: 'Commercial',
    heading: 'Commercial & Jewellery Photography — MS Yogi Studio',
    body: 'Clean macro photography for gold and bridal jewellery, handmade products, and commercial brands, with accurate colours ready for ads, posters, websites, and online stores.',
    images: [
      { loc: '/images/client/commercial-royal-jhumka.webp', title: 'Gold Jhumka Close-Up' },
    ],
    schemaType: 'Service',
  },
  {
    path: '/services/cinema',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Wedding Cinematography & Love Story Films | MS Yogi Studio',
    description:
      'Heartfelt full wedding videos, short teasers, pre-wedding love story films, and business promo videos with clear sound and warm colour grading by MS Yogi Studio.',
    keywords:
      'wedding cinematography Cuddalore, candid wedding films Tamil Nadu, pre-wedding video Puducherry, wedding teaser videographer Chennai, promo video studio',
    ogImage: `${SITE_URL}/images/client/cinema-golden-hour-silhouette.webp`,
    ogImageAlt: 'Warm sunset photo of a couple touching foreheads against glowing sunlight',
    breadcrumbName: 'Cinema',
    heading: 'Cinematography & Wedding Films — MS Yogi Studio',
    body: 'Full wedding films, short highlight teasers, pre-wedding love story videos, and business promo films crafted with clean audio and warm cinematic colour grading.',
    images: [
      { loc: '/images/client/cinema-golden-hour-silhouette.webp', title: 'Sunset Love Frame' },
      { loc: '/images/client/cinema-reception-flourish.webp', title: 'Happy Wedding Moment' },
    ],
    schemaType: 'Service',
  },
];

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeXml(str) {
  return escapeHtml(str).replaceAll("'", '&apos;');
}

function buildRouteJsonLd(route) {
  const canonicalUrl = `${SITE_URL}${route.path}`;
  const breadcrumbs =
    route.path === '/portfolio'
      ? [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Portfolio', item: canonicalUrl },
        ]
      : [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Portfolio', item: `${SITE_URL}/portfolio` },
          { '@type': 'ListItem', position: 3, name: route.breadcrumbName, item: canonicalUrl },
        ];

  const graph = [
    { '@type': 'BreadcrumbList', itemListElement: breadcrumbs },
  ];

  if (route.schemaType === 'Service') {
    graph.push({
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: `${route.breadcrumbName} Photography — MS Yogi Studio`,
      serviceType: `${route.breadcrumbName} Photography`,
      description: route.description,
      url: canonicalUrl,
      provider: { '@id': BUSINESS_ID },
      areaServed: SERVICE_AREAS.map((area) => ({
        '@type': area === 'South India' ? 'Place' : 'AdministrativeArea',
        name: area,
      })),
      image: route.images.slice(0, 4).map((i) => `${SITE_URL}${i.loc}`),
    });
  } else {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#page`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': BUSINESS_ID },
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

function replaceMeta(html, pattern, replacement) {
  return pattern.test(html) ? html.replace(pattern, replacement) : html;
}

function main() {
  const baseHtmlPath = path.join(DIST, 'index.html');
  if (!fs.existsSync(baseHtmlPath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }
  const baseHtml = fs.readFileSync(baseHtmlPath, 'utf-8');

  for (const route of ROUTES) {
    const canonicalUrl = `${SITE_URL}${route.path}`;
    let html = baseHtml;

    html = replaceMeta(html, /<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(route.title)}</title>`);
    html = replaceMeta(
      html,
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${canonicalUrl}" />`
    );
    html = replaceMeta(
      html,
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${escapeHtml(route.description)}" />`
    );
    html = replaceMeta(
      html,
      /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="keywords" content="${escapeHtml(route.keywords)}" />`
    );
    html = replaceMeta(
      html,
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${escapeHtml(route.title)}" />`
    );
    html = replaceMeta(
      html,
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${escapeHtml(route.description)}" />`
    );
    html = replaceMeta(
      html,
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${canonicalUrl}" />`
    );
    html = replaceMeta(
      html,
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${escapeHtml(route.ogImage)}" />`
    );
    html = replaceMeta(
      html,
      /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image:alt" content="${escapeHtml(route.ogImageAlt)}" />`
    );
    html = replaceMeta(
      html,
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`
    );
    html = replaceMeta(
      html,
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`
    );
    html = replaceMeta(
      html,
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${escapeHtml(route.ogImage)}" />`
    );
    html = replaceMeta(
      html,
      /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image:alt" content="${escapeHtml(route.ogImageAlt)}" />`
    );

    const routeJsonLdTag = `<script type="application/ld+json" data-seo-jsonld="route">${JSON.stringify(
      buildRouteJsonLd(route)
    )}</script>`;
    html = html.replace('</head>', `    ${routeJsonLdTag}\n  </head>`);

    const routeNoscript = `<noscript>
      <div style="padding:2rem;font-family:sans-serif;max-width:720px;margin:0 auto;color:#f4efe6;background:#0b0a09">
        <h1>${escapeHtml(route.heading)}</h1>
        <p>${escapeHtml(route.body)}</p>
        <p>Location: 16/2, Venkatesan Nagar, Koothapakkam, Cuddalore, Tamil Nadu 607401, India · Phone / WhatsApp: +91 76049 37306 · Email: yogistudio1726@gmail.com</p>
        <nav><a href="/">Home</a> · <a href="/portfolio">Portfolio</a> · <a href="/services/weddings">Weddings</a> · <a href="/services/pre-wedding">Pre-Wedding</a> · <a href="/services/fashion">Fashion</a> · <a href="/services/portraits">Portraits</a> · <a href="/services/commercial">Commercial</a> · <a href="/services/cinema">Cinema</a></nav>
      </div>
    </noscript>`;
    html = html.replace(/<noscript>[\s\S]*?<\/noscript>/i, routeNoscript);

    const outDir = path.join(DIST, route.path.replace(/^\//, ''));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  }

  // Generate sitemap.xml with image extensions in both dist/ and public/
  const urls = [
    {
      loc: `${SITE_URL}/`,
      priority: '1.0',
      changefreq: 'weekly',
      images: [
        { loc: '/images/og-cover.jpg', title: 'MS Yogi Studio — Photography & Cinematography' },
        { loc: '/images/client/cinema-golden-hour-silhouette.webp', title: 'Sunset Love Frame' },
        { loc: '/images/client/wedding-kanjeevaram-bride.webp', title: 'Bride in Mirror Light' },
        { loc: '/images/client/commercial-royal-jhumka.webp', title: 'Gold Jhumka Close-Up' },
      ],
    },
    ...ROUTES.map((r) => ({
      loc: `${SITE_URL}${r.path}`,
      priority: r.priority,
      changefreq: r.changefreq,
      images: r.images,
    })),
  ];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
${u.images
  .map(
    (img) => `    <image:image>
      <image:loc>${escapeXml(`${SITE_URL}${img.loc}`)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
    </image:image>`
  )
  .join('\n')}
  </url>`
  )
  .join('\n')}
</urlset>
`;

  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf-8');
  console.log(`Prerendered SEO HTML for ${ROUTES.length} routes + dist/sitemap.xml (${urls.length} URLs).`);
}

main();
