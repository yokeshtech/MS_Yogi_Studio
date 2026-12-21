import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Film, Pause, Play, X } from 'lucide-react';
import { MEDIA_BY_ID } from '../../data/mediaConfig';
import { EditorialReveal, SectionHeading, Tilt3D } from '../MotionPrimitives';

const REEL_CHAPTERS = [
  {
    title: 'Golden Hour Reverie',
    category: 'Pre-Wedding & Cinema',
    caption: 'Warm rim light and sun flare framing an unhurried sunset silhouette.',
    media: MEDIA_BY_ID['cinema-golden-hour-silhouette'],
  },
  {
    title: 'Temple Vows in Silk',
    category: 'Wedding Film',
    caption: 'Sacred morning rituals on stone temple steps amidst jasmine and turmeric.',
    media: MEDIA_BY_ID['wedding-temple-hands'],
  },
  {
    title: 'Flourish — Grand Reception',
    category: 'Evening Cinema',
    caption: 'Candid joy and editorial pacing beneath ballroom chandeliers.',
    media: MEDIA_BY_ID['cinema-reception-flourish'],
  },
  {
    title: 'One Heart on the Shore',
    category: 'Coastal Motion',
    caption: 'Rhythmic barefoot strides along the Coromandel tide at first light.',
    media: MEDIA_BY_ID['prewedding-beach-walk'],
  },
];

export function CinemaShowcaseSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [chapterIdx, setChapterIdx] = useState(0);

  const poster = MEDIA_BY_ID['cinema-golden-hour-silhouette'];

  useEffect(() => {
    if (!modalOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [modalOpen]);

  useEffect(() => {
    if (!modalOpen || !isPlaying) return;
    const timer = window.setInterval(() => {
      setChapterIdx((i) => (i + 1) % REEL_CHAPTERS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [modalOpen, isPlaying]);

  const currentChapter = REEL_CHAPTERS[chapterIdx];

  return (
    <section
      id="cinema-showcase"
      className="py-24 sm:py-32 bg-[var(--bg-primary)] theme-surface border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
        <SectionHeading
          eyebrow="Cinematic Film"
          title="STORIES IN MOTION & SOUND."
          subtitle="An editorial preview of our cinema aesthetic — warm backlit silhouettes, natural rhythm, and colour-graded motion storytelling."
        />

        <EditorialReveal>
          <Tilt3D maxTilt={2.5} scaleOnHover={1.008}>
            <div className="relative overflow-hidden border border-[var(--border-subtle)] bg-[#0D0C0B] aspect-[16/9] max-h-[640px] w-full group">
              <img
                src={poster.src}
                alt={poster.alt}
                loading="lazy"
                style={{ objectPosition: '50% 35%' }}
                className="w-full h-full object-cover opacity-80 group-hover:scale-[1.03] transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/30" />

              {/* Center Play Button */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setChapterIdx(0);
                    setIsPlaying(true);
                    setModalOpen(true);
                  }}
                  aria-label="Open cinematic showcase modal"
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-[#C8A97E]/70 bg-black/55 backdrop-blur-sm flex items-center justify-center text-[#F4EFE6] hover:bg-[#C8A97E] hover:text-[#0D0C0B] hover:scale-105 transition-all duration-300 cursor-pointer"
                >
                  <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1" />
                </button>
                <span className="mt-5 font-lemon text-[10px] uppercase tracking-[0.24em] brand-gold-text">
                  Cinema Showreel Preview · 06 Cinema
                </span>
                <h3 className="mt-2 font-editorial text-3xl sm:text-5xl brand-ivory-text">
                  Golden Hour &amp; Sacred Vows
                </h3>
              </div>

              {/* Bottom Metadata */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 flex flex-wrap items-center justify-between gap-4 font-lemon text-[9.5px] uppercase tracking-[0.18em] text-[#CFC5B4]">
                <span className="inline-flex items-center gap-2">
                  <Film className="w-4 h-4 text-[#D4B17A]" />
                  <span>Wedding Films · Pre-Wedding · Brand Motion</span>
                </span>
                <span className="text-[#E4C388]">Click to Watch Preview</span>
              </div>
            </div>
          </Tilt3D>
        </EditorialReveal>
      </div>

      {/* Full-Screen Cinema Reel Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Cinematic Showcase Reel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[95] bg-[#080706]/97 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8 text-[#F4EFE6]"
            onClick={() => setModalOpen(false)}
          >
            {/* Modal Top Bar */}
            <div
              className="flex items-center justify-between gap-4 z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-0.5">
                <span className="font-lemon text-[9.5px] uppercase tracking-[0.22em] text-[#E4C388] block">
                  MS Yogi Studio · Cinema Motion Preview
                </span>
                <h4 className="font-editorial text-xl sm:text-2xl brand-ivory-text">
                  {currentChapter.title}
                </h4>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause reel' : 'Play reel'}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-white/20 font-lemon text-[9.5px] uppercase tracking-[0.16em] hover:border-[#D4B17A] hover:text-[#EBD2A8] transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close video modal"
                  className="w-10 h-10 flex items-center justify-center border border-white/20 hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Widescreen Motion Stage */}
            <div
              className="relative flex-1 max-w-6xl w-full mx-auto my-5 overflow-hidden border border-white/15 bg-black flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentChapter.media.id}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full relative"
                >
                  <img
                    src={currentChapter.media.src}
                    alt={currentChapter.media.alt}
                    style={{ objectPosition: currentChapter.media.objectPosition }}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
                  <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <span className="font-lemon text-[9.5px] uppercase tracking-[0.22em] text-[#E4C388] block mb-1">
                        {currentChapter.category}
                      </span>
                      <p className="text-sm sm:text-base text-[#E4DDD2] font-light max-w-xl">
                        {currentChapter.caption}
                      </p>
                    </div>
                    <span className="font-lemon text-[9.5px] uppercase tracking-[0.18em] text-[#CFC5B4]">
                      Chapter 0{chapterIdx + 1} / 0{REEL_CHAPTERS.length}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Chapter Scrubber */}
            <div
              className="max-w-4xl w-full mx-auto grid grid-cols-2 sm:grid-cols-4 gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              {REEL_CHAPTERS.map((chap, idx) => {
                const active = idx === chapterIdx;
                return (
                  <button
                    key={chap.title}
                    type="button"
                    onClick={() => setChapterIdx(idx)}
                    className={`text-left p-3 border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#C8A97E] bg-white/10'
                        : 'border-white/15 hover:border-white/35'
                    }`}
                  >
                    <span className="font-lemon text-[9px] uppercase tracking-[0.2em] text-[#E4C388] block">
                      0{idx + 1} · {chap.category}
                    </span>
                    <span className="font-editorial text-base text-[#F4EFE6] line-clamp-1">
                      {chap.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
