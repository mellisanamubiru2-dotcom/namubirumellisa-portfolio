import { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';
import { COMPANY } from './data';
import { useReveal } from './hooks/useReveal';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import FenceTypes from './components/FenceTypes';
import Gallery from './components/Gallery';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import ServiceArea from './components/ServiceArea';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  useReveal();

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = quoteOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [quoteOpen]);

  const openQuote = () => setQuoteOpen(true);

  return (
    <>
      <Navbar onQuoteClick={openQuote} />

      <main>
        <Hero onQuoteClick={openQuote} />
        <Services />
        <WhyChooseUs onQuoteClick={openQuote} />
        <FenceTypes onQuoteClick={openQuote} />
        <Gallery />
        <Process />
        <Testimonials />
        <FAQ />
        <ServiceArea />
        <FinalCTA onQuoteClick={openQuote} />
      </main>

      <Footer />

      {/* Mobile sticky CTA bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-charcoal-100 bg-white/95 p-3 backdrop-blur-lg shadow-soft-lg lg:hidden">
        <a
          href={COMPANY.phoneHref}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-forest-700 px-4 py-3 text-sm font-semibold text-forest-800"
        >
          <Phone className="h-4 w-4" />
          Call Now
        </a>
        <button
          onClick={openQuote}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gold-500 px-4 py-3 text-sm font-semibold text-white shadow-gold"
        >
          Free Estimate
        </button>
      </div>

      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
