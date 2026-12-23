import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { STUDIO_FAQS } from '../../data/seoConfig';
import { EditorialReveal, SectionHeading } from '../MotionPrimitives';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-14 sm:py-20 bg-[var(--bg-secondary)] theme-surface border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Heading */}
          <div className="lg:col-span-4 space-y-4">
            <SectionHeading
              eyebrow="Frequently Asked"
              title="CLEAR ANSWERS BEFORE YOU BOOK."
              subtitle="Everything couples, families, and brands ask before planning a shoot with MS Yogi Studio in Cuddalore, Puducherry, or Chennai."
            />
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-8">
            <EditorialReveal>
              <div className="border-t border-[var(--border-subtle)]">
                {STUDIO_FAQS.map((item, idx) => {
                  const isOpen = openIndex === idx;
                  const panelId = `faq-panel-${idx}`;
                  const buttonId = `faq-trigger-${idx}`;

                  return (
                    <div
                      key={item.question}
                      className="border-b border-[var(--border-subtle)]"
                    >
                      <h3>
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenIndex(isOpen ? null : idx)}
                          className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                        >
                          <span className="font-editorial text-xl sm:text-2xl font-normal text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors leading-snug">
                            {item.question}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`w-8 h-8 shrink-0 flex items-center justify-center border border-[var(--border-subtle)] text-[var(--accent-text)] transition-transform duration-300 ${
                              isOpen ? 'rotate-45 border-[var(--accent)]' : ''
                            }`}
                          >
                            <Plus className="w-4 h-4" />
                          </span>
                        </button>
                      </h3>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pb-6 pr-8 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] font-light max-w-3xl">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
