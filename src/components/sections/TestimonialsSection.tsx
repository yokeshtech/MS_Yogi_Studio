import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIAL_SLOTS } from '../../data/studioData';
import { EditorialReveal, SectionHeading } from '../MotionPrimitives';
import { LazyImage } from '../LazyImage';

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIAL_SLOTS[index];

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIAL_SLOTS.length) % TESTIMONIAL_SLOTS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIAL_SLOTS.length);

  return (
    <section
      id="testimonials"
      className="py-24 sm:py-32 bg-[var(--bg-secondary)] theme-surface border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Client Reflections"
            title="WORDS FROM OUR CLIENTS."
          />

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-11 h-11 flex items-center justify-center border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-11 h-11 flex items-center justify-center border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <EditorialReveal>
          <div className="relative overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 sm:p-12 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 ambient-light-right"
            />
            <div className="relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className="lg:col-span-4">
                  <LazyImage
                    src={current.image.src}
                    alt={current.image.alt}
                    width={current.image.width}
                    height={current.image.height}
                    objectPosition={current.image.objectPosition}
                    className="aspect-[4/5] max-w-[300px]"
                  />
                </div>

                <div className="lg:col-span-8 space-y-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <Quote className="w-6 h-6 text-[var(--accent-text)]" />
                    <span className="font-lemon text-[10px] uppercase tracking-[0.22em] text-gold-metallic">
                      {current.service}
                    </span>
                    <span className="font-lemon text-[9px] uppercase tracking-[0.16em] px-2.5 py-1 border border-[var(--border-subtle)] text-[var(--text-muted)]">
                      {current.statusLabel}
                    </span>
                  </div>

                  <blockquote className="font-editorial text-2xl sm:text-3xl lg:text-4xl leading-[1.28] text-heading-premium font-light italic pr-1">
                    &ldquo;{current.quote}&rdquo;
                  </blockquote>

                  <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
                    <span className="font-lemon text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                      {current.clientLabel}
                    </span>
                    <span className="font-lemon text-[10px] text-[var(--accent-text)] tabular-nums">
                      0{index + 1} / 0{TESTIMONIAL_SLOTS.length}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
