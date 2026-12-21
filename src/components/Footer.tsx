import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { SERVICES, STUDIO_INFO } from '../data/studioData';
import { InstagramIcon } from './InstagramIcon';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const goToSection = (id: string) => {
    if (location.pathname === '/') {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate(`/#${id}`);
  };

  const isServicePage = location.pathname.startsWith('/services/');

  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)] theme-surface">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-24 pb-10">
        {/* Editorial Closing Statement */}
        <div className="pb-14 border-b border-[var(--border-subtle)] grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <span className="font-lemon text-[10px] uppercase tracking-[0.24em] text-gold-metallic block mb-4 font-medium">
              {STUDIO_INFO.fullName} · {STUDIO_INFO.tagline}
            </span>
            <p className="font-editorial text-3xl sm:text-5xl lg:text-[3.75rem] leading-[1.08] font-normal text-heading-premium pr-1">
              Every frame has a story. Every story deserves to be remembered.
            </p>
          </div>
          {!isServicePage && (
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() => goToSection('contact')}
                className="inline-flex items-center gap-3 px-7 py-4 font-lemon text-[10px] uppercase tracking-[0.2em] font-medium bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
              >
                <span>Begin Your Story</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Links Grid */}
        <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-[var(--border-subtle)]">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-baseline gap-2.5">
              <span className="font-luxury-mark text-2xl sm:text-[1.75rem] tracking-[0.16em] uppercase text-gold-metallic font-semibold">
                {STUDIO_INFO.name}
              </span>
              <span className="font-lemon text-[9.5px] tracking-[0.34em] uppercase text-[var(--accent-text)]">
                Studio
              </span>
            </Link>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm font-light">
              A South Indian photography and cinema studio crafting heirloom wedding stories,
              pre-wedding narratives, fashion editorials, fine portraits, and luxury commercial imagery.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-lemon text-[10px] uppercase tracking-[0.22em] text-[var(--accent-text)] font-medium">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>
                <Link to="/" className="hover:text-[var(--text-primary)] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-[var(--text-primary)] transition-colors">
                  Portfolio Gallery
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('about')}
                  className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('contact')}
                  className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-lemon text-[10px] uppercase tracking-[0.22em] text-[var(--accent-text)] font-medium">
              Our Services
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[var(--text-secondary)]">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-[var(--text-primary)] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="font-editorial italic text-[var(--accent)]">
                      {service.index}
                    </span>
                    <span>{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-lemon text-[10px] uppercase tracking-[0.22em] text-[var(--accent-text)] font-medium">
              Connect
            </h3>
            <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
              <li>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-[var(--text-primary)] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[var(--accent)]" />
                  <span>{STUDIO_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[var(--text-primary)] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[var(--accent)]" />
                  <span>WhatsApp · {STUDIO_INFO.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[var(--text-primary)] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-[var(--accent)]" />
                  <span>{STUDIO_INFO.instagramHandle}</span>
                </a>
              </li>
              <li className="text-xs text-[var(--text-muted)] pt-1 leading-relaxed">
                {STUDIO_INFO.location}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)] tracking-wider">
          <p>
            © {new Date().getFullYear()} {STUDIO_INFO.fullName}. All rights reserved.
          </p>
          <p className="font-lemon text-[9.5px] uppercase tracking-[0.18em]">
            Weddings · Pre-Wedding · Fashion · Portraits · Commercial · Cinema
          </p>
        </div>
      </div>
    </footer>
  );
}
