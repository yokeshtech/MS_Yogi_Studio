import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceDetail } from '../../data/studioData';
import { EditorialReveal, SectionHeading, Tilt3D } from '../MotionPrimitives';
import { LazyImage } from '../LazyImage';

function ServiceExploreLink({ slug, label = 'Explore Gallery' }: { slug: string; label?: string }) {
  return (
    <Link
      to={`/services/${slug}`}
      className="group inline-flex items-center gap-3 pt-2 font-lemon text-[10px] uppercase tracking-[0.2em] font-medium text-[var(--text-primary)] hover:text-[var(--accent-text)] transition-colors"
    >
      <span className="border-b border-[var(--border-strong)] pb-1 group-hover:border-[var(--accent)] transition-colors">
        {label}
      </span>
      <span className="w-9 h-9 flex items-center justify-center border border-[var(--border-subtle)] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-contrast)] transition-all duration-300">
        <ArrowUpRight className="w-4 h-4" />
      </span>
    </Link>
  );
}

function ServiceHeaderBlock({ service }: { service: ServiceDetail }) {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <span className="font-editorial italic text-2xl sm:text-3xl text-gold-metallic pr-1">
          {service.index}
        </span>
        <span className="h-[1px] w-8 bg-[var(--border-strong)]" aria-hidden="true" />
        <span className="font-lemon text-[10px] uppercase tracking-[0.24em] text-[var(--text-muted)]">
          Our Service
        </span>
      </div>
      <h3 className="font-lemon text-3xl sm:text-[2.45rem] lg:text-[2.85rem] leading-[1.12] font-medium uppercase tracking-[0.05em] text-heading-premium">
        {service.name}
      </h3>
      <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] font-light max-w-lg">
        {service.shortDesc}
      </p>
      <p className="text-sm leading-relaxed text-[var(--text-muted)] font-light max-w-md">
        {service.intro}
      </p>
      <ServiceExploreLink slug={service.slug} />
    </div>
  );
}

export function FeaturedServicesSection() {
  const [weddings, preWedding, fashion, portraits, commercial, cinema] = SERVICES;

  return (
    <section
      id="services"
      className="relative overflow-hidden py-24 sm:py-32 bg-[var(--bg-secondary)] theme-surface border-b border-[var(--border-subtle)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[680px] ambient-light-right"
      />
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-24 sm:space-y-32">
        <SectionHeading
          eyebrow="Featured Photography"
          title="DISCOVER OUR WORLD THROUGH OUR SERVICES."
          subtitle="Our creative services crafted with care — each presented in its own unique style."
        />

        {/* 01 — WEDDINGS: Asymmetric Dual Portrait Overlap */}
        <EditorialReveal>
          <article className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 relative">
              <div className="grid grid-cols-12 gap-4 sm:gap-6 items-end">
                <div className="col-span-8">
                  <Tilt3D maxTilt={4}>
                    <LazyImage
                      src={weddings.primaryImage.src}
                      alt={weddings.primaryImage.alt}
                      width={weddings.primaryImage.width}
                      height={weddings.primaryImage.height}
                      objectPosition={weddings.primaryImage.objectPosition}
                      className="aspect-[4/5] shadow-[var(--card-shadow)]"
                    />
                  </Tilt3D>
                </div>
                <div className="col-span-4 pb-6 sm:pb-10">
                  <Tilt3D maxTilt={5}>
                    <LazyImage
                      src={weddings.secondaryImage.src}
                      alt={weddings.secondaryImage.alt}
                      width={weddings.secondaryImage.width}
                      height={weddings.secondaryImage.height}
                      objectPosition={weddings.secondaryImage.objectPosition}
                      className="aspect-[4/5] border border-[var(--border-subtle)] shadow-[var(--card-shadow)]"
                    />
                  </Tilt3D>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 lg:pl-6">
              <ServiceHeaderBlock service={weddings} />
            </div>
          </article>
        </EditorialReveal>

        {/* 02 — PRE-WEDDING: Reversed Split with Full-Height Coastal & Heritage Pair */}
        <EditorialReveal>
          <article className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <ServiceHeaderBlock service={preWedding} />
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2 grid grid-cols-12 gap-4 sm:gap-6 items-start">
              <div className="col-span-5 pt-8 sm:pt-14">
                <Tilt3D maxTilt={5}>
                  <LazyImage
                    src={preWedding.secondaryImage.src}
                    alt={preWedding.secondaryImage.alt}
                    width={preWedding.secondaryImage.width}
                    height={preWedding.secondaryImage.height}
                    objectPosition={preWedding.secondaryImage.objectPosition}
                    className="aspect-[2/3] shadow-[var(--card-shadow)]"
                  />
                </Tilt3D>
              </div>
              <div className="col-span-7">
                <Tilt3D maxTilt={4}>
                  <LazyImage
                    src={preWedding.primaryImage.src}
                    alt={preWedding.primaryImage.alt}
                    width={preWedding.primaryImage.width}
                    height={preWedding.primaryImage.height}
                    objectPosition={preWedding.primaryImage.objectPosition}
                    className="aspect-[4/5] shadow-[var(--card-shadow)]"
                  />
                </Tilt3D>
              </div>
            </div>
          </article>
        </EditorialReveal>

        {/* 03 — FASHION: Street Editorial Plate */}
        <EditorialReveal>
          <article className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <ServiceHeaderBlock service={fashion} />
            </div>
            <div className="lg:col-span-6">
              <div className="max-w-md mx-auto lg:ml-auto lg:mr-0">
                <Tilt3D maxTilt={4.5}>
                  <LazyImage
                    src={fashion.primaryImage.src}
                    alt={fashion.primaryImage.alt}
                    width={fashion.primaryImage.width}
                    height={fashion.primaryImage.height}
                    objectPosition={fashion.primaryImage.objectPosition}
                    className="aspect-[2/3] shadow-[var(--card-shadow)]"
                  />
                </Tilt3D>
              </div>
            </div>
          </article>
        </EditorialReveal>

        {/* 04 — PORTRAITS: Chiaroscuro Moon Silhouette + Jasmine Glow */}
        <EditorialReveal>
          <article className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <Tilt3D maxTilt={4.5}>
                <LazyImage
                  src={portraits.primaryImage.src}
                  alt={portraits.primaryImage.alt}
                  width={portraits.primaryImage.width}
                  height={portraits.primaryImage.height}
                  objectPosition={portraits.primaryImage.objectPosition}
                  className="aspect-[4/5] shadow-[var(--card-shadow)]"
                />
              </Tilt3D>
            </div>
            <div className="lg:col-span-6 space-y-10">
              <ServiceHeaderBlock service={portraits} />
              <div className="w-2/3 sm:w-1/2 ml-auto">
                <Tilt3D maxTilt={5}>
                  <LazyImage
                    src={portraits.secondaryImage.src}
                    alt={portraits.secondaryImage.alt}
                    width={portraits.secondaryImage.width}
                    height={portraits.secondaryImage.height}
                    objectPosition={portraits.secondaryImage.objectPosition}
                    className="aspect-[4/5] border border-[var(--border-subtle)] shadow-[var(--card-shadow)]"
                  />
                </Tilt3D>
              </div>
            </div>
          </article>
        </EditorialReveal>

        {/* 05 — COMMERCIAL: The Royal Collection Fine Ear-Piece Luxury Monograph Layout */}
        <EditorialReveal>
          <article className="relative overflow-hidden bg-[var(--bg-primary)] border border-[var(--border-subtle)] p-6 sm:p-10 lg:p-14 grid lg:grid-cols-12 gap-10 items-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 ambient-light-right"
            />
            <div className="relative z-10 lg:col-span-5 order-2 lg:order-1">
              <ServiceHeaderBlock service={commercial} />
              <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] grid grid-cols-2 gap-4 text-xs text-[var(--text-muted)] tracking-[0.08em]">
                <div>
                  <span className="font-lemon text-[9.5px] uppercase tracking-[0.2em] block text-[var(--accent-text)] mb-1">Subject</span>
                  <span>The Royal Collection · Jhumka</span>
                </div>
                <div>
                  <span className="font-lemon text-[9.5px] uppercase tracking-[0.2em] block text-[var(--accent-text)] mb-1">Discipline</span>
                  <span>Luxury Macro &amp; Botanical Set</span>
                </div>
              </div>
            </div>
            <div className="relative z-10 lg:col-span-7 order-1 lg:order-2">
              <Tilt3D maxTilt={4}>
                <LazyImage
                  src={commercial.primaryImage.src}
                  alt={commercial.primaryImage.alt}
                  width={commercial.primaryImage.width}
                  height={commercial.primaryImage.height}
                  objectPosition={commercial.primaryImage.objectPosition}
                  className="aspect-[4/5] max-h-[640px] mx-auto shadow-[var(--card-shadow)]"
                />
              </Tilt3D>
            </div>
          </article>
        </EditorialReveal>

        {/* 06 — CINEMA: Golden Hour & Grand Ballroom Motion Frames */}
        <EditorialReveal>
          <article className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 grid grid-cols-12 gap-4 sm:gap-6 items-center">
              <div className="col-span-7">
                <Tilt3D maxTilt={4.5}>
                  <LazyImage
                    src={cinema.primaryImage.src}
                    alt={cinema.primaryImage.alt}
                    width={cinema.primaryImage.width}
                    height={cinema.primaryImage.height}
                    objectPosition={cinema.primaryImage.objectPosition}
                    className="aspect-[4/5] shadow-[var(--card-shadow)]"
                  />
                </Tilt3D>
              </div>
              <div className="col-span-5">
                <Tilt3D maxTilt={5}>
                  <LazyImage
                    src={cinema.secondaryImage.src}
                    alt={cinema.secondaryImage.alt}
                    width={cinema.secondaryImage.width}
                    height={cinema.secondaryImage.height}
                    objectPosition={cinema.secondaryImage.objectPosition}
                    className="aspect-[4/5] shadow-[var(--card-shadow)]"
                  />
                </Tilt3D>
              </div>
            </div>
            <div className="lg:col-span-5 lg:pl-4">
              <ServiceHeaderBlock service={cinema} />
            </div>
          </article>
        </EditorialReveal>
      </div>
    </section>
  );
}
