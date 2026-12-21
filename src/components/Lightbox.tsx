import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import type { MediaAsset } from '../data/mediaConfig';

interface LightboxProps {
  items: MediaAsset[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing photograph: ${current.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[90] bg-[#0B0A09]/96 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between text-[#F4EFE6] z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-4">
              <span className="font-lemon text-[10px] tracking-[0.22em] uppercase text-[#E4C388]">
                {current.category.replace('-', ' ')}
              </span>
              <span className="font-lemon text-[10px] text-[#CFC5B4] tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="w-10 h-10 flex items-center justify-center border border-white/20 text-[#F4EFE6] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Image Stage */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous photograph"
                className="absolute left-0 sm:left-4 z-10 w-11 h-11 flex items-center justify-center bg-black/50 border border-white/15 text-[#F4EFE6] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-full max-w-5xl w-full h-full flex items-center justify-center px-12 sm:px-16"
            >
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[72vh] max-w-full w-auto h-auto object-contain shadow-2xl"
              />
            </motion.div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={onNext}
                aria-label="Next photograph"
                className="absolute right-0 sm:right-4 z-10 w-11 h-11 flex items-center justify-center bg-black/50 border border-white/15 text-[#F4EFE6] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Caption Bar */}
          <div
            className="max-w-3xl mx-auto text-center space-y-1.5 text-[#F4EFE6]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <h3 className="font-editorial text-xl sm:text-2xl tracking-wide brand-ivory-text">
                {current.title}
              </h3>
              {current.location && (
                <span className="inline-flex items-center gap-1 font-lemon text-[9.5px] uppercase tracking-[0.16em] text-[#E4C388]">
                  <MapPin className="w-3 h-3" />
                  {current.location}
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-[#B5ADA0] font-light leading-relaxed">
              {current.caption}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
