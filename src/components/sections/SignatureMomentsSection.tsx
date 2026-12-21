import { useState } from 'react';
import { SIGNATURE_MOMENTS } from '../../data/studioData';
import type { MediaAsset } from '../../data/mediaConfig';
import { EditorialReveal, SectionHeading, Tilt3D } from '../MotionPrimitives';
import { LazyImage } from '../LazyImage';
import { Lightbox } from '../Lightbox';

export function SignatureMomentsSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const lightboxItems: MediaAsset[] = SIGNATURE_MOMENTS.map((m) => m.image);

  return (
    <section
      id="signature-style"
      className="py-24 sm:py-32 bg-[var(--bg-secondary)] theme-surface border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16 sm:space-y-20">
        <SectionHeading
          eyebrow="Our Signature Style"
          title="THE MOMENTS THAT MAKE EVERY FRAME SPECIAL."
          subtitle="Emotional expressions, heritage details, candid spontaneity, golden hour light, and artistic compositions across varied formats."
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {SIGNATURE_MOMENTS.map((moment, idx) => (
            <EditorialReveal
              key={moment.label}
              delay={(idx % 4) * 0.05}
              className={moment.spanClass}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group relative w-full h-full block text-left overflow-hidden border border-[var(--border-subtle)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Tilt3D maxTilt={3.5} className="w-full h-full">
                  <LazyImage
                    src={moment.image.src}
                    alt={moment.image.alt}
                    width={moment.image.width}
                    height={moment.image.height}
                    objectPosition={moment.image.objectPosition}
                    className="w-full h-full"
                    imgClassName="group-hover:scale-105 transition-transform duration-700"
                  />
                </Tilt3D>
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex items-end justify-between">
                  <div>
                    <span className="font-lemon text-[9px] uppercase tracking-[0.2em] text-[#E4C388] block mb-1">
                      Signature Moment
                    </span>
                    <span className="font-editorial text-xl sm:text-2xl text-[#F7F1E7]">
                      {moment.label}
                    </span>
                  </div>
                </div>
              </button>
            </EditorialReveal>
          ))}
        </div>
      </div>

      <Lightbox
        items={lightboxItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onPrev={() =>
          setActiveIndex((prev) =>
            prev === null ? null : (prev - 1 + lightboxItems.length) % lightboxItems.length
          )
        }
        onNext={() =>
          setActiveIndex((prev) =>
            prev === null ? null : (prev + 1) % lightboxItems.length
          )
        }
      />
    </section>
  );
}
