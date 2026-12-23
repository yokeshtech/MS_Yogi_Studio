import { Mail, MapPin } from 'lucide-react';
import { STUDIO_INFO } from '../../data/studioData';
import { EnquiryForm } from '../EnquiryForm';
import { InstagramIcon } from '../InstagramIcon';
import { WhatsAppIcon } from '../WhatsAppIcon';
import { EditorialReveal, SectionHeading } from '../MotionPrimitives';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-14 sm:py-20 bg-[var(--bg-primary)] theme-surface"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Copy & Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <SectionHeading
              eyebrow="Contact & Enquiry"
              title="YOUR STORY DESERVES TO BE CAPTURED BEAUTIFULLY."
              subtitle="Have a celebration, creative concept or project in mind? Let's make something unforgettable together."
            />

            <EditorialReveal delay={0.12} className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
              <a
                href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-3.5 border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors group"
              >
                <WhatsAppIcon className="w-5 h-5 text-[var(--accent-text)] shrink-0" />
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[var(--text-muted)] block">
                    WhatsApp Direct
                  </span>
                  <span className="text-sm text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors">
                    {STUDIO_INFO.whatsappDisplay}
                  </span>
                </div>
              </a>

              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="flex items-center gap-4 p-3.5 border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors group"
              >
                <Mail className="w-5 h-5 text-[var(--accent-text)] shrink-0" />
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[var(--text-muted)] block">
                    Studio Email
                  </span>
                  <span className="text-sm text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors">
                    {STUDIO_INFO.email}
                  </span>
                </div>
              </a>

              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-3.5 border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors group"
              >
                <InstagramIcon className="w-5 h-5 text-[var(--accent-text)] shrink-0" />
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[var(--text-muted)] block">
                    Instagram
                  </span>
                  <span className="text-sm text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors">
                    {STUDIO_INFO.instagramHandle}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 p-3.5 border border-[var(--border-subtle)]">
                <MapPin className="w-5 h-5 text-[var(--accent-text)] shrink-0" />
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[var(--text-muted)] block">
                    Studio Location
                  </span>
                  <span className="text-sm text-[var(--text-secondary)]">
                    {STUDIO_INFO.location}
                  </span>
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* Right Enquiry Form */}
          <div id="enquiry-form" className="lg:col-span-7 scroll-mt-24 sm:scroll-mt-28">
            <EditorialReveal delay={0.08}>
              <EnquiryForm idPrefix="enquiry" />
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
