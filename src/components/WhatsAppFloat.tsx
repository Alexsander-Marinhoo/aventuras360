import { generalLink } from '../lib/contact';
import { WhatsAppIcon } from './icons';

export function WhatsAppFloat() {
  return (
    <a
      href={generalLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Aventuras360° no WhatsApp"
      className="group fixed right-4 bottom-4 z-40 flex items-center gap-2 sm:right-6 sm:bottom-6"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-forest-dark opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Fale com a gente
      </span>
      <span className="relative grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.65)] transition-transform duration-300 group-hover:scale-110">
        <span className="absolute inset-0 animate-ping rounded-full bg-whatsapp opacity-20 [animation-duration:2.5s]" />
        <WhatsAppIcon size={28} className="relative" />
      </span>
    </a>
  );
}
