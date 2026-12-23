import { MEDIA_BY_ID, type MediaAsset, type ServiceSlug } from './mediaConfig';

export const STUDIO_INFO = {
  name: 'MS YOGI',
  fullName: 'MS Yogi Studio',
  tagline: 'Photography & Cinematography',
  email: 'yogistudio1726@gmail.com',
  phone: '+91 76049 37306',
  whatsappNumber: '917604937306',
  whatsappDisplay: '+91 76049 37306',
  instagramHandle: '@ms.yogistudio_official',
  instagramUrl: 'https://www.instagram.com/ms.yogistudio_official?dmpr=dHdzbHBoNGh3bDNk',
  location: '16/2, Venkatesan Nagar, Koothapakkam, Cuddalore, Tamil Nadu 607401, India',
};

export interface ServiceDetail {
  slug: ServiceSlug;
  index: string;
  name: string;
  shortDesc: string;
  heroEyebrow: string;
  heroHeadline: string;
  intro: string;
  philosophyTitle: string;
  philosophyBody: string;
  highlights: string[];
  primaryImage: MediaAsset;
  secondaryImage: MediaAsset;
  fullWidthImage: MediaAsset;
  heroImage?: MediaAsset;
  heroObjectPosition?: string;
  heroImgClassName?: string;
  galleryIds: string[];
  relatedSlugs: ServiceSlug[];
}

export const SERVICES: ServiceDetail[] = [
  {
    slug: 'weddings',
    index: '01',
    name: 'Weddings',
    shortDesc: 'Beautiful photos of your wedding, family, and happy moments.',
    heroEyebrow: '01 - WEDDING PHOTOGRAPHY',
    heroHeadline: 'Love, smiles, and happy wedding memories.',
    intro:
      'From morning temple weddings to evening receptions, we take clear and natural photos of every special moment.',
    philosophyTitle: 'Real Moments, Real Happiness',
    philosophyBody:
      'A wedding is full of sweet moments - holding hands, a mother’s happy smile, and laughing with family. We quietly take natural photos so you can keep these memories forever.',
    highlights: [
      'Hindu, Christian & Muslim Weddings',
      'Bride Dress & Jewellery Photos',
      'Happy Family & Group Photos',
      'Clean & Natural Photo Editing',
    ],
    primaryImage: MEDIA_BY_ID['wedding-kanjeevaram-bride'],
    secondaryImage: MEDIA_BY_ID['wedding-temple-hands'],
    fullWidthImage: MEDIA_BY_ID['wedding-temple-garlands'],
    heroImage: {
      ...MEDIA_BY_ID['wedding-kanjeevaram-bride'],
      src: '/images/client/wedding-kanjeevaram-bride-hero.webp',
      width: 640,
      height: 890,
      objectPosition: '50% 5%',
    },
    heroObjectPosition: '50% 5%',
    galleryIds: [
      'wedding-kanjeevaram-bride',
      'wedding-temple-hands',
      'wedding-temple-garlands',
      'wedding-temple-rituals-grid',
      'wedding-temple-steps-couple',
      'wedding-reception-adore',
      'wedding-reception-close',
      'wedding-valaikappu-bond',
    ],
    relatedSlugs: ['pre-wedding', 'cinema', 'portraits'],
  },
  {
    slug: 'pre-wedding',
    index: '02',
    name: 'Pre-Wedding',
    shortDesc: 'Fun couple photos and love stories before your wedding day.',
    heroEyebrow: '02 - PRE-WEDDING STORIES',
    heroHeadline: 'Sweet love stories in natural light.',
    intro:
      'Before your wedding, relax and enjoy a fun photo shoot with your partner at the beach or in nice outdoor places.',
    philosophyTitle: 'Be Yourself, Enjoy the Moment',
    philosophyBody:
      'No hard poses needed. Walk on the beach, smile together, and enjoy your time. We take natural photos that show your real love.',
    highlights: [
      'Beach & Nice Outdoor Locations',
      'Help With Outfits & Matching Colours',
      'Morning & Sunset Photo Shoots',
      'Simple Love-Story Couple Photos',
    ],
    primaryImage: MEDIA_BY_ID['prewedding-beach-walk'],
    secondaryImage: MEDIA_BY_ID['prewedding-heritage-forehead'],
    fullWidthImage: MEDIA_BY_ID['prewedding-heritage-embrace'],
    heroObjectPosition: '50% 36%',
    galleryIds: [
      'prewedding-beach-walk',
      'prewedding-heritage-forehead',
      'prewedding-heritage-embrace',
      'prewedding-beach-story-grid',
      'prewedding-beach-waves',
      'prewedding-car-lifestyle',
      'prewedding-cabana-monochrome',
      'cinema-golden-hour-silhouette',
    ],
    relatedSlugs: ['weddings', 'cinema', 'fashion'],
  },
  {
    slug: 'fashion',
    index: '03',
    name: 'Fashion',
    shortDesc: 'Stylish photos for clothing brands, designers, and models.',
    heroEyebrow: '03 - FASHION EDITORIALS',
    heroHeadline: 'Good light, great style, and clear looks.',
    intro:
      'We take sharp, stylish photos for designers, clothing shops, models, and new dress collections.',
    philosophyTitle: 'Clean & Stylish Photos Every Time',
    philosophyBody:
      'Good fashion photos show the dress clearly and look great. From outdoor street shoots to bright daylight sets, we use simple lighting so every look stands out.',
    highlights: [
      'Designer Dress & Bridal Wear Shoots',
      'Outdoor & Evening Fashion Photos',
      'Simple Pose & Styling Help',
      'Clear Photos for Print & Instagram',
    ],
    primaryImage: MEDIA_BY_ID['fashion-evening-editorial'],
    secondaryImage: MEDIA_BY_ID['fashion-temple-black-silk'],
    fullWidthImage: MEDIA_BY_ID['fashion-gold-silk-portrait'],
    heroObjectPosition: '50% 24%',
    galleryIds: [
      'fashion-evening-editorial',
      'fashion-gold-silk-portrait',
      'fashion-temple-black-silk',
      'wedding-reception-adore',
      'portrait-eternal-glow',
      'commercial-royal-jhumka',
    ],
    relatedSlugs: ['commercial', 'portraits', 'cinema'],
  },
  {
    slug: 'portraits',
    index: '04',
    name: 'Portraits',
    shortDesc: 'Nice personal photos, family photos, and work profile pictures.',
    heroEyebrow: '04 - PORTRAITURE',
    heroHeadline: 'Natural smiles and clear personal photos.',
    intro:
      'From solo portraits and family functions to kids and office profile photos, we take simple and nice pictures of you.',
    philosophyTitle: 'Photos That Show the Real You',
    philosophyBody:
      'Good photos start when you feel comfortable. With soft lights or natural daylight, we take clear pictures that you will be happy to share and frame at home.',
    highlights: [
      'Solo & Studio Portraits',
      'Family Functions & Home Photos',
      'Kids & Outdoor Garden Photos',
      'Office & Profile Headshots',
    ],
    primaryImage: MEDIA_BY_ID['portrait-moon-silhouette'],
    secondaryImage: MEDIA_BY_ID['portrait-eternal-glow'],
    fullWidthImage: MEDIA_BY_ID['portrait-floral-arch-night'],
    heroImage: MEDIA_BY_ID['fashion-gold-silk-portrait'],
    heroObjectPosition: '50% 12%',
    galleryIds: [
      'portrait-moon-silhouette',
      'portrait-eternal-glow',
      'portrait-floral-arch-night',
      'portrait-crescent-moon-day',
      'portrait-garden-carriage',
      'wedding-valaikappu-bond',
    ],
    relatedSlugs: ['fashion', 'weddings', 'commercial'],
  },
  {
    slug: 'commercial',
    index: '05',
    name: 'Commercial',
    shortDesc: 'Clear photos for your business, products, and ads.',
    heroEyebrow: '05 - COMMERCIAL & BRAND',
    heroHeadline: 'Clear photos that make your brand look great.',
    intro:
      'We take sharp product photos for jewellery, handmade items, shops, and brands so customers notice your work right away.',
    philosophyTitle: 'Clear Details That Build Trust',
    philosophyBody:
      'Good lighting makes gold, jewellery, and products look neat and real. We shoot clean close-up photos ready for ads, posters, websites, and social media.',
    highlights: [
      'Gold & Bridal Jewellery Close-Up Photos',
      'Neat Product & Background Styling',
      'Photos for Ads & Online Stores',
      'True Colours Ready for Business Use',
    ],
    primaryImage: MEDIA_BY_ID['commercial-royal-jhumka'],
    secondaryImage: MEDIA_BY_ID['fashion-evening-editorial'],
    fullWidthImage: MEDIA_BY_ID['fashion-temple-black-silk'],
    galleryIds: [
      'commercial-royal-jhumka',
      'fashion-evening-editorial',
      'wedding-kanjeevaram-bride',
      'portrait-moon-silhouette',
    ],
    relatedSlugs: ['fashion', 'cinema', 'portraits'],
  },
  {
    slug: 'cinema',
    index: '06',
    name: 'Cinema',
    shortDesc: 'Beautiful wedding videos, love stories, and promo videos.',
    heroEyebrow: '06 - CINEMATOGRAPHY',
    heroHeadline: 'Videos that bring your memories back.',
    intro:
      'We make smooth, clear videos with real sounds and warm lighting so you can watch and feel your special day again.',
    philosophyTitle: 'A Real Story in Every Video',
    philosophyBody:
      'We do not just join random clips. We edit your happy smiles, vows, and celebrations into one neat video that you and your family will love watching every year.',
    highlights: [
      'Full Wedding Videos & Short Teasers',
      'Pre-Wedding Love Story Videos',
      'Business & Product Promo Videos',
      'Clear Sound & Smooth Colour Editing',
    ],
    primaryImage: MEDIA_BY_ID['cinema-golden-hour-silhouette'],
    secondaryImage: MEDIA_BY_ID['cinema-reception-flourish'],
    fullWidthImage: MEDIA_BY_ID['portrait-floral-arch-night'],
    galleryIds: [
      'cinema-golden-hour-silhouette',
      'cinema-reception-flourish',
      'prewedding-beach-walk',
      'wedding-temple-hands',
      'wedding-reception-close',
    ],
    relatedSlugs: ['weddings', 'pre-wedding', 'commercial'],
  },
];

export const SERVICE_BY_SLUG: Record<ServiceSlug, ServiceDetail> = Object.fromEntries(
  SERVICES.map((s) => [s.slug, s])
) as Record<ServiceSlug, ServiceDetail>;

export interface FeaturedProjectItem {
  id: string;
  title: string;
  category: ServiceSlug;
  categoryLabel: string;
  location: string;
  subtitle: string;
  image: MediaAsset;
  secondaryImage?: MediaAsset;
  storySlug: string;
}

export const FEATURED_PROJECTS: FeaturedProjectItem[] = [
  {
    id: 'proj-weddings',
    title: 'Temple Vows in Turmeric Silk',
    category: 'weddings',
    categoryLabel: '01 - Weddings',
    location: 'South Indian Heritage Temple',
    subtitle: 'Sacred garlands, henna-adorned hands, and sunlit stone steps captured with quiet reverence.',
    image: MEDIA_BY_ID['wedding-temple-hands'],
    secondaryImage: MEDIA_BY_ID['wedding-kanjeevaram-bride'],
    storySlug: 'a-traditional-celebration',
  },
  {
    id: 'proj-prewedding',
    title: 'Ochre Streets & Crimson Tide',
    category: 'pre-wedding',
    categoryLabel: '02 - Pre-Wedding',
    location: 'Puducherry & Coromandel Coast',
    subtitle: 'Sunlit heritage facades transitioning into barefoot moments along the morning surf.',
    image: MEDIA_BY_ID['prewedding-heritage-forehead'],
    secondaryImage: MEDIA_BY_ID['prewedding-beach-walk'],
    storySlug: 'a-beautiful-pre-wedding-story',
  },
  {
    id: 'proj-fashion',
    title: 'Twilight Silhouette & Crimson Arches',
    category: 'fashion',
    categoryLabel: '03 - Fashion',
    location: 'Palace Courtyard & Evening Boulevard',
    subtitle: 'Contrasting architectural colour blocking with warm nocturnal street editorial lighting.',
    image: MEDIA_BY_ID['fashion-temple-black-silk'],
    secondaryImage: MEDIA_BY_ID['fashion-evening-editorial'],
    storySlug: 'the-art-of-fashion',
  },
  {
    id: 'proj-portraits',
    title: 'Lunar Grace & Nocturnal Florals',
    category: 'portraits',
    categoryLabel: '04 - Portraits',
    location: 'Studio & Twilight Estate',
    subtitle: 'Chiaroscuro moonlit profiles paired with warm Edison-bulb garden portraiture.',
    image: MEDIA_BY_ID['portrait-floral-arch-night'],
    secondaryImage: MEDIA_BY_ID['portrait-moon-silhouette'],
    storySlug: 'portraits-of-personality',
  },
  {
    id: 'proj-commercial',
    title: 'The Royal Collection - Fine Jhumka',
    category: 'commercial',
    categoryLabel: '05 - Commercial',
    location: 'Macro Jewellery Studio',
    subtitle: 'Natural dew, lush foliage, and precision lighting celebrating heirloom goldsmithing.',
    image: MEDIA_BY_ID['commercial-royal-jhumka'],
    storySlug: 'stories-behind-a-brand',
  },
  {
    id: 'proj-cinema',
    title: 'Golden Hour & Ballroom Flourish',
    category: 'cinema',
    categoryLabel: '06 - Cinema',
    location: 'Sunset Ridge & Grand Ballroom',
    subtitle: 'Backlit rim light and candid reception motion frames graded in warm film tones.',
    image: MEDIA_BY_ID['cinema-golden-hour-silhouette'],
    secondaryImage: MEDIA_BY_ID['cinema-reception-flourish'],
    storySlug: 'moments-in-motion',
  },
];

export interface BtsStage {
  step: string;
  title: string;
  description: string;
  detail: string;
  image: MediaAsset;
  objectPosition?: string;
}

export const BTS_STAGES: BtsStage[] = [
  {
    step: '01',
    title: 'DISCOVERY',
    description: "Understanding the client's vision.",
    detail:
      'Every project opens with an unhurried conversation around traditions, mood boards, brand ethos, and personal stories.',
    image: MEDIA_BY_ID['wedding-kanjeevaram-bride'],
  },
  {
    step: '02',
    title: 'PLANNING',
    description: 'Preparing concepts, locations and schedules.',
    detail:
      'We scout golden-hour angles, coordinate wardrobe palettes, and structure relaxed timelines so nothing feels rushed.',
    image: MEDIA_BY_ID['prewedding-heritage-embrace'],
    objectPosition: '50% 43%',
  },
  {
    step: '03',
    title: 'CAPTURE',
    description: 'Capturing emotions, expressions and meaningful moments.',
    detail:
      'Our photographers and cinematographers move discreetly, balancing sculpted portraits with candid fleeting emotion.',
    image: MEDIA_BY_ID['portrait-floral-arch-night'],
  },
  {
    step: '04',
    title: 'EDITING',
    description: 'Professional retouching and cinematic colour grading.',
    detail:
      'Each frame is curated by hand and graded for warm skin tones, silk richness, and timeless editorial contrast.',
    image: MEDIA_BY_ID['commercial-royal-jhumka'],
  },
  {
    step: '05',
    title: 'DELIVERY',
    description: 'Presenting the final photographs and films.',
    detail:
      'Delivered via private high-resolution galleries, archival print layouts, and master cinema reels built to endure.',
    image: MEDIA_BY_ID['wedding-reception-close'],
  },
];

export interface PhotographyStory {
  slug: string;
  title: string;
  categoryLabel: string;
  category: ServiceSlug;
  location: string;
  note: string;
  shortDescription: string;
  narrative: string;
  coverImage: MediaAsset;
  photoIds: string[];
}

export const PHOTOGRAPHY_STORIES: PhotographyStory[] = [
  {
    slug: 'a-traditional-celebration',
    title: 'A Traditional Celebration',
    categoryLabel: 'Weddings',
    category: 'weddings',
    location: 'Temple Courtyard & Grand Hall',
    note: 'Curated Showcase Story',
    shortDescription:
      'Turmeric-dyed silk, jasmine garlands, henna details, and warm ballroom vows preserved across every ritual.',
    narrative:
      'This wedding narrative brings together serene morning temple ceremonies and glittering evening receptions. From the quiet clasp of henna-adorned hands to sunlit stone steps and chandelier portraits, every frame honours tradition and affection.',
    coverImage: MEDIA_BY_ID['wedding-temple-garlands'],
    photoIds: [
      'wedding-kanjeevaram-bride',
      'wedding-temple-hands',
      'wedding-temple-garlands',
      'wedding-temple-rituals-grid',
      'wedding-temple-steps-couple',
      'wedding-reception-adore',
      'wedding-reception-close',
      'wedding-valaikappu-bond',
    ],
  },
  {
    slug: 'a-beautiful-pre-wedding-story',
    title: 'A Beautiful Pre-Wedding Story',
    categoryLabel: 'Pre-Wedding',
    category: 'pre-wedding',
    location: 'Puducherry & Coromandel Coast',
    note: 'Curated Showcase Story',
    shortDescription:
      'Heritage yellow boulevards, coastal waves at sunrise, and quiet glances before the big day.',
    narrative:
      'Blending colonial street textures with open ocean breezes, this pre-wedding chapter celebrates spontaneous warmth. Matching palettes, barefoot walks, and calm architectural corners let personality shine effortlessly.',
    coverImage: MEDIA_BY_ID['prewedding-heritage-forehead'],
    photoIds: [
      'prewedding-heritage-forehead',
      'prewedding-heritage-embrace',
      'prewedding-beach-walk',
      'prewedding-beach-story-grid',
      'prewedding-beach-waves',
      'prewedding-car-lifestyle',
      'prewedding-cabana-monochrome',
    ],
  },
  {
    slug: 'the-art-of-fashion',
    title: 'The Art of Fashion',
    categoryLabel: 'Fashion',
    category: 'fashion',
    location: 'Evening Boulevard & Palace Arches',
    note: 'Curated Showcase Story',
    shortDescription:
      'Expressive styling, vibrant architectural framing, and nocturnal bokeh crafted with editorial poise.',
    narrative:
      'Fashion storytelling thrives on contrast - crisp architectural lines against sweeping silk, twilight city glow against metallic beadwork. Each frame treats wardrobe and expression as living sculpture.',
    coverImage: MEDIA_BY_ID['fashion-evening-editorial'],
    photoIds: [
      'fashion-evening-editorial',
      'fashion-gold-silk-portrait',
      'fashion-temple-black-silk',
      'wedding-reception-adore',
      'portrait-eternal-glow',
    ],
  },
  {
    slug: 'portraits-of-personality',
    title: 'Portraits of Personality',
    categoryLabel: 'Portraits',
    category: 'portraits',
    location: 'Studio & Botanical Estates',
    note: 'Curated Showcase Story',
    shortDescription:
      'Dramatic moonlit profiles, traditional jasmine portraits, and joyful family installations.',
    narrative:
      'Whether illuminated by a sculpted full-moon rim light or nestled inside twilight garden arches, our portrait series captures poise, warmth, and milestone memories across generations.',
    coverImage: MEDIA_BY_ID['portrait-moon-silhouette'],
    photoIds: [
      'portrait-moon-silhouette',
      'portrait-eternal-glow',
      'portrait-floral-arch-night',
      'portrait-crescent-moon-day',
      'portrait-garden-carriage',
    ],
  },
  {
    slug: 'stories-behind-a-brand',
    title: 'Stories Behind a Brand',
    categoryLabel: 'Commercial',
    category: 'commercial',
    location: 'Commercial Macro Studio',
    note: 'Curated Showcase Story',
    shortDescription:
      'The Royal Collection jhumka campaign - macro craftsmanship set against dewy botanical foliage.',
    narrative:
      'Luxury product photography succeeds when texture tells the brand story. Here, pearl drops, emerald inlays, and antique gold filigree rest against deep green leaves to evoke organic opulence.',
    coverImage: MEDIA_BY_ID['commercial-royal-jhumka'],
    photoIds: [
      'commercial-royal-jhumka',
      'wedding-kanjeevaram-bride',
      'fashion-evening-editorial',
    ],
  },
  {
    slug: 'moments-in-motion',
    title: 'Moments in Motion',
    categoryLabel: 'Cinema',
    category: 'cinema',
    location: 'Sunset Ridge & Grand Ballroom',
    note: 'Curated Showcase Story',
    shortDescription:
      'Radiant golden-hour silhouettes and candid reception frames crafted for cinematic storytelling.',
    narrative:
      'Built from living light and unguarded emotion, our cinema stills bridge still photography and motion picture aesthetics - warm sun flares, rhythmic motion, and atmospheric depth.',
    coverImage: MEDIA_BY_ID['cinema-golden-hour-silhouette'],
    photoIds: [
      'cinema-golden-hour-silhouette',
      'cinema-reception-flourish',
      'wedding-reception-close',
      'prewedding-beach-walk',
    ],
  },
];

export const STORY_BY_SLUG: Record<string, PhotographyStory> = Object.fromEntries(
  PHOTOGRAPHY_STORIES.map((s) => [s.slug, s])
);

export interface SignatureMomentItem {
  label: string;
  image: MediaAsset;
  spanClass: string;
}

export const SIGNATURE_MOMENTS: SignatureMomentItem[] = [
  {
    label: 'Emotional Expressions',
    image: MEDIA_BY_ID['portrait-eternal-glow'],
    spanClass: 'md:col-span-4 aspect-[4/5]',
  },
  {
    label: 'Couple Portraits',
    image: MEDIA_BY_ID['prewedding-heritage-embrace'],
    spanClass: 'md:col-span-4 aspect-[3/4]',
  },
  {
    label: 'Family Moments',
    image: {
      id: 'portrait-family-moments',
      src: '/images/client/portrait-family-moments.webp?v=2',
      alt: 'Studio portrait of a smiling South Indian family of four in coordinated white and blue attire against a deep burgundy drape',
      title: 'Family Moments',
      caption: 'Warm studio family portraiture celebrating togetherness across generations against a rich burgundy backdrop.',
      category: 'portraits',
      aspect: 'portrait',
      width: 593,
      height: 877,
      objectPosition: '50% 18%',
      location: 'Studio Portrait',
      isClientPhoto: true,
    },
    spanClass: 'md:col-span-4 aspect-[3/4]',
  },
  {
    label: 'Traditional Details',
    image: MEDIA_BY_ID['wedding-temple-hands'],
    spanClass: 'md:col-span-3 aspect-[4/5]',
  },
  {
    label: 'Creative Portraits',
    image: MEDIA_BY_ID['portrait-moon-silhouette'],
    spanClass: 'md:col-span-3 aspect-[3/4]',
  },
  {
    label: 'Fashion Expressions',
    image: MEDIA_BY_ID['fashion-evening-editorial'],
    spanClass: 'md:col-span-3 aspect-[3/4]',
  },
  {
    label: 'Product Details',
    image: MEDIA_BY_ID['commercial-royal-jhumka'],
    spanClass: 'md:col-span-3 aspect-[4/5]',
  },
  {
    label: 'Candid Moments',
    image: MEDIA_BY_ID['prewedding-beach-waves'],
    spanClass: 'md:col-span-4 aspect-[4/5]',
  },
  {
    label: 'Cinematic Frames',
    image: MEDIA_BY_ID['cinema-reception-flourish'],
    spanClass: 'md:col-span-4 aspect-[4/5]',
  },
  {
    label: 'Golden Hour Photography',
    image: MEDIA_BY_ID['cinema-golden-hour-silhouette'],
    spanClass: 'md:col-span-4 aspect-[4/5]',
  },
  {
    label: 'Artistic Compositions',
    image: MEDIA_BY_ID['portrait-floral-arch-night'],
    spanClass: 'md:col-span-12 aspect-[21/9]',
  },
];

export interface TestimonialSlot {
  id: string;
  service: string;
  statusLabel: string;
  quote: string;
  clientLabel: string;
  image: MediaAsset;
}

/**
 * Notice: Per studio integrity guidelines, actual customer reviews are NOT invented.
 * These editorial slots demonstrate the slider and are clearly marked as ready for verified client quotes.
 */
export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: 'test-wedding',
    service: 'Weddings',
    statusLabel: 'Sample Review',
    quote:
      'We were a bit nervous in front of the camera, but the MS Yogi Studio team made us feel so relaxed the whole day. When we saw our temple wedding photos, my mom actually teared up. Every small smile and family moment was captured just the way it happened.',
    clientLabel: 'Wedding Client · Coimbatore',
    image: MEDIA_BY_ID['wedding-temple-garlands'],
  },
  {
    id: 'test-prewedding',
    service: 'Pre-Wedding',
    statusLabel: 'Sample Review',
    quote:
      'We did not want stiff poses at all, and they understood that right away. Our shoot in Puducherry felt like just roaming around and having fun together. Every photo looks so natural and warm - we still cannot pick just one to frame!',
    clientLabel: 'Pre-Wedding Client · Puducherry',
    image: MEDIA_BY_ID['prewedding-heritage-forehead'],
  },
  {
    id: 'test-commercial',
    service: 'Commercial & Fashion',
    statusLabel: 'Sample Review',
    quote:
      'Honestly, the close-up shots of our jhumkas came out way better than we expected. The shine on the gold and the pearl details look so real and clean. Our customers started messaging us the very day we posted them.',
    clientLabel: 'Jewellery Brand Client · Chennai',
    image: MEDIA_BY_ID['commercial-royal-jhumka'],
  },
];
