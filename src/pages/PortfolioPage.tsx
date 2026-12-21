import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { GallerySection } from '../components/sections/GallerySection';
import { SERVICES, STUDIO_INFO } from '../data/studioData';

export function PortfolioPage() {
  useEffect(() => {
    document.title = `Portfolio Gallery | ${STUDIO_INFO.fullName}`;
  }, []);

  return (
    <main className="bg-[var(--bg-primary)] theme-surface">
      {/* Portfolio Header Banner */}
      <section className="relative overflow-hidden pt-32 sm:pt-40 pb-14 bg-[#0B0A09] text-[#F4EFE6] border-b border-white/10">
        {/* Background Couple Photograph */}
        <div className="pointer-events-none absolute inset-0">
          <div className="relative w-full h-full lg:w-[62%] lg:ml-auto">
            <img
              src="/images/portfolio-header-couple.jpg"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="sync"
              style={{ objectPosition: '50% 20%' }}
              className="w-full h-full object-cover opacity-55 sm:opacity-65 lg:opacity-80"
            />
            {/* Seamless left blend into dark editorial canvas on desktop */}
            <div className="hidden lg:block absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#0B0A09] via-[#0B0A09]/70 to-transparent" />
          </div>
          {/* Overall atmospheric scrim for crisp readability across all viewports */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0A09]/92 via-[#0B0A09]/68 to-[#0B0A09]/25 lg:from-[#0B0A09] lg:via-[#0B0A09]/45 lg:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-transparent to-[#0B0A09]/65" />
          <div className="absolute inset-0 ambient-light-hero" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-6">
          <span className="font-lemon text-[10px] uppercase tracking-[0.24em] brand-gold-text block">
            {STUDIO_INFO.fullName} · Complete Archive
          </span>
          <h1 className="font-lemon text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.14] tracking-[0.04em] font-medium brand-ivory-text max-w-4xl">
            EVERY FRAME HAS A STORY.
          </h1>
          <p className="text-sm sm:text-base text-[#E3DACB] max-w-2xl font-light leading-relaxed">
            Explore our complete photography archive spanning Weddings, Pre-Wedding, Fashion,
            Portraits, Commercial, and Cinema.
          </p>

          <div className="pt-4 flex flex-wrap gap-3">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2 border border-white/20 bg-[#0B0A09]/45 backdrop-blur-[2px] font-lemon text-[9.5px] uppercase tracking-[0.16em] text-[#F7F1E7] hover:border-[#D4B17A] hover:text-[#EBD2A8] transition-colors"
              >
                <span>{s.index} · {s.name}</span>
                <ArrowUpRight className="w-3 h-3" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <GallerySection />
    </main>
  );
}
