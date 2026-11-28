import { MapPin } from 'lucide-react';
import { generalLink } from '../lib/contact';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './icons';

const cities = [
  'Londrina',
  'Cambé',
  'Rolândia',
  'Arapongas',
  'Maringá',
  'Sarandi',
  'Marialva',
  'Mandaguari',
];

export function Boarding() {
  return (
    <section id="embarques" className="bg-white py-16 sm:py-20" aria-labelledby="embarques-titulo">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-col items-center justify-between gap-8 rounded-[2rem] bg-mist px-6 py-10 text-center sm:px-10 lg:flex-row lg:px-12 lg:py-12 lg:text-left">
          <div className="max-w-md">
            <p className="kicker">Pontos de embarque</p>
            <h2
              id="embarques-titulo"
              aria-label="Saímos pertinho de você"
              className="vm-title mt-4 items-center lg:items-start"
            >
              <span className="vm-top pl-1 text-[1.85rem] sm:text-[2.35rem] lg:text-[2.6rem]">
                saímos
              </span>
              <span className="vm-word text-[3.8rem] sm:text-[4.9rem] lg:text-[5.4rem]">
                pertinho
              </span>
              <span className="vm-bot pl-10 text-[2.05rem] sm:pl-16 sm:text-[2.65rem] lg:text-[2.95rem]">
                de você
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              Saídas das principais cidades do Norte do Paraná e rotas.
            </p>
          </div>

          <div className="flex max-w-xl flex-col items-center gap-6 lg:items-end">
            <ul className="flex flex-wrap justify-center gap-2.5 lg:justify-end">
              {cities.map((city) => (
                <li
                  key={city}
                  className="inline-flex items-center gap-1.5 rounded-full border border-forest/10 bg-white px-4 py-2 text-sm font-semibold text-forest-dark shadow-xs"
                >
                  <MapPin size={14} className="text-ochre" /> {city}
                </li>
              ))}
            </ul>

            <a href={generalLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <WhatsAppIcon size={18} /> Consultar minha cidade
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
