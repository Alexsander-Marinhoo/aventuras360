import { Check, ChevronRight, MapPin } from 'lucide-react';
import { categoryLabel, type Tour } from '../data/toursData';
import { tourMessage, waLink } from '../lib/contact';
import { images } from '../lib/images';
import { SmartImage } from './SmartImage';
import { WhatsAppIcon } from './icons';

export function TourCard({ tour, onDetails }: { tour: Tour; onDetails: (t: Tour) => void }) {
  const date = tour.dates[0];
  const img = images[tour.image];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_50px_-30px_rgba(30,48,28,0.45)] ring-1 ring-forest/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-28px_rgba(30,48,28,0.5)]">
      <button
        type="button"
        onClick={() => onDetails(tour)}
        aria-label={`Ver detalhes do passeio ${tour.name}`}
        className="relative block aspect-[4/5] overflow-hidden bg-forest-dark"
      >
        {/* Fundo desfocado: preenche o espaço quando a arte não é exatamente 4:5, sem cortar o conteúdo */}
        <span
          aria-hidden="true"
          className="absolute inset-0 scale-110 bg-cover bg-center opacity-70 blur-xl"
          style={{ backgroundImage: `url(${img.lqip})` }}
        />
        <SmartImage
          name={tour.image}
          alt={tour.imageAlt}
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 46vw, 92vw"
          placeholder={false}
          className="relative size-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute top-3 left-3 flex flex-col items-center rounded-2xl bg-white/95 px-2.5 py-1.5 leading-none text-forest-dark shadow-md backdrop-blur">
          <span className="font-serif text-lg font-bold">{date.day}</span>
          <span className="mt-0.5 text-[10px] font-bold tracking-[0.15em] text-ochre">{date.month}</span>
        </span>
        {tour.badge && (
          <span className="absolute top-3 right-3 rounded-full bg-ochre px-3 py-1.5 text-[11px] font-bold tracking-wide text-white shadow-md">
            {tour.badge}
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="flex items-center gap-1.5 text-xs font-medium text-muted">
          <span className="font-semibold tracking-[0.12em] text-ochre uppercase">{categoryLabel[tour.category]}</span>
          <span aria-hidden="true">·</span>
          <MapPin size={13} className="shrink-0" /> {tour.location}
        </p>
        <h3 className="mt-2 text-xl leading-snug font-semibold">{tour.name}</h3>

        <div className="mt-3">
          <p className="text-xs text-muted">{tour.priceLabel}</p>
          <p className="font-serif text-2xl font-semibold text-forest">{tour.price}</p>
          {tour.priceNote && <p className="mt-0.5 text-xs text-muted">{tour.priceNote}</p>}
        </div>

        <ul className="mt-4 space-y-1.5 border-t border-forest/10 pt-4">
          {tour.highlights.slice(0, 4).map((h) => (
            <li key={h} className="flex items-start gap-2 text-sm text-ink">
              <Check size={16} strokeWidth={2.5} className="mt-0.5 shrink-0 text-forest" /> {h}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <button
            type="button"
            onClick={() => onDetails(tour)}
            className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-forest underline decoration-ochre/50 decoration-2 underline-offset-4 transition-colors hover:text-ochre"
          >
            Ver detalhes e embarques <ChevronRight size={16} />
          </button>
          <a
            href={waLink(tourMessage(tour.name, date.label))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary w-full"
          >
            <WhatsAppIcon size={18} /> Garantir minha vaga
          </a>
        </div>
      </div>
    </article>
  );
}
