import { INSTAGRAM_URL } from '../lib/contact';
import type { ImageName } from '../lib/images';
import { SmartImage } from './SmartImage';
import { Reveal } from './Reveal';

// Para adicionar novas fotos do Instagram no futuro:
// 1. Coloque as imagens em assets-src/photos/ e rode `npm run assets`
// 2. Adicione o nome do arquivo na lista abaixo.
const photos: { name: ImageName; alt: string }[] = [
  { name: 'galeria-trilha', alt: 'Trilheiros caminhando pela mata atlântica' },
  { name: 'galeria-cachoeira', alt: 'Amigos se divertindo no poço de uma cachoeira' },
  { name: 'galeria-rapel', alt: 'Rapel ao lado de uma cachoeira' },
  { name: 'galeria-lancha', alt: 'Passeio de lancha entre os cânions' },
  { name: 'galeria-grupo', alt: 'Grupo de viajantes em frente a uma grande cachoeira' },
];

// Duplicamos as 5 fotos para formar um ciclo par (10 itens) em cada metade da faixa:
// assim o efeito "sobe e desce" (alternado) nunca repete dois cards na mesma altura na emenda do loop.
const cycle = [...photos, ...photos];

export function Gallery() {
  return (
    <section id="galeria" className="overflow-hidden bg-white pt-8 pb-24 sm:pb-32" aria-labelledby="galeria-titulo">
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
      <div className="marquee-fade relative mt-12">
        <div className="marquee-track py-6">
          {[0, 1].map((half) => (
            <ul key={half} aria-hidden={half === 1} className="flex shrink-0 items-start">
              {cycle.map((p, i) => (
                <li
                  key={`${half}-${i}-${p.name}`}
                  className={`mr-4 w-40 shrink-0 sm:mr-8 sm:w-64 lg:w-72 ${i % 2 === 1 ? 'mt-6 sm:mt-12' : ''}`}
                >
                  <div className="overflow-hidden rounded-2xl shadow-[0_22px_48px_-24px_rgba(30,48,28,0.55)] ring-1 ring-forest/10 sm:rounded-3xl">
                    <SmartImage
                      name={p.name}
                      alt={half === 0 && i < photos.length ? p.alt : ''}
                      sizes="(min-width: 1024px) 288px, (min-width: 640px) 256px, 160px"
                      className="aspect-[9/16] w-full object-cover"
                    />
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
