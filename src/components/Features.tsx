import { Bus, CreditCard, ShieldCheck, Users, type LucideIcon } from 'lucide-react';
import { Reveal } from './Reveal';

const items: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Bus,
    title: 'Transporte Ida e Volta',
    text: 'Embarques organizados em Londrina, Cambé, Rolândia, Arapongas, Maringá e região.',
  },
  {
    icon: ShieldCheck,
    title: 'Seguro Viagem e Aventura',
    text: 'Tranquilidade e equipamentos de segurança inclusos nos passeios radicais.',
  },
  {
    icon: Users,
    title: 'Guias e Condutores',
    text: 'Equipe experiente acompanhando cada trilha, rapel, rafting e passeio.',
  },
  {
    icon: CreditCard,
    title: 'Parcelamento Facilitado',
    text: 'Entrada para garantir a vaga ou parcelamento em até 10x no cartão de crédito.',
  },
];

export function Features() {
  return (
    <section aria-label="Nossos diferenciais" className="bg-mist pb-20 sm:pb-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <ul className="grid gap-y-10 rounded-[2rem] bg-white px-6 py-10 shadow-[0_20px_60px_-40px_rgba(30,48,28,0.4)] sm:grid-cols-2 sm:px-10 lg:grid-cols-4 lg:divide-x lg:divide-forest/10 lg:px-4">
          {items.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 90} className="px-4 text-center lg:px-7">
              <span className="relative mx-auto mb-4 grid size-14 place-items-center">
                <span className="absolute top-1 right-1 size-5 rounded-full bg-ochre/25" />
                <Icon size={34} strokeWidth={1.3} className="relative text-forest" />
              </span>
              <h3 className="font-sans text-base font-bold text-forest-dark">{title}</h3>
              <p className="mx-auto mt-2 max-w-[240px] text-sm leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
