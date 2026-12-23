import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, Expand } from 'lucide-react';
import { MEDIA_BY_ID, type ServiceSlug } from '../data/mediaConfig';
import { SERVICE_BY_SLUG, STUDIO_INFO } from '../data/studioData';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { EditorialReveal, SectionHeading, Tilt3D } from '../components/MotionPrimitives';
import { LazyImage } from '../components/LazyImage';
import { Lightbox } from '../components/Lightbox';

export function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? SERVICE_BY_SLUG[slug as ServiceSlug] : undefined;
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const { openEnquiry } = useEnquiryModal();

  useEffect(() => {
    if (service) {
      document.title = `${service.name} Photography | ${STUDIO_INFO.fullName}`;
    }
    setLightboxIdx(null);
  }, [service]);

  if (!service) {
    return <Navigate to="/" replace />;
  }

  const galleryItems = service.galleryIds
    .map((id) => MEDIA_BY_ID[id])
    .filter(Boolean);

  const portraitItems = galleryItems
    .map((photo, idx) => ({ photo, idx }))
    .filter(({ photo }) => photo.aspect !== 'landscape');

  const landscapeItems = galleryItems
    .map((photo, idx) => ({ photo, idx }))
    .filter(({ photo }) => photo.aspect === 'landscape');

  const portraitGridClass =
    portraitItems.length === 4 || portraitItems.length === 8
      ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6'
      : portraitItems.length === 5
      ? 'flex flex-wrap justify-center gap-5 sm:gap-6'
      : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6';

  const portraitCardWidth =
    portraitItems.length === 5
      ? 'w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]'
      : '';

  const heroMedia = service.heroImage ?? service.primaryImage;

  return (
    <main className="bg-[var(--bg-primary)] theme-surface">
      {/* 1. Compact Service Hero */}
      <section className="relative min-h-[56svh] bg-[#0B0A09] text-[#F4EFE6] flex items-end pt-28 pb-12 overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="relative w-full h-full lg:w-[52%] lg:ml-auto overflow-hidden">
            <img
              src={heroMedia.src}
              alt={heroMedia.alt}
              loading="eager"
              decoding="sync"
              style={{ objectPosition: service.heroObjectPosition ?? heroMedia.objectPosition }}
              className={`w-full h-full object-cover opacity-50 sm:opacity-65 lg:opacity-80 ${service.heroImgClassName ?? ''}`}
            />
            <div className="hidden lg:block absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#0B0A09] via-[#0B0A09]/70 to-transparent" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0A09]/92 via-[#0B0A09]/68 to-[#0B0A09]/25 lg:from-[#0B0A09] lg:via-[#0B0A09]/40 lg:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-transparent to-[#0B0A09]/60" />
          <div className="absolute inset-0 ambient-light-hero" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 w-full space-y-5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#E4C388] hover:text-[#FFF8EB] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Studio</span>
          </Link>

          <span className="block text-[11px] uppercase tracking-[0.3em] brand-gold-text">
            {service.heroEyebrow}
          </span>

          <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[4.8rem] leading-[1.02] font-normal uppercase tracking-wide brand-ivory-text">
            {service.name}
          </h1>

          <p className="font-editorial italic text-xl sm:text-2xl brand-gold-text font-light pr-1">
            {service.heroHeadline}
          </p>

          <p className="text-sm sm:text-base text-[#E3DACB] max-w-2xl leading-relaxed font-light">
            {service.intro}
          </p>
        </div>
      </section>

      {/* 2. Photography Philosophy & Highlights */}
      <section className="py-12 sm:py-14 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] theme-surface">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <SectionHeading
              eyebrow="Photography Philosophy"
              title={service.philosophyTitle}
            />
            <EditorialReveal delay={0.1}>
              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] font-light max-w-2xl">
                {service.philosophyBody}
              </p>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-5">
            <EditorialReveal delay={0.15}>
              <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 sm:p-8 space-y-4">
                <span className="text-[11px] uppercase tracking-[0.26em] text-gold-metallic block">
                  What We Craft
                </span>
                <ul className="space-y-3">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[var(--text-secondary)] font-light"
                    >
                      <Check className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* 3. Curated Gallery (single deduplicated showcase) */}
      <section className="py-12 sm:py-14 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] theme-surface">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          <SectionHeading
            eyebrow={`${service.name} Gallery`}
            title="CURATED FRAMES & DETAILS."
            subtitle="Click any photograph to view it full screen."
          />

          {portraitItems.length > 0 && (
            <div className={portraitGridClass}>
              {portraitItems.map(({ photo, idx }, order) => (
                <EditorialReveal
                  key={photo.id}
                  delay={(order % 4) * 0.04}
                  className={portraitCardWidth}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="group relative w-full block text-left overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-gallery)] cursor-pointer"
                  >
                    <Tilt3D maxTilt={4}>
                      <LazyImage
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        objectPosition={photo.objectPosition}
                        className="aspect-[4/5]"
                        imgClassName="group-hover:scale-105 transition-transform duration-700"
                      />
                    </Tilt3D>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                      <div className="flex justify-end">
                        <span className="w-9 h-9 flex items-center justify-center bg-black/60 border border-white/25 text-[#F4EFE6]">
                          <Expand className="w-4 h-4" />
                        </span>
                      </div>
                      <div>
                        <h3 className="font-editorial text-xl text-[#F4EFE6]">{photo.title}</h3>
                        <p className="text-xs text-[#D5CEC2] font-light line-clamp-2">
                          {photo.caption}
                        </p>
                      </div>
                    </div>
                  </button>
                </EditorialReveal>
              ))}
            </div>
          )}

          {landscapeItems.length > 0 && (
            <div className="grid grid-cols-1 gap-6">
              {landscapeItems.map(({ photo, idx }, order) => (
                <EditorialReveal key={photo.id} delay={order * 0.05}>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="group relative w-full block text-left overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-gallery)] cursor-pointer"
                  >
                    <Tilt3D maxTilt={2.5} scaleOnHover={1.008}>
                      <LazyImage
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        objectPosition={photo.objectPosition}
                        className="w-full aspect-[2/1]"
                        imgClassName="group-hover:scale-[1.03] transition-transform duration-700"
                      />
                    </Tilt3D>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                      <div className="flex justify-end">
                        <span className="w-9 h-9 flex items-center justify-center bg-black/60 border border-white/25 text-[#F4EFE6]">
                          <Expand className="w-4 h-4" />
                        </span>
                      </div>
                      <div>
                        <h3 className="font-editorial text-xl text-[#F4EFE6]">{photo.title}</h3>
                        <p className="text-xs text-[#D5CEC2] font-light line-clamp-2">
                          {photo.caption}
                        </p>
                      </div>
                    </div>
                  </button>
                </EditorialReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Enquiry CTA */}
      <section className="py-12 sm:py-14 bg-[var(--bg-primary)] theme-surface">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto space-y-5">
            <h2 className="font-editorial text-3xl sm:text-4xl text-heading-premium leading-tight">
              Planning your {service.name.toLowerCase()} story?
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] font-light">
              Share your dates, venue, or creative brief with our studio team to check availability.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={openEnquiry}
                className="inline-flex items-center gap-3 px-8 py-4 text-[11px] uppercase tracking-[0.24em] font-medium bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
              >
                <span>Begin Your Story</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <Lightbox
        items={galleryItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onPrev={() =>
          setLightboxIdx((prev) =>
            prev === null ? null : (prev - 1 + galleryItems.length) % galleryItems.length
          )
        }
        onNext={() =>
          setLightboxIdx((prev) =>
            prev === null ? null : (prev + 1) % galleryItems.length
          )
        }
      />
    </main>
  );
}
