import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { GallerySection } from '../components/sections/GallerySection';
import { MEDIA_ASSETS } from '../data/mediaConfig';
import { buildPortfolioSchema, PORTFOLIO_SEO } from '../data/seoConfig';
import { SERVICES, STUDIO_INFO } from '../data/studioData';

export function PortfolioPage() {
  const portfolioJsonLd = useMemo(
    () => buildPortfolioSchema(MEDIA_ASSETS),
    []
  );

  return (
    <main className="bg-[var(--bg-primary)] theme-surface">
      <SEOHead meta={PORTFOLIO_SEO} jsonLd={portfolioJsonLd} />

      {/* Portfolio Header Banner */}
      <section className="relative overflow-hidden pt-24 sm:pt-28 pb-10 bg-[#0B0A09] text-[#F4EFE6] border-b border-white/10">
        {/* Background Couple Photograph */}
        <div className="pointer-events-none absolute inset-0">
          <div className="relative w-full h-full lg:w-[62%] lg:ml-auto">
            <img
              src="/images/portfolio-header-couple.webp"
              alt="Couple portrait at an evening wedding reception by MS Yogi Studio"
              aria-hidden="true"
              loading="eager"
              fetchPriority="high"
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

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-4 sm:space-y-5">
          <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.22em] text-[#CFC5B4]">
            <ol className="flex items-center gap-2">
              <li>
                <Link to="/" className="hover:text-[#EBD2A8] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#E4C388]" aria-current="page">
                Portfolio
              </li>
            </ol>
          </nav>

          <span className="text-[11px] uppercase tracking-[0.3em] brand-gold-text block">
            {STUDIO_INFO.fullName} · Complete Archive
          </span>
          <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[4.6rem] leading-[1.04] brand-ivory-text max-w-4xl">
            EVERY FRAME HAS A STORY.
          </h1>
          <p className="text-sm sm:text-base text-[#E3DACB] max-w-2xl font-light leading-relaxed">
            Explore our complete photography archive spanning Weddings, Pre-Wedding, Fashion,
            Portraits, Commercial, and Cinema across Cuddalore, Puducherry, Chennai, and Tamil Nadu.
          </p>

          <div className="pt-4 flex flex-wrap gap-3">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2 border border-white/20 bg-[#0B0A09]/45 backdrop-blur-[2px] text-[11px] uppercase tracking-[0.2em] text-[#F7F1E7] hover:border-[#D4B17A] hover:text-[#EBD2A8] transition-colors"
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
