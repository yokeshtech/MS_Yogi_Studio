import { ArrowUpRight } from 'lucide-react';
import { useEnquiryModal } from '../../context/EnquiryModalContext';
import { EditorialReveal } from '../MotionPrimitives';

export function PortfolioIntroSection() {
  const { openEnquiry } = useEnquiryModal();

  const scrollToEnquiry = () => {
    openEnquiry();
  };

  return (
    <section
      id="portfolio-intro"
      className="relative overflow-hidden py-24 sm:py-32 lg:py-36 bg-[var(--bg-primary)] theme-surface border-b border-[var(--border-subtle)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ambient-light-center"
      />
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <EditorialReveal>
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[var(--accent-text)]" aria-hidden="true" />
              <span className="font-lemon text-[10px] sm:text-[10.5px] uppercase tracking-[0.26em] font-medium text-gold-metallic">
                Our Portfolio
              </span>
              <span className="h-[1px] w-7 bg-[var(--accent-text)]" aria-hidden="true" />
            </div>
          </EditorialReveal>

          <EditorialReveal delay={0.1}>
            <h2 className="font-lemon text-2xl sm:text-4xl lg:text-[3.1rem] leading-[1.18] tracking-[0.04em] font-medium text-heading-premium">
              STORIES CAPTURED THROUGH OUR LENS.
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.18}>
            <p className="text-base sm:text-lg lg:text-xl leading-relaxed text-[var(--text-secondary)] max-w-2xl mx-auto font-light">
              From timeless celebrations to creative portraits and cinematic storytelling, explore
              the moments, people and stories we&apos;ve captured.
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.25}>
            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToEnquiry}
                className="inline-flex items-center gap-3 px-8 py-4 font-lemon text-[10px] uppercase tracking-[0.2em] font-medium border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] hover:border-[var(--accent)] transition-all duration-300 cursor-pointer"
              >
                <span>Enquire Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
