import { useEffect, useRef, useState } from 'react';
import { INSTAGRAM_URL } from '../lib/contact';
import type { ImageName } from '../lib/images';
import { SmartImage } from './SmartImage';
import { Reveal } from './Reveal';

type SliderItem =
  | { kind: 'image'; name: ImageName; alt: string }
  | { kind: 'video'; src: string; label: string };

// 10 itens reais do Instagram (7 fotos otimizadas em WebP + 3 vídeos verticais intercalados)
// Como 10 é um número par, o ritmo "sobe e desce" alterna perfeitamente na emenda do loop.
const items: SliderItem[] = [
  { kind: 'image', name: 'slider-1', alt: 'Aventura e ecoturismo com a Aventuras360°' },
  { kind: 'image', name: 'slider-2', alt: 'Passeio na natureza com a Aventuras360°' },
  { kind: 'video', src: '/imagensslider/video-1.mp4', label: 'Vídeo de expedição da Aventuras360°' },
  { kind: 'image', name: 'slider-3', alt: 'Grupo em trilha com a Aventuras360°' },
  { kind: 'image', name: 'slider-4', alt: 'Momentos inesquecíveis na natureza' },
  { kind: 'video', src: '/imagensslider/video-2.mp4', label: 'Vídeo de aventura da Aventuras360°' },
  { kind: 'image', name: 'slider-5', alt: 'Viajantes aproveitando o passeio' },
  { kind: 'image', name: 'slider-6', alt: 'Paisagem e aventura com a Aventuras360°' },
  { kind: 'video', src: '/imagensslider/video-3.mp4', label: 'Vídeo de passeio da Aventuras360°' },
  { kind: 'image', name: 'slider-7', alt: 'Registro de viagem com a Aventuras360°' },
];

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  // Carrega os vídeos apenas quando o usuário se aproxima da galeria (zero impacto no carregamento inicial)
  const [loadVideos, setLoadVideos] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setLoadVideos(true);
          io.disconnect();
        }
      },
      { rootMargin: '500px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="galeria"
      className="overflow-hidden bg-white pt-8 pb-24 sm:pb-32"
      aria-labelledby="galeria-titulo"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="kicker">Nossa galeria</p>
          <h2
            id="galeria-titulo"
            aria-label="Explore nossos melhores momentos"
            className="vm-title mt-4 items-center"
          >
            <span className="vm-top -translate-x-10 text-[2rem] sm:-translate-x-20 sm:text-[2.7rem] lg:text-[3.05rem]">
              explore nossos
            </span>
            <span className="vm-word text-[4.2rem] sm:text-[6rem] lg:text-[6.8rem]">
              melhores
            </span>
            <span className="vm-bot translate-x-10 text-[2.2rem] sm:translate-x-20 sm:text-[3rem] lg:text-[3.45rem]">
              momentos
            </span>
          </h2>
          <p className="mt-4 text-muted">
            Trilhas, cachoeiras, adrenalina e muita gente feliz. Acompanhe o dia a dia das nossas aventuras no{' '}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-forest hover:text-ochre"
            >
              Instagram
            </a>
            .
          </p>
        </Reveal>
      </div>

      {/* Carrossel infinito contínuo (direita -> esquerda) sem efeito de hover */}
      <div className="marquee-fade relative mt-10 -mb-4">
        <div className="marquee-track pt-4 pb-14 sm:pt-6 sm:pb-16">
          {[0, 1].map((half) => (
            <ul key={half} aria-hidden={half === 1} className="flex shrink-0 items-start">
              {items.map((item, i) => (
                <li
                  key={`${half}-${i}`}
                  className={`mr-4 w-40 shrink-0 sm:mr-8 sm:w-64 lg:w-72 ${i % 2 === 1 ? 'mt-6 sm:mt-12' : ''}`}
                >
                  <div className="overflow-hidden rounded-2xl bg-forest-dark/10 shadow-[0_22px_48px_-24px_rgba(30,48,28,0.55)] ring-1 ring-forest/10 sm:rounded-3xl">
                    {item.kind === 'image' ? (
                      <SmartImage
                        name={item.name}
                        alt={half === 0 ? item.alt : ''}
                        sizes="(min-width: 1024px) 288px, (min-width: 640px) 256px, 160px"
                        className="aspect-[9/16] w-full object-cover"
                      />
                    ) : (
                      <video
                        src={loadVideos ? item.src : undefined}
                        aria-label={half === 0 ? item.label : undefined}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        className="aspect-[9/16] w-full object-cover"
                      />
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <p className="mt-10 text-center">
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-forest underline decoration-ochre/50 decoration-2 underline-offset-4 hover:text-ochre"
        >
          Ver mais no Instagram.
          <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
