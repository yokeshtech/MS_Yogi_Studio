import { STUDIO_INFO } from '../data/studioData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  const message = encodeURIComponent(
    `Hi ${STUDIO_INFO.fullName}, I would like to enquire about your photography & cinema services.`
  );
  const href = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${STUDIO_INFO.fullName} on WhatsApp`}
      className="group pointer-events-auto flex items-center gap-3 focus:outline-none"
    >
      <span className="hidden sm:inline-flex items-center px-3 py-1.5 bg-[#0D0C0B]/90 border border-[#C8A97E]/30 text-[#F7F1E7] text-[10px] uppercase tracking-[0.2em] opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shadow-lg backdrop-blur-sm whitespace-nowrap">
        Chat on WhatsApp
      </span>
      <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#25D366] text-white/95 flex items-center justify-center shadow-[0_4px_14px_rgba(0,0,0,0.35)] ring-1 ring-white/10 brightness-[0.86] transition-all duration-300 group-hover:scale-105 group-hover:brightness-[0.95] group-active:scale-95">
        <WhatsAppIcon className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
      </span>
    </a>
  );
}
