import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { INSTAGRAM_URL, generalLink } from '../lib/contact';
import { InstagramIcon, WhatsAppIcon } from './icons';

export const navLinks = [
  { href: '#inicio', label: 'Início' },
  { href: '#passeios', label: 'Passeios' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#embarques', label: 'Embarques' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-8 sm:pt-4">
      <nav
        aria-label="Navegação principal"
        className={`pointer-events-auto mx-auto flex max-w-[1480px] items-center justify-between gap-6 rounded-full border border-forest/15 py-2.5 pr-4 pl-7 backdrop-blur-md transition-all duration-500 sm:py-3 sm:pl-10 ${
          scrolled || open
            ? 'bg-white shadow-[0_14px_42px_-14px_rgba(30,48,28,0.38)]'
            : 'bg-white/96 shadow-[0_10px_34px_-14px_rgba(30,48,28,0.32)]'
        }`}
      >
        <a href="#inicio" className="shrink-0 py-0.5" aria-label="Aventuras360° — página inicial">
          <img
            src="/logo.svg"
            alt="Aventuras360°"
            width={1881}
            height={1232}
            className="h-16 w-auto transition-transform duration-300 hover:scale-[1.03] sm:h-20 lg:h-[86px]"
          />
        </a>

        <ul className="hidden items-center gap-2 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative rounded-full px-5 py-2.5 text-base font-bold text-forest-dark transition-colors hover:bg-forest/[0.06] hover:text-forest after:absolute after:inset-x-5 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-ochre after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram da Aventuras360°"
            className="grid size-11 place-items-center rounded-full border border-forest/15 text-forest-dark transition-colors hover:border-ochre hover:bg-mist hover:text-ochre"
          >
            <InstagramIcon size={21} />
          </a>
          <a
            href={generalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary hidden px-6 py-3.5 text-base sm:inline-flex"
          >
            <WhatsAppIcon size={18} />
            Reservar no WhatsApp
            <span className="arrow" aria-hidden="true">→</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            className="grid size-11 place-items-center rounded-full bg-mist text-forest-dark lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <div
        id="menu-mobile"
        className={`mx-auto max-w-[1480px] origin-top overflow-hidden rounded-3xl bg-white/95 shadow-xl backdrop-blur-md transition-all duration-300 lg:hidden ${
          open
            ? 'pointer-events-auto visible mt-2 max-h-96 scale-y-100 opacity-100'
            : 'pointer-events-none invisible mt-0 max-h-0 scale-y-95 opacity-0'
        }`}
      >
        <ul className="flex flex-col p-3">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 font-medium text-forest-dark hover:bg-mist"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="p-2">
            <a href={generalLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
              <WhatsAppIcon size={18} /> Reservar no WhatsApp <span className="arrow">→</span>
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
