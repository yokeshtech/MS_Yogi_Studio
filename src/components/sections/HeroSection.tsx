import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { MEDIA_BY_ID } from '../../data/mediaConfig';
import { useEnquiryModal } from '../../context/EnquiryModalContext';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { openEnquiry } = useEnquiryModal();
  const { enable3DInteractive, prefersReducedMotion } = useDeviceCapabilities();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24 });

  // Multi-layer subtle 3D parallax transforms (active on desktop fine pointers)
  const bgX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const bgY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const midX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const midY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);
  const fgX = useTransform(smoothX, [-0.5, 0.5], [22, -22]);
  const fgY = useTransform(smoothY, [-0.5, 0.5], [16, -16]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3, 3]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3, -3]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const scrollDepth = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!enable3DInteractive || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const primaryHero = MEDIA_BY_ID['cinema-golden-hour-silhouette'];
  const bridePlate = MEDIA_BY_ID['wedding-kanjeevaram-bride'];
  const jhumkaPlate = MEDIA_BY_ID['commercial-royal-jhumka'];

  const scrollToEnquiry = () => {
    openEnquiry();
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[96svh] bg-[#0B0A09] text-[#F4EFE6] overflow-hidden flex items-end pt-20 pb-7 sm:pb-10"
    >
      {/* Background Atmospheric Layer */}
      <motion.div
        style={
          enable3DInteractive
            ? { x: bgX, y: bgY, scale: scrollScale }
            : prefersReducedMotion
            ? undefined
            : { scale: scrollScale }
        }
        className="absolute inset-[-4%] pointer-events-none"
      >
        <img
          src={primaryHero.src}
          alt={primaryHero.alt}
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          style={{ objectPosition: '50% 24%' }}
          className="w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-[#0B0A09]/65 to-black/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0A09]/92 via-[#0B0A09]/55 to-transparent" />
      </motion.div>

      {/* Soft Right-Side Golden-Hour Ambient Rim Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ambient-light-hero"
      />

      {/* Main Content + 3D Layered Editorial Plates */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-8 items-end">
          {/* Left Editorial Typography */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.92, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3"
            >
              <span className="h-[1px] w-8 bg-[#D4B17A]" aria-hidden="true" />
              <span className="font-lemon text-[10px] sm:text-[10.5px] uppercase tracking-[0.24em] brand-gold-text font-medium">
                MS Yogi Studio · Photography &amp; Cinema
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0.92, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-2 sm:space-y-3"
            >
              <span className="block font-lemon text-[1.95rem] sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] leading-[1.12] tracking-[0.04em] font-medium brand-ivory-text">
                EVERY FRAME HAS A STORY.
              </span>
              <span className="block font-editorial italic font-light text-3xl sm:text-5xl lg:text-[3.85rem] xl:text-[4.35rem] leading-[1.06] tracking-[-0.01em] brand-gold-text pr-2">
                Every story deserves to be remembered.
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0.92, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-hero-body text-sm sm:text-base lg:text-[1.08rem] text-[#E3DACB] max-w-xl leading-relaxed font-light"
            >
              Where modern Indian elegance meets heartfelt storytelling — turning unforgettable
              Weddings, dreamy Pre-Weddings, bold Fashion, soulful Portraits, striking Commercial
              work, and breathtaking Cinema into timeless art.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.92, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-3 px-7 py-4 font-lemon text-[10px] uppercase tracking-[0.2em] font-medium bg-[#D4B17A] text-[#0D0C0B] hover:bg-[#EBD2A8] transition-colors"
              >
                <span>Explore Portfolio</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={scrollToEnquiry}
                className="inline-flex items-center gap-3 px-7 py-4 font-lemon text-[10px] uppercase tracking-[0.2em] font-medium border border-[#F4EFE6]/35 text-[#F7F1E7] hover:border-[#D4B17A] hover:text-[#EBD2A8] transition-colors cursor-pointer"
              >
                <span>Enquire Now</span>
              </button>
            </motion.div>
          </div>

          {/* Right Layered 3D Depth Gallery Plates (Desktop & Tablet) */}
          <div className="lg:col-span-5 hidden md:block">
            <motion.div
              style={
                enable3DInteractive
                  ? {
                      rotateX,
                      rotateY,
                      y: scrollDepth,
                      transformStyle: 'preserve-3d',
                    }
                  : prefersReducedMotion
                  ? undefined
                  : { y: scrollDepth }
              }
              className="perspective-1200 relative h-[400px] lg:h-[460px] flex items-center justify-end"
            >
              {/* Mid Layer: Bridal Kanjeevaram Plate */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0.92, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                style={enable3DInteractive ? { x: midX, y: midY } : undefined}
                className="relative w-[64%] aspect-[4/5] border border-white/15 shadow-2xl overflow-hidden bg-[#151311]"
              >
                <img
                  src={bridePlate.src}
                  alt={bridePlate.alt}
                  loading="eager"
                  style={{ objectPosition: bridePlate.objectPosition }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/35 to-transparent text-right">
                  <span className="font-lemon text-[9.5px] uppercase tracking-[0.2em] text-[#E4C388] block">
                    01 · Weddings
                  </span>
                  <span className="font-editorial text-lg text-[#F7F1E7]">
                    {bridePlate.title}
                  </span>
                </div>
              </motion.div>

              {/* Foreground Depth Plate: Royal Jhumka Commercial Study */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0.92, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                style={enable3DInteractive ? { x: fgX, y: fgY } : undefined}
                className="absolute left-0 bottom-3 w-[40%] aspect-[4/5] border border-[#C8A97E]/40 shadow-2xl overflow-hidden bg-[#151311]"
              >
                <img
                  src={jhumkaPlate.src}
                  alt={jhumkaPlate.alt}
                  loading="eager"
                  style={{ objectPosition: jhumkaPlate.objectPosition }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 to-transparent">
                  <span className="font-lemon text-[8.5px] uppercase tracking-[0.18em] text-[#E4C388] block">
                    05 · Commercial
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-8 sm:mt-10 flex items-center justify-between border-t border-white/15 pt-4 font-lemon text-[9.5px] uppercase tracking-[0.2em] text-[#CFC5B4]">
          <a
            href="#portfolio-intro"
            className="inline-flex items-center gap-2.5 hover:text-[#EBD2A8] transition-colors"
          >
            <ArrowDown className="w-3.5 h-3.5 text-[#D4B17A] animate-bounce" />
            <span>Scroll to Explore</span>
          </a>
          <span className="hidden sm:inline text-[#CFC5B4]">
            Weddings · Pre-Wedding · Fashion · Portraits · Commercial · Cinema
          </span>
        </div>
      </div>
    </section>
  );
}
