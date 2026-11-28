import { useEffect, useRef, useState } from 'react';
import { Bus, CalendarDays, Check, CreditCard, Info, MapPin, X } from 'lucide-react';
import { categoryLabel, type Tour } from '../data/toursData';
import { tourMessage, waLink } from '../lib/contact';
import { SmartImage } from './SmartImage';
import { WhatsAppIcon } from './icons';

/** Modal acessível baseado no <dialog> nativo (foco, Esc e backdrop gratuitos). */
export function TourModal({ tour, onClose }: { tour: Tour | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [dateIdx, setDateIdx] = useState(0);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (tour) {
      setDateIdx(0);
      if (!dlg.open) dlg.showModal();
      document.documentElement.style.overflow = 'hidden';
    } else if (dlg.open) {
      dlg.close();
    }
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [tour]);

  const date = tour?.dates[dateIdx];

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="modal-titulo"
      className="m-auto max-h-[94svh] w-[min(1040px,94vw)] overflow-hidden rounded-[1.75rem] bg-white p-0 text-ink shadow-2xl backdrop:bg-forest-dark/70 backdrop:backdrop-blur-sm open:animate-pop-in"
    >
      {tour && date && (
        <div className="grid max-h-[94svh] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="relative flex items-center justify-center bg-mist p-4 sm:p-6">
            <SmartImage
              key={tour.id}
              name={tour.image}
              alt={tour.imageAlt}
              sizes="(min-width: 768px) 460px, 90vw"
              placeholder={false}
              className="max-h-[42svh] w-auto rounded-2xl object-contain shadow-lg md:max-h-[86svh]"
            />
          </div>

          <div className="overflow-y-auto p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="kicker">{categoryLabel[tour.category]}</p>
                <h2 id="modal-titulo" className="mt-2 text-2xl leading-tight font-semibold sm:text-3xl">
                  {tour.name}
                </h2>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
                  <MapPin size={15} className="text-ochre" /> {tour.location}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar detalhes"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-mist text-forest transition hover:bg-forest hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6">
              <h3 className="flex items-center gap-2 font-sans text-sm font-bold text-forest-dark">
                <CalendarDays size={16} className="text-ochre" /> {tour.dates.length > 1 ? 'Escolha a data' : 'Data'}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Datas disponíveis">
                {tour.dates.map((d, i) => (
                  <button
                    key={d.label}
                    type="button"
                    role="radio"
                    aria-checked={i === dateIdx}
                    onClick={() => setDateIdx(i)}
                    className={`rounded-2xl border px-4 py-2.5 text-left text-sm transition ${
                      i === dateIdx ? 'border-forest bg-forest text-white' : 'border-forest/15 hover:border-forest'
                    }`}
                  >
                    <span className="block font-semibold">{d.label}</span>
                    {(d.price || d.note) && (
                      <span className={`block text-xs ${i === dateIdx ? 'text-white/80' : 'text-muted'}`}>
                        {[d.price, d.note].filter(Boolean).join(' · ')}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-mist p-4">
              <p className="text-xs text-muted">{tour.priceLabel}</p>
              <p className="font-serif text-3xl font-semibold text-forest">{date.price ?? tour.price}</p>
              {tour.priceNote && <p className="mt-1 text-sm text-muted">{tour.priceNote}</p>}
            </div>

            <div className="mt-6">
              <h3 className="font-sans text-sm font-bold text-forest-dark">O que está incluso</h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {tour.included.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm">
                    <Check size={16} strokeWidth={2.5} className="mt-0.5 shrink-0 text-forest" /> {item}
                  </li>
                ))}
              </ul>
              {tour.notIncluded && (
                <p className="mt-3 flex items-start gap-2 text-sm text-muted">
                  <Info size={16} className="mt-0.5 shrink-0 text-ochre" /> {tour.notIncluded}
                </p>
              )}
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <h3 className="flex items-center gap-2 font-sans text-sm font-bold text-forest-dark">
                  <Bus size={16} className="text-ochre" /> Embarques
                </h3>
                <p className="mt-2 text-sm leading-relaxed">{tour.departures}</p>
                {tour.departuresNote && <p className="mt-1 text-xs leading-relaxed text-muted">{tour.departuresNote}</p>}
              </div>
              <div>
                <h3 className="flex items-center gap-2 font-sans text-sm font-bold text-forest-dark">
                  <CreditCard size={16} className="text-ochre" /> Pagamento
                </h3>
                <ul className="mt-2 space-y-1 text-sm">
                  {tour.payment.map((p) => (
                    <li key={p}>• {p}</li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href={waLink(tourMessage(tour.name, date.label))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-8 w-full py-4 text-base"
            >
              <WhatsAppIcon size={20} /> Garantir minha vaga · {date.label}
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}
