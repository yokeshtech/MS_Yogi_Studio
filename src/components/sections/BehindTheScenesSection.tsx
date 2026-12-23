import { BTS_STAGES } from '../../data/studioData';
import { EditorialReveal, SectionHeading, Tilt3D } from '../MotionPrimitives';
import { LazyImage } from '../LazyImage';

export function BehindTheScenesSection() {
  return (
    <section
      id="behind-the-scenes"
      className="py-14 sm:py-20 bg-[var(--bg-secondary)] theme-surface border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10 sm:space-y-14">
        <SectionHeading
          eyebrow="Behind The Scenes"
          title="BEHIND EVERY BEAUTIFUL PHOTOGRAPH IS A TEAM THAT TRULY CARES."
          subtitle="Five deliberate stages — from quiet discovery conversations to colour-calibrated archival delivery."
        />

        {/* Animated Vertical Editorial Timeline */}
        <div className="relative">
          {/* Connecting Line (Desktop Center / Mobile Left) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-4 bottom-4 w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[var(--border-strong)] to-transparent"
          />

          <div className="space-y-8 sm:space-y-10">
            {BTS_STAGES.map((stage, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <EditorialReveal key={stage.step} delay={idx * 0.06}>
                  <div className="relative grid md:grid-cols-12 gap-6 md:gap-12 items-center">
                    {/* Center Node Marker */}
                    <div
                      aria-hidden="true"
                      className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 items-center justify-center bg-[var(--bg-secondary)] border border-[var(--accent)] text-2xl leading-none font-editorial italic text-[var(--accent-text)] z-10"
                    >
                      {stage.step}
                    </div>

                    {/* Text Side */}
                    <div
                      className={`md:col-span-5 space-y-3 ${
                        isEven
                          ? 'md:text-right md:pr-8 md:order-1'
                          : 'md:text-left md:pl-8 md:col-start-8 md:order-2'
                      }`}
                    >
                      <span className="md:hidden font-editorial italic text-2xl text-[var(--accent-text)] block">
                        {stage.step}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.28em] text-gold-metallic block">
                        Stage {stage.step}
                      </span>
                      <h3 className="font-editorial text-3xl sm:text-4xl tracking-wide text-heading-premium">
                        {stage.step} — {stage.title}
                      </h3>
                      <p className="text-base text-[var(--text-primary)] font-normal">
                        {stage.description}
                      </p>
                      <p className="text-sm leading-relaxed text-[var(--text-secondary)] font-light">
                        {stage.detail}
                      </p>
                    </div>

                    {/* Thumbnail Side */}
                    <div
                      className={`md:col-span-5 ${
                        isEven
                          ? 'md:col-start-8 md:pl-8 md:order-2'
                          : 'md:col-start-1 md:pr-8 md:order-1'
                      }`}
                    >
                      <Tilt3D maxTilt={4.5}>
                        <div className="border border-[var(--border-subtle)] p-2 bg-[var(--bg-primary)]">
                          <LazyImage
                            src={stage.image.src}
                            alt={stage.image.alt}
                            width={stage.image.width}
                            height={stage.image.height}
                            objectPosition={stage.objectPosition ?? stage.image.objectPosition}
                            className="aspect-[16/10]"
                          />
                        </div>
                      </Tilt3D>
                    </div>
                  </div>
                </EditorialReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
