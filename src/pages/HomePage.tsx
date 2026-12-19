import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from '../components/sections/HeroSection';
import { PortfolioIntroSection } from '../components/sections/PortfolioIntroSection';
import { FeaturedServicesSection } from '../components/sections/FeaturedServicesSection';
import { BehindTheScenesSection } from '../components/sections/BehindTheScenesSection';
import { SignatureMomentsSection } from '../components/sections/SignatureMomentsSection';
import { GallerySection } from '../components/sections/GallerySection';
import { AboutSection } from '../components/sections/AboutSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { ContactSection } from '../components/sections/ContactSection';
import { MEDIA_ASSETS, MEDIA_BY_ID } from '../data/mediaConfig';
import { STUDIO_INFO } from '../data/studioData';

const HOME_FIRST_THREE_IDS = [
  'wedding-temple-hands',
  'wedding-temple-steps-couple',
  'wedding-reception-adore',
] as const;

const HOME_GALLERY_ITEMS = [
  ...HOME_FIRST_THREE_IDS.map((id) => MEDIA_BY_ID[id]).filter(Boolean),
  ...MEDIA_ASSETS.filter(
    (item) => !(HOME_FIRST_THREE_IDS as readonly string[]).includes(item.id)
  ),
];

export function HomePage() {
  const location = useLocation();

  useEffect(() => {
    document.title = `${STUDIO_INFO.fullName} — Luxury Photography & Cinematography Portfolio`;
  }, []);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const timer = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [location.hash]);

  return (
    <main>
      <HeroSection />
      <PortfolioIntroSection />
      <FeaturedServicesSection />
      <BehindTheScenesSection />
      <SignatureMomentsSection />
      <GallerySection items={HOME_GALLERY_ITEMS} initialVisibleCount={3} />
      <AboutSection />
      <TestimonialsSection />
      <ContactSection />
    </main>
  );
}
