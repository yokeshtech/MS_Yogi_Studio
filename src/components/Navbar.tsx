import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { SERVICES, STUDIO_INFO } from '../data/studioData';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { openEnquiry } = useEnquiryModal();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleSectionLink = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate(`/#${sectionId}`);
  };

  const handleEnquireClick = () => {
    setMobileMenuOpen(false);
    openEnquiry();
  };

  const isServiceRoute = location.pathname.startsWith('/services/');
  const headerSurface = scrolled
    ? 'bg-[var(--bg-primary)]/92 backdrop-blur-md border-b border-[var(--border-subtle)] py-3.5'
    : 'bg-gradient-to-b from-black/55 via-black/25 to-transparent py-5';

  // Over dark hero images when unscrolled, enforce warm ivory text for readability in both themes
  const navTextClass = scrolled
    ? 'text-[var(--text-primary)]'
    : 'text-[#F4EFE6]';

  const navMutedClass = scrolled
    ? 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
    : 'text-[#F4EFE6]/85 hover:text-[#F4EFE6]';

  const useLightLogo = scrolled && theme === 'light';

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${headerSurface}`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          {/* LEFT: Studio Logo */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`group flex items-center gap-3 sm:gap-3.5 shrink-0 focus:outline-none ${navTextClass}`}
            aria-label={`${STUDIO_INFO.fullName} Home`}
          >
            <img
              src={useLightLogo ? '/images/ms-yogi-logo-light.png' : '/images/ms-yogi-logo-dark.png'}
              alt="MS Yogi Studio"
              width={617}
              height={320}
              loading="eager"
              decoding="sync"
              className={`h-10 sm:h-12 w-auto object-contain shrink-0 transition-transform duration-300 group-hover:scale-[1.03] ${
                scrolled ? '' : 'drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]'
              }`}
            />
            <span
              aria-hidden="true"
              className={`h-8 sm:h-9 w-[1px] shrink-0 transition-colors ${
                scrolled ? 'bg-[var(--border-strong)]' : 'bg-[#C8A97E]/45'
              }`}
            />
            <span className="flex flex-col items-center justify-center gap-1 leading-none whitespace-nowrap">
              <span
                className={`font-luxury-mark text-[1.05rem] sm:text-[1.3rem] font-semibold uppercase tracking-[0.2em] pl-[0.2em] transition-all duration-300 group-hover:tracking-[0.22em] group-hover:pl-[0.22em] ${
                  useLightLogo
                    ? 'brand-gold-text-light'
                    : 'brand-gold-text drop-shadow-[0_1px_10px_rgba(200,169,126,0.22)]'
                }`}
              >
                {STUDIO_INFO.name}
              </span>
              <span className="hidden sm:flex w-full items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`h-[1px] flex-1 transition-all duration-300 group-hover:opacity-100 ${
                    useLightLogo ? 'bg-[#0F2E26]/45' : 'bg-[#C8A97E]/65 opacity-80'
                  }`}
                />
                <span
                  className={`font-lemon text-[8px] font-medium uppercase tracking-[0.42em] pl-[0.42em] transition-colors ${
                    useLightLogo
                      ? 'text-[#735020] group-hover:text-[#0F2E26]'
                      : 'text-[#E7CA96] group-hover:text-[#FFF8EB]'
                  }`}
                >
                  Studio
                </span>
                <span
                  aria-hidden="true"
                  className={`h-[1px] flex-1 transition-all duration-300 group-hover:opacity-100 ${
                    useLightLogo ? 'bg-[#0F2E26]/45' : 'bg-[#C8A97E]/65 opacity-80'
                  }`}
                />
              </span>
            </span>
          </Link>

          {/* CENTER: Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-9"
          >
            <Link
              to="/"
              data-active={location.pathname === '/' && !location.hash}
              className={`editorial-underline font-lemon text-[10px] uppercase tracking-[0.19em] font-medium transition-colors ${navMutedClass}`}
            >
              Home
            </Link>

            {/* SERVICES DROPDOWN */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((o) => !o)}
                data-active={isServiceRoute}
                className={`editorial-underline flex items-center gap-1.5 font-lemon text-[10px] uppercase tracking-[0.19em] font-medium transition-colors cursor-pointer ${navMutedClass}`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-4 w-72"
                  >
                    <div className="bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-[var(--card-shadow)] p-3">
                      <div className="px-3 py-1.5 border-b border-[var(--border-subtle)] mb-1.5">
                        <span className="font-lemon text-[9.5px] uppercase tracking-[0.22em] text-[var(--accent-text)]">
                          Our Services
                        </span>
                      </div>
                      <ul className="space-y-0.5">
                        {SERVICES.map((service) => {
                          const active = location.pathname === `/services/${service.slug}`;
                          return (
                            <li key={service.slug}>
                              <Link
                                to={`/services/${service.slug}`}
                                className={`flex items-center justify-between px-3 py-2.5 font-lemon text-[10px] tracking-[0.14em] uppercase transition-colors ${
                                  active
                                    ? 'bg-[var(--bg-gallery)] text-[var(--accent-text)]'
                                    : 'text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--accent-text)]'
                                }`}
                              >
                                <span className="flex items-center gap-3">
                                  <span className="font-editorial italic text-sm text-[var(--accent)]">
                                    {service.index}
                                  </span>
                                  <span>{service.name}</span>
                                </span>
                                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/portfolio"
              data-active={location.pathname === '/portfolio'}
              className={`editorial-underline font-lemon text-[10px] uppercase tracking-[0.19em] font-medium transition-colors ${navMutedClass}`}
            >
              Portfolio
            </Link>

            <button
              type="button"
              onClick={() => handleSectionLink('about')}
              className={`editorial-underline font-lemon text-[10px] uppercase tracking-[0.19em] font-medium transition-colors cursor-pointer ${navMutedClass}`}
            >
              About Us
            </button>

            <button
              type="button"
              onClick={() => handleSectionLink('contact')}
              className={`editorial-underline font-lemon text-[10px] uppercase tracking-[0.19em] font-medium transition-colors cursor-pointer ${navMutedClass}`}
            >
              Contact
            </button>
          </nav>

          {/* RIGHT: Theme Toggle + Enquire CTA + Mobile Trigger */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className={`relative w-10 h-10 flex items-center justify-center border transition-colors cursor-pointer ${
                scrolled
                  ? 'border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)]'
                  : 'border-white/25 text-[#F4EFE6] hover:border-[var(--accent)]'
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Sun className="w-4 h-4 text-[var(--accent)]" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 45, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -45, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Moon className="w-4 h-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={handleEnquireClick}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 font-lemon text-[10px] uppercase tracking-[0.18em] font-medium bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
            >
              <span>Enquire Now</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className={`lg:hidden w-10 h-10 flex items-center justify-center border cursor-pointer ${
                scrolled
                  ? 'border-[var(--border-subtle)] text-[var(--text-primary)]'
                  : 'border-white/25 text-[#F4EFE6]'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[var(--bg-primary)] text-[var(--text-primary)] pt-24 pb-10 px-6 overflow-y-auto lg:hidden"
          >
            <div className="max-w-md mx-auto flex flex-col justify-between min-h-full gap-8">
              <div className="space-y-6">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block font-editorial text-3xl tracking-wide border-b border-[var(--border-subtle)] pb-4"
                >
                  Home
                </Link>

                <div className="border-b border-[var(--border-subtle)] pb-4">
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((o) => !o)}
                    className="w-full flex items-center justify-between font-editorial text-3xl tracking-wide cursor-pointer"
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[var(--accent)] transition-transform duration-300 ${
                        mobileServicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {mobileServicesOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 grid grid-cols-1 gap-2.5 pl-2">
                          {SERVICES.map((s) => (
                            <Link
                              key={s.slug}
                              to={`/services/${s.slug}`}
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex items-center justify-between py-2 font-lemon text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)] hover:text-[var(--accent-text)]"
                            >
                              <span>
                                <span className="font-editorial italic text-[var(--accent)] mr-3">
                                  {s.index}
                                </span>
                                {s.name}
                              </span>
                              <ArrowUpRight className="w-4 h-4 opacity-60" />
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link
                  to="/portfolio"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block font-editorial text-3xl tracking-wide border-b border-[var(--border-subtle)] pb-4"
                >
                  Portfolio
                </Link>

                <button
                  type="button"
                  onClick={() => handleSectionLink('about')}
                  className="block w-full text-left font-editorial text-3xl tracking-wide border-b border-[var(--border-subtle)] pb-4 cursor-pointer"
                >
                  About Us
                </button>

                <button
                  type="button"
                  onClick={() => handleSectionLink('contact')}
                  className="block w-full text-left font-editorial text-3xl tracking-wide border-b border-[var(--border-subtle)] pb-4 cursor-pointer"
                >
                  Contact
                </button>
              </div>

              <div className="space-y-4 pt-4">
                <button
                  type="button"
                  onClick={handleEnquireClick}
                  className="w-full py-3.5 font-lemon text-[11px] uppercase tracking-[0.2em] font-medium bg-[var(--accent)] text-[var(--accent-contrast)]"
                >
                  Enquire Now
                </button>
                <p className="text-xs text-[var(--text-muted)] tracking-wider text-center">
                  {STUDIO_INFO.location}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
