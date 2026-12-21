import { MEDIA_BY_ID } from '../../data/mediaConfig';
import { STUDIO_INFO } from '../../data/studioData';
import { EditorialReveal, SectionHeading, Tilt3D } from '../MotionPrimitives';
import { LazyImage } from '../LazyImage';

export function AboutSection() {
  const mainPhoto = MEDIA_BY_ID['wedding-temple-steps-couple'];
  const detailPhoto = MEDIA_BY_ID['portrait-eternal-glow'];

  return (
    <section
      id="about"
      className="py-24 sm:py-32 bg-[var(--bg-secondary)] theme-surface border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Split-Screen Photography */}
          <div className="lg:col-span-6 relative">
            <EditorialReveal>
              <div className="grid grid-cols-12 gap-4 sm:gap-6 items-end">
                <div className="col-span-8">
                  <Tilt3D maxTilt={4}>
                    <LazyImage
                      src={mainPhoto.src}
                      alt={mainPhoto.alt}
                      width={mainPhoto.width}
                      height={mainPhoto.height}
                      objectPosition={mainPhoto.objectPosition}
                      className="aspect-[4/5] shadow-[var(--card-shadow)]"
                    />
                  </Tilt3D>
                </div>
                <div className="col-span-4 pb-6">
                  <Tilt3D maxTilt={5}>
                    <LazyImage
                      src={detailPhoto.src}
                      alt={detailPhoto.alt}
                      width={detailPhoto.width}
                      height={detailPhoto.height}
                      objectPosition={detailPhoto.objectPosition}
                      className="aspect-[4/5] border border-[var(--border-subtle)] shadow-[var(--card-shadow)]"
                    />
                  </Tilt3D>
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* Right Philosophy & Creative Vision */}
          <div className="lg:col-span-6 space-y-8">
            <SectionHeading
              eyebrow="About Our Studio"
              title="MORE THAN PHOTOGRAPHERS. WE ARE STORYTELLERS."
            />

            <EditorialReveal delay={0.1} className="space-y-5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] font-light">
              <p>
                {STUDIO_INFO.fullName} is a photography and video studio with 7+ years of
                experience. We work with patience, care, and respect to capture real smiles and
                feelings.
              </p>
              <p>
                Whether it is a wedding, pre-wedding beach shoot, fashion shoot, family portrait,
                product photo, or wedding video, we stay calm in the background so every moment
                happens naturally.
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.18}>
              <div className="grid sm:grid-cols-2 gap-6 pt-6 border-t border-[var(--border-subtle)]">
                <div className="space-y-2">
                  <h3 className="font-lemon text-[10px] uppercase tracking-[0.2em] text-gold-metallic font-medium">
                    Photography Philosophy
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] font-light leading-relaxed">
                    Good light, real smiles, and neat framing matter more than short-lived trends —
                    so your photos look great today and for years to come.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-lemon text-[10px] uppercase tracking-[0.2em] text-gold-metallic font-medium">
                    Creative Approach
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] font-light leading-relaxed">
                    We plan together with you, keep posing easy and natural, and edit every photo
                    in-house to match your story.
                  </p>
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
