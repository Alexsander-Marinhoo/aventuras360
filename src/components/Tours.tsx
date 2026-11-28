import { useMemo, useState } from 'react';
import { categories, toursData, type Category, type Tour } from '../data/toursData';
import { Reveal } from './Reveal';
import { TourCard } from './TourCard';

export function Tours({ onDetails }: { onDetails: (t: Tour) => void }) {
  const [filter, setFilter] = useState<'todos' | Category>('todos');
  const list = useMemo(() => (filter === 'todos' ? toursData : toursData.filter((t) => t.category === filter)), [filter]);

  return (
    <section id="passeios" className="bg-white py-20 sm:py-28" aria-labelledby="passeios-titulo">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="kicker">Agenda de próximos passeios</p>
          <h2
            id="passeios-titulo"
            aria-label="Escolha sua próxima aventura"
            className="vm-title mt-4 items-center"
          >
            <span className="vm-top -translate-x-10 text-[2rem] sm:-translate-x-20 sm:text-[2.75rem] lg:text-[3.1rem]">
              escolha sua
            </span>
            <span className="vm-word text-[4.3rem] sm:text-[6.2rem] lg:text-[7rem]">
              próxima
            </span>
            <span className="vm-bot translate-x-10 text-[2.2rem] sm:translate-x-20 sm:text-[3.1rem] lg:text-[3.5rem]">
              aventura
            </span>
          </h2>
          <p className="mt-4 text-muted">
            Bate-voltas, expedições de feriado e passeios cheios de adrenalina. Todas as saídas com transporte, seguro e
            equipe experiente.
          </p>
        </Reveal>

        <div
          role="group"
          aria-label="Filtrar passeios por categoria"
          className="no-scrollbar -mx-5 mt-8 flex gap-2.5 overflow-x-auto px-5 py-4 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-4"
        >
          {categories.map((c) => {
            const active = filter === c.id;
            const count = c.id === 'todos' ? toursData.length : toursData.filter((t) => t.category === c.id).length;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(c.id)}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  active
                    ? 'border-forest bg-forest text-white shadow-[0_10px_24px_-10px_rgba(30,48,28,0.65)]'
                    : 'border-forest/15 bg-mist text-forest-dark hover:border-forest/40 hover:bg-forest/5'
                }`}
              >
                {c.label}
                <span className={`ml-2 text-xs ${active ? 'text-white/75' : 'text-muted'}`}>{count}</span>
              </button>
            );
          })}
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {list.map((tour, i) => (
            <Reveal as="li" key={`${filter}-${tour.id}`} delay={(i % 3) * 90}>
              <TourCard tour={tour} onDetails={onDetails} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
