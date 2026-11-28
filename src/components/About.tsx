import { SmartImage } from './SmartImage';
import { Reveal } from './Reveal';
import { CompassLine, LeafSprig } from './icons';

export function About() {
  return (
    <section id="sobre" className="relative overflow-hidden bg-mist py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.22fr_0.95fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full">
          <LeafSprig className="pointer-events-none absolute -bottom-6 -left-5 z-10 w-24 -rotate-[25deg] text-forest/70 sm:w-28" />
          <CompassLine className="pointer-events-none absolute -top-7 right-3 z-10 w-20 text-ochre/80 sm:w-24" />
          <div className="mask-blob-a aspect-[4/3] w-full">
            <SmartImage
              name="sobre-grupo"
              alt="Grupo de amigos celebrando no mirante de uma trilha com vista para o cânion"
              sizes="(min-width: 1024px) 780px, 94vw"
              className="size-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="kicker sm:text-sm">Bem-vindo à Aventuras360°</p>
          <h2
            aria-label="Viva experiências reais na natureza"
            className="vm-title mt-4 items-start"
          >
            <span className="vm-top pl-1 text-[2.15rem] sm:text-[2.85rem] lg:text-[3.3rem]">
              viva experiências
            </span>
            <span className="vm-word text-[4.8rem] sm:text-[6.5rem] lg:text-[7.8rem]">
              reais
            </span>
            <span className="vm-bot pl-14 text-[2.35rem] sm:pl-24 sm:text-[3.2rem] lg:text-[3.7rem]">
              na natureza
            </span>
          </h2>
          <div className="mt-7 space-y-5 text-base leading-relaxed text-muted sm:text-lg lg:text-[1.18rem] lg:leading-[1.75]">
            <p>
              Na Aventuras360° a gente cuida de toda a logística da sua viagem: do embarque em transporte confortável na
              sua cidade até os ingressos, o seguro aventura, o kit lanchinho e os guias experientes que acompanham o
              grupo do início ao fim.
            </p>
            <p>
              Você só precisa se preocupar em aproveitar a trilha, mergulhar na cachoeira, viver a adrenalina e voltar
              para casa com novas amizades e histórias para contar.
            </p>
          </div>
          <a href="#passeios" className="btn btn-primary mt-9 px-8 py-4 text-base">
            Conhecer Nossos Roteiros <span className="arrow" aria-hidden="true">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
