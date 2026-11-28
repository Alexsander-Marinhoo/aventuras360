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
      {/* Imagem de fundo full-bleed (100% da Hero) */}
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

      {/* "Bolha" branca esfumaçada no canto superior/esquerdo (igual ao modelo de referência) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_78%_75%_at_16%_36%,rgba(255,255,255,0.96)_0%,rgba(255,255,255,0.86)_32%,rgba(255,255,255,0.52)_58%,rgba(255,255,255,0.15)_76%,transparent_92%)] lg:bg-[radial-gradient(ellipse_56%_76%_at_18%_42%,rgba(255,255,255,0.96)_0%,rgba(255,255,255,0.85)_36%,rgba(255,255,255,0.48)_62%,rgba(255,255,255,0.12)_78%,transparent_94%)]"
      />

      {/* Leve vinheta apenas no canto inferior direito para leitura dos controles do carrossel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 -z-10 h-32 w-[26rem] bg-[radial-gradient(ellipse_at_100%_100%,rgba(0,0,0,0.38)_0%,rgba(0,0,0,0.12)_45%,transparent_75%)]"
      />

      {/* Conteúdo sobreposto à bolha branca */}
      <div className="relative mx-auto flex min-h-[88svh] max-w-6xl items-center px-5 pt-28 pb-24 sm:px-8 lg:min-h-[94svh] lg:max-h-[920px] lg:py-32">
        <div className="relative max-w-2xl animate-pop-in lg:max-w-[44rem]">
          {/* Núcleo extra da bolha de fumaça branca atrás do bloco de texto */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-10 -inset-y-8 -z-10 rounded-full bg-white/70 blur-3xl"
          />

          <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-1.5 shadow-sm ring-1 ring-forest/10">
            <Compass size={14} className="text-ochre" />
            <span className="kicker">Explore • Aventure-se • Descubra</span>
          </span>

          <h1
            aria-label="Sua próxima grande aventura começa aqui"
            className="vm-title mt-5 items-start"
          >
            <span className="vm-top pl-1 text-[2.1rem] sm:text-[3rem] lg:text-[3.5rem]">
              sua próxima grande
            </span>
            <span className="vm-word text-[4.5rem] sm:text-[6.8rem] lg:text-[8.1rem]">
              aventura
            </span>
            <span className="vm-bot self-end pr-2 text-[2.3rem] sm:pr-4 sm:text-[3.35rem] lg:text-[3.9rem]">
              começa aqui.
            </span>
          </h1>

          <p className="mt-5 text-base leading-relaxed font-medium text-ink/85 sm:text-lg">
            Excursões e expedições de ecoturismo com transporte seguro, guias especializados e roteiros inesquecíveis
            saindo do Norte do Paraná para os destinos mais incríveis do Brasil.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
            <a href="#passeios" className="btn btn-primary">
              Ver Próximos Passeios <span className="arrow" aria-hidden="true">→</span>
            </a>
            <a
              href={generalLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2.5 text-sm font-semibold text-forest-dark shadow-sm ring-1 ring-forest/10 backdrop-blur-sm transition hover:bg-white"
            >
              <span className="grid size-7 place-items-center rounded-full bg-whatsapp/15 text-[#128C7E] transition-colors group-hover:bg-whatsapp group-hover:text-white">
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
