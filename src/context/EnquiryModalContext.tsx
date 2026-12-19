import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { EnquiryForm } from '../components/EnquiryForm';

interface EnquiryModalContextValue {
  isOpen: boolean;
  openEnquiry: () => void;
  closeEnquiry: () => void;
}

const EnquiryModalContext = createContext<EnquiryModalContextValue | null>(null);

export function EnquiryModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const { prefersReducedMotion } = useDeviceCapabilities();

  const openEnquiry = useCallback(() => setIsOpen(true), []);
  const closeEnquiry = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <EnquiryModalContext.Provider value={{ isOpen, openEnquiry, closeEnquiry }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="enquiry-tab-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.08 : 0.28 }}
            onClick={closeEnquiry}
            className="fixed inset-0 z-[70] flex items-start sm:items-center justify-center overflow-y-auto bg-[var(--overlay-scrim)] backdrop-blur-md p-4 sm:p-6 perspective-1400"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Enquiry Form"
              onClick={(e) => e.stopPropagation()}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotateX: 22, rotateY: -8, scale: 0.9, y: 38, z: -120 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, rotateX: 0, rotateY: 0, scale: 1, y: 0, z: 0 }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotateX: -14, rotateY: 6, scale: 0.93, y: 24, z: -80 }
              }
              transition={{
                duration: prefersReducedMotion ? 0.1 : 0.58,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative w-full max-w-2xl my-auto enquiry-card-depth"
              data-entry-active="true"
            >
              {/* Viewfinder corner brackets framing the floating 3D tab */}
              <div aria-hidden="true" className="pointer-events-none absolute -inset-px z-30">
                <span className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[var(--accent)]" />
                <span className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[var(--accent)]" />
                <span className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[var(--accent)]" />
              </div>

              {/* Close Tab Button in Top-Right Corner */}
              <button
                type="button"
                onClick={closeEnquiry}
                aria-label="Close enquiry tab"
                className="group absolute top-3 right-3 sm:top-4 sm:right-4 z-40 w-10 h-10 flex items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] transition-all duration-300 shadow-lg cursor-pointer"
              >
                <X className="w-4 h-4 transition-transform duration-300 group-hover:rotate-90" />
              </button>

              <EnquiryForm
                idPrefix="modal-enquiry"
                animateRows3D
                autoFocusName
                showSheen
                className="pt-16 sm:pt-16 border-[var(--border-strong)]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </EnquiryModalContext.Provider>
  );
}

export function useEnquiryModal() {
  const ctx = useContext(EnquiryModalContext);
  if (!ctx) {
    throw new Error('useEnquiryModal must be used inside EnquiryModalProvider');
  }
  return ctx;
}
