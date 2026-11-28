import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Compass } from 'lucide-react';
import { generalLink } from '../lib/contact';
import type { ImageName } from '../lib/images';
import { SmartImage } from './SmartImage';
import { WhatsAppIcon } from './icons';

const slides: { name: ImageName; alt: string; label: string }[] = [
  { name: 'hero-cataratas', alt: 'Cataratas do Iguaçu com arco-íris e mata atlântica', label: 'Cataratas do Iguaçu' },
  { name: 'hero-capitolio', alt: 'Cânions de Capitólio com lago verde-esmeralda', label: 'Cânions de Capitólio' },
  { name: 'hero-cachoeira', alt: 'Cachoeira na mata com trilheiros', label: 'Cachoeiras e trilhas' },
];

const SIZES = '100vw';

export function Hero() {
  const [index, setIndex] = useState(0);
  // As fotos 2 e 3 só são montadas após o carregamento da página (não competem com o LCP)
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const go = () => setReady(true);
    if (document.readyState === 'complete') setTimeout(go, 1200);
    else window.addEventListener('load', () => setTimeout(go, 1200), { once: true });
  }, []);

  const go = useCallback((dir: number) => setIndex((i) => (i + dir + slides.length) % slides.length), []);

  useEffect(() => {
    if (!ready || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => go(1), 6500);
    return () => clearInterval(id);
  }, [ready, paused, index, go]);

  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden bg-forest-dark"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Imagem de fundo full-bleed (100% da Hero, sem névoa branca) */}
      <div className="absolute inset-0 -z-20">
        {slides.map((s, i) =>
          i === 0 || ready ? (
            <SmartImage
              key={s.name}
              name={s.name}
              alt={i === index ? s.alt : ''}
              aria-hidden={i !== index}
              sizes={SIZES}
              priority={i === 0}
              className={`absolute inset-0 size-full object-cover object-center transition-[opacity,transform] duration-[1400ms] ease-out ${
                i === index ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
              }`}
            />
          ) : null,
        )}
      </div>

      {/* Vinheta escura cinematográfica lateral: preserva as cores vivas da foto e dá contraste máximo ao texto */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(16,26,15,0.45)_0%,rgba(16,26,15,0.72)_100%)] lg:bg-[linear-gradient(90deg,rgba(14,24,13,0.82)_0%,rgba(14,24,13,0.58)_36%,rgba(14,24,13,0.18)_62%,transparent_85%)]"
      />

      {/* Conteúdo com contraste Branco + Dourado (estilo cinematográfico / Reels) */}
      <div className="relative mx-auto flex min-h-[88svh] max-w-[1400px] items-center px-5 pt-32 pb-24 sm:px-8 lg:min-h-[94svh] lg:max-h-[920px] lg:py-32">
        <div className="relative max-w-2xl animate-pop-in lg:max-w-[44rem]">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-1.5 backdrop-blur-md">
            <Compass size={14} className="text-[#F5B942]" />
            <span className="text-[11px] font-bold tracking-[0.2em] text-white uppercase sm:text-xs">
              Explore • Aventure-se • Descubra
            </span>
          </span>

          <h1
            aria-label="Sua próxima grande aventura começa aqui"
            className="vm-title mt-5 items-start"
          >
            <span className="vm-top pl-1 text-[2.1rem] !text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)] sm:text-[3rem] lg:text-[3.5rem]">
              sua próxima grande
            </span>
            <span className="vm-word text-[4.5rem] !text-[#F5B942] drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:text-[6.8rem] lg:text-[8.1rem]">
              aventura
            </span>
            <span className="vm-bot self-end pr-2 text-[2.3rem] !text-white/95 drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)] sm:pr-4 sm:text-[3.35rem] lg:text-[3.9rem]">
              começa aqui.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed font-medium text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:text-lg">
            Excursões e expedições de ecoturismo com transporte seguro, guias especializados e roteiros inesquecíveis
            saindo do Norte do Paraná para os destinos mais incríveis do Brasil.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
            <a
              href="#passeios"
              className="btn bg-[#F5B942] px-7 py-4 text-base font-bold text-forest-dark shadow-[0_12px_28px_-8px_rgba(245,185,66,0.65)] hover:-translate-y-0.5 hover:bg-[#ffc44d]"
            >
              Ver Próximos Passeios <span className="arrow" aria-hidden="true">→</span>
            </a>
            <a
              href={generalLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/15 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-forest-dark"
            >
              <span className="grid size-7 place-items-center rounded-full bg-whatsapp text-white">
                <WhatsAppIcon size={16} />
              </span>
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Controles discretos do carrossel no canto inferior direito */}
      <div className="absolute right-4 bottom-6 z-10 flex items-center gap-2.5 sm:right-8 lg:right-24 lg:bottom-8">
        <span className="hidden rounded-full bg-black/35 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm sm:block">
          {slides[index].label}
        </span>
        <div className="flex gap-1.5" aria-hidden="true">
          {slides.map((s, i) => (
            <span
              key={s.name}
              className={`h-1.5 rounded-full bg-white shadow-sm transition-all duration-500 ${i === index ? 'w-6' : 'w-1.5 opacity-60'}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setReady(true);
            go(-1);
          }}
          aria-label="Foto anterior"
          className="grid size-10 place-items-center rounded-full bg-white/95 text-forest shadow-md transition hover:bg-white hover:text-ochre"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={() => {
            setReady(true);
            go(1);
          }}
          aria-label="Próxima foto"
          className="grid size-10 place-items-center rounded-full bg-white/95 text-forest shadow-md transition hover:bg-white hover:text-ochre"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
