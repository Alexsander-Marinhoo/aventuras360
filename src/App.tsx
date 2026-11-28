import { useCallback, useState } from 'react';
import type { Tour } from './data/toursData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Features } from './components/Features';
import { Tours } from './components/Tours';
import { Boarding } from './components/Boarding';
import { Gallery } from './components/Gallery';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { TourModal } from './components/TourModal';

export default function App() {
  const [selected, setSelected] = useState<Tour | null>(null);
  const openDetails = useCallback((t: Tour) => setSelected(t), []);
  const close = useCallback(() => setSelected(null), []);

  return (
    <>
      <a
        href="#passeios"
        className="sr-only z-[60] rounded-full bg-forest px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para os passeios
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <Features />
        <Tours onDetails={openDetails} />
        <Boarding />
        <Gallery />
      </main>
      <Footer />
      <WhatsAppFloat />
      <TourModal tour={selected} onClose={close} />
    </>
  );
}
