import { Send } from 'lucide-react';
import { INSTAGRAM_URL, generalLink } from '../lib/contact';
import { navLinks } from './Header';
import { InstagramIcon, WhatsAppIcon } from './icons';

export function Footer() {
  return (
    <footer className="relative bg-forest-dark text-white">
      {/* Divisor ondulado */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute bottom-[calc(100%-1px)] left-0 h-12 w-full text-forest-dark sm:h-20"
      >
        <path
          fill="currentColor"
          d="M0 64c120-30 240-46 380-30s250 60 420 58 290-62 420-70 170 18 220 34v64H0Z"
        />
        <path
          fill="currentColor"
          opacity=".35"
          d="M0 40c160 10 300 50 470 44s310-60 470-58 330 46 500 30v64H0Z"
        />
      </svg>

      <div className="mx-auto max-w-6xl px-5 pt-14 pb-10 sm:px-8 sm:pt-16">
        <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:items-center lg:justify-between lg:text-left">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:gap-5">
            <Send size={44} strokeWidth={1.1} className="shrink-0 -rotate-12 text-ochre" />
            <div>
              <h2 className="text-3xl leading-[1.12] font-bold tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
                Vamos planejar sua{' '}
                <span className="mt-1 block font-extrabold text-ochre">próxima aventura?</span>
              </h2>
              <p className="mt-3 max-w-xl leading-relaxed text-white/75">
                Fale com nossa equipe no WhatsApp para consultar vagas, grupos fechados ou valores para sua cidade.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-end">
            <a
              href={generalLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-ochre px-7 py-4 text-base text-forest-dark hover:-translate-y-0.5 hover:bg-ochre-light sm:px-8"
              style={{ boxShadow: '0 14px 30px -14px rgba(200, 146, 50, 0.8)' }}
            >
              <WhatsAppIcon size={20} /> Chamar no WhatsApp <span className="arrow" aria-hidden="true">→</span>
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="grid size-12 place-items-center rounded-full border border-white/20 transition hover:border-ochre hover:bg-ochre hover:text-forest-dark"
            >
              <InstagramIcon size={20} />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-6 border-t border-white/10 pt-8 text-sm text-white/60 lg:flex-row lg:justify-between">
          <a href="#inicio" aria-label="Aventuras360° — voltar ao topo">
            <img
              src="/logo.svg"
              alt="Aventuras360°"
              width={1881}
              height={1232}
              loading="lazy"
              className="h-24 w-auto brightness-0 invert transition-transform duration-300 hover:scale-[1.03] sm:h-28"
            />
          </a>
          <nav aria-label="Rodapé">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-ochre">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-center">© 2026 Aventuras360°. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
