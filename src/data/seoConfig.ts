import { MEDIA_BY_ID, type ServiceSlug } from './mediaConfig';
import { SERVICES, STUDIO_INFO } from './studioData';

export const SITE_URL = 'https://msyogistudio.vercel.app';
export const CANONICAL_INSTAGRAM_URL = 'https://www.instagram.com/ms.yogistudio_official/';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-cover.jpg`;
export const BUSINESS_ID = `${SITE_URL}/#business`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const SERVICE_AREAS = [
  'Cuddalore',
  'Puducherry',
  'Chennai',
  'Coimbatore',
  'Tamil Nadu',
  'South India',
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Visible on the homepage in FaqSection and emitted identically in FAQPage JSON-LD.
 * All answers strictly reflect verified facts in studioData.ts (no invented prices or timelines).
 */
export const STUDIO_FAQS: FaqItem[] = [
  {
    question: 'Where is MS Yogi Studio located and which areas do you serve?',
    answer:
      'MS Yogi Studio is located at 16/2, Venkatesan Nagar, Koothapakkam, Cuddalore, Tamil Nadu 607401, India. Our team covers weddings, pre-wedding shoots, fashion, portraits, commercial shoots, and films across Cuddalore, Puducherry, Chennai, Coimbatore, and all of Tamil Nadu and South India.',
  },
  {
    question: 'What photography and videography services does MS Yogi Studio offer?',
    answer:
      'We offer six core services: Weddings (Hindu, Christian, and Muslim ceremonies plus Valaikappu), Pre-Wedding couple shoots, Fashion editorials, Portraits & Family sessions, Commercial & Jewellery product photography, and Cinematography (wedding films, teasers, love stories, and promo videos).',
  },
  {
    question: 'Does MS Yogi Studio cover Hindu, Christian, and Muslim weddings?',
    answer:
      'Yes. We photograph Hindu, Christian, and Muslim weddings from morning temple or ceremony rituals through evening receptions, including bridal dress and jewellery portraits, candid family moments, group photographs, and traditional Valaikappu celebrations.',
  },
  {
    question: 'Can you help with pre-wedding shoot locations and outfits?',
    answer:
      'Yes. During our planning stage, we help select scenic outdoor locations such as beaches and Puducherry heritage streets, plan morning or sunset lighting, and guide couples on outfits and matching colour palettes so the shoot feels relaxed and natural.',
  },
  {
    question: 'How does the MS Yogi Studio booking and photography process work?',
    answer:
      'Every project follows five clear stages: Discovery (understanding your story and vision), Planning (locations, outfits, and schedules), Capture (discreet candid and portrait coverage), Editing (in-house retouching and warm colour grading), and Delivery (private high-resolution galleries, print layouts, and master films).',
  },
  {
    question: 'How can I check availability and book MS Yogi Studio?',
    answer:
      'You can check date availability directly on WhatsApp at +91 76049 37306, email yogistudio1726@gmail.com, send a message on Instagram (@ms.yogistudio_official), or submit your event date and venue through the enquiry form on this website.',
  },
  {
    question: 'How are final photos and wedding videos delivered?',
    answer:
      'Final hand-curated, edited photographs are delivered via private high-resolution online galleries with archival print layout options. Cinema projects are delivered as edited master films and short highlight teasers with clean sound and warm colour grading.',
  },
  {
    question: 'Do you shoot gold jewellery and commercial product photography for brands?',
    answer:
      'Yes. We shoot sharp macro and close-up commercial photography for gold and bridal jewellery, boutiques, handmade products, and local brands, with accurate colours ready for ads, posters, websites, online stores, and Instagram.',
  },
];

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
  ogImageAlt: string;
  ogType?: 'website' | 'article';
}

export const HOME_SEO: RouteSeoMeta = {
  path: '/',
  title: 'MS Yogi Studio - Wedding Photography & Cinematography in Cuddalore, Puducherry & Chennai',
  description:
    'MS Yogi Studio is a photography and cinematography studio in Cuddalore, Tamil Nadu with 7+ years of experience crafting Weddings, Pre-Wedding, Fashion, Portraits, Commercial & Cinema stories across Puducherry, Chennai, and South India.',
  keywords:
    'MS Yogi Studio, wedding photographer Cuddalore, photography studio Cuddalore, Puducherry pre-wedding photographer, Chennai wedding photography, South Indian wedding cinematography, fashion photography Tamil Nadu, jewellery product photography, Valaikappu photography',
  ogImage: DEFAULT_OG_IMAGE,
  ogImageAlt: 'MS Yogi Studio - Wedding Photography & Cinematography in Cuddalore, Puducherry & Chennai',
  ogType: 'website',
};

export const PORTFOLIO_SEO: RouteSeoMeta = {
  path: '/portfolio',
  title: 'Portfolio Gallery | MS Yogi Studio - Weddings, Pre-Wedding, Fashion & Cinema',
  description:
    'Explore the complete MS Yogi Studio portfolio archive featuring South Indian weddings, Puducherry pre-wedding stories, fashion editorials, family portraits, gold jewellery macro photography, and cinema frames.',
  keywords:
    'MS Yogi Studio portfolio, Tamil Nadu wedding photos, Kanjeevaram bridal photography, Puducherry couple shoot gallery, jewellery photography portfolio, Cuddalore photography archive',
  ogImage: DEFAULT_OG_IMAGE,
  ogImageAlt: 'Complete Photography & Cinema Archive by MS Yogi Studio',
  ogType: 'website',
};

const SERVICE_SEO_COPY: Record<ServiceSlug, { title: string; description: string; keywords: string }> = {
  weddings: {
    title: 'Wedding Photography in Cuddalore, Puducherry & Chennai | MS Yogi Studio',
    description:
      'Timeless Hindu, Christian & Muslim wedding photography by MS Yogi Studio. Temple rituals, Kanjeevaram bridal portraits, family moments, receptions, and Valaikappu coverage across Tamil Nadu.',
    keywords:
      'wedding photographer Cuddalore, Tamil Nadu wedding photography, South Indian bridal portraits, Hindu Christian Muslim wedding photographer, Valaikappu photography, Chennai reception photography',
  },
  'pre-wedding': {
    title: 'Pre-Wedding Photography in Puducherry & Cuddalore | MS Yogi Studio',
    description:
      'Natural candid pre-wedding couple shoots on the Coromandel Coast, beaches, and Puducherry heritage streets with outfit and colour guidance from MS Yogi Studio.',
    keywords:
      'pre-wedding shoot Puducherry, beach couple photography Cuddalore, Coromandel Coast pre-wedding, candid couple photographer Tamil Nadu, Chennai pre-wedding shoot',
  },
  fashion: {
    title: 'Fashion & Editorial Photography in Tamil Nadu | MS Yogi Studio',
    description:
      'Stylish fashion editorial photography for clothing brands, designers, silk saree boutiques, and models in Cuddalore, Puducherry, and Chennai - ready for print and Instagram.',
    keywords:
      'fashion photographer Cuddalore, silk saree lookbook shoot, bridal wear editorial Tamil Nadu, boutique fashion photography Chennai, model portfolio shoot Puducherry',
  },
  portraits: {
    title: 'Portrait & Family Photography Studio in Cuddalore | MS Yogi Studio',
    description:
      'Natural solo studio portraits, joyful family portraits, kids outdoor garden sessions, and professional headshots at MS Yogi Studio in Cuddalore, Tamil Nadu.',
    keywords:
      'portrait studio Cuddalore, family photography Cuddalore, kids outdoor photography Tamil Nadu, studio headshots Puducherry, traditional saree portrait photography',
  },
  commercial: {
    title: 'Jewellery & Commercial Product Photography | MS Yogi Studio',
    description:
      'Sharp macro gold and bridal jewellery photography and commercial product shoots for brands, shops, and online stores across Cuddalore, Puducherry, and Chennai.',
    keywords:
      'jewellery photographer Chennai, gold jhumka macro photography, commercial product shoot Tamil Nadu, brand photography Cuddalore, e-commerce product photos',
  },
  cinema: {
    title: 'Wedding Cinematography & Love Story Films | MS Yogi Studio',
    description:
      'Heartfelt full wedding videos, short teasers, pre-wedding love story films, and business promo videos with clear sound and warm colour grading by MS Yogi Studio.',
    keywords:
      'wedding cinematography Cuddalore, candid wedding films Tamil Nadu, pre-wedding video Puducherry, wedding teaser videographer Chennai, promo video studio',
  },
};

export function getServiceSeo(slug: ServiceSlug): RouteSeoMeta {
  const service = SERVICES.find((s) => s.slug === slug);
  const copy = SERVICE_SEO_COPY[slug];
  const hero = service?.heroImage ?? service?.primaryImage ?? MEDIA_BY_ID['cinema-golden-hour-silhouette'];
  return {
    path: `/services/${slug}`,
    title: copy.title,
    description: copy.description,
    keywords: copy.keywords,
    ogImage: `${SITE_URL}${hero.src}`,
    ogImageAlt: hero.alt,
    ogType: 'website',
  };
}

export function buildLocalBusinessSchema() {
  return {
    '@type': 'PhotographyBusiness',
    '@id': BUSINESS_ID,
    name: STUDIO_INFO.fullName,
    alternateName: `${STUDIO_INFO.name} Studio`,
    description: HOME_SEO.description,
    slogan: 'Every frame has a story. Every story deserves to be remembered.',
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/images/ms-yogi-logo-light.png`,
    },
    image: [
      DEFAULT_OG_IMAGE,
      `${SITE_URL}/images/client/wedding-kanjeevaram-bride.webp`,
      `${SITE_URL}/images/client/prewedding-heritage-forehead.webp`,
      `${SITE_URL}/images/client/commercial-royal-jhumka.webp`,
    ],
    telephone: '+91-76049-37306',
    email: STUDIO_INFO.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '16/2, Venkatesan Nagar, Koothapakkam',
      addressLocality: 'Cuddalore',
      addressRegion: 'Tamil Nadu',
      postalCode: '607401',
      addressCountry: 'IN',
    },
    areaServed: SERVICE_AREAS.map((area) => ({
      '@type': area === 'South India' ? 'Place' : 'AdministrativeArea',
      name: area,
    })),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-76049-37306',
      email: STUDIO_INFO.email,
      contactType: 'reservations',
      areaServed: 'IN',
      availableLanguage: ['English', 'Tamil'],
    },
    sameAs: [
      CANONICAL_INSTAGRAM_URL,
      `https://wa.me/${STUDIO_INFO.whatsappNumber}`,
    ],
    knowsAbout: [
      'South Indian Wedding Photography',
      'Kanjeevaram Bridal Portraiture',
      'Pre-Wedding Couple Photography',
      'Valaikappu Photography',
      'Fashion Editorial Photography',
      'Family & Studio Portraiture',
      'Gold Jewellery Macro Photography',
      'Wedding Cinematography',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Photography & Cinematography Services',
      itemListElement: SERVICES.map((service, idx) => ({
        '@type': 'Offer',
        position: idx + 1,
        itemOffered: {
          '@type': 'Service',
          name: `${service.name} Photography`,
          description: service.intro,
          url: `${SITE_URL}/services/${service.slug}`,
          serviceType: service.name,
          areaServed: SERVICE_AREAS,
          provider: { '@id': BUSINESS_ID },
        },
      })),
    },
  };
}

export function buildWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: STUDIO_INFO.fullName,
    description: HOME_SEO.description,
    inLanguage: 'en-IN',
    publisher: { '@id': BUSINESS_ID },
  };
}

export function buildFaqSchema() {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/#faq`,
    mainEntity: STUDIO_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildPortfolioSchema(images: Array<{ src: string; title: string; caption: string; alt: string }>) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Portfolio', path: '/portfolio' },
      ]),
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/portfolio#page`,
        url: `${SITE_URL}/portfolio`,
        name: PORTFOLIO_SEO.title,
        description: PORTFOLIO_SEO.description,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': BUSINESS_ID },
      },
      {
        '@type': 'ImageGallery',
        '@id': `${SITE_URL}/portfolio#gallery`,
        name: `${STUDIO_INFO.fullName} Portfolio Gallery`,
        url: `${SITE_URL}/portfolio`,
        associatedMedia: images.slice(0, 12).map((img) => ({
          '@type': 'ImageObject',
          contentUrl: `${SITE_URL}${img.src}`,
          name: img.title,
          caption: img.caption,
          description: img.alt,
          creator: { '@id': BUSINESS_ID },
        })),
      },
    ],
  };
}

export function buildServiceSchema(slug: ServiceSlug) {
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return null;

  const images = service.galleryIds
    .map((id) => MEDIA_BY_ID[id])
    .filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Portfolio', path: '/portfolio' },
        { name: service.name, path: `/services/${service.slug}` },
      ]),
      {
        '@type': 'Service',
        '@id': `${SITE_URL}/services/${service.slug}#service`,
        name: `${service.name} Photography - ${STUDIO_INFO.fullName}`,
        serviceType: `${service.name} Photography`,
        description: `${service.intro} ${service.philosophyBody}`,
        url: `${SITE_URL}/services/${service.slug}`,
        provider: { '@id': BUSINESS_ID },
        areaServed: SERVICE_AREAS.map((area) => ({
          '@type': area === 'South India' ? 'Place' : 'AdministrativeArea',
          name: area,
        })),
        image: images.slice(0, 4).map((img) => `${SITE_URL}${img.src}`),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${service.name} Highlights`,
          itemListElement: service.highlights.map((h, i) => ({
            '@type': 'Offer',
            position: i + 1,
            itemOffered: {
              '@type': 'Service',
              name: h,
            },
          })),
        },
      },
    ],
  };
}
