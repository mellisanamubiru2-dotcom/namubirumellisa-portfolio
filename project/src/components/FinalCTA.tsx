import { Phone, ShieldCheck, ArrowRight } from 'lucide-react';
import { COMPANY } from '../data';

interface FinalCTAProps {
  onQuoteClick: () => void;
}

export default function FinalCTA({ onQuoteClick }: FinalCTAProps) {
  return (
    <section className="relative overflow-hidden bg-forest-900 py-24 md:py-32">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/2595806/pexels-photo-2595806.jpeg?auto=compress&cs=tinysrgb&w=1920&h=900&fit=crop"
          alt=""
          className="h-full w-full object-cover opacity-20"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-forest-950 via-forest-900/90 to-forest-800/80" />
      </div>

      {/* Decorative gold line */}
      <div className="absolute left-1/2 top-0 h-1 w-32 -translate-x-1/2 gold-line" />

      <div className="container-px relative z-10 mx-auto max-w-4xl text-center">
        <div className="reveal flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-gold-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold-300 border border-gold-500/20">
            <ShieldCheck className="h-4 w-4" />
            Licensed & Insured
          </span>
        </div>

        <h2 className="reveal reveal-delay-1 mt-6 font-display text-4xl font-bold text-white sm:text-5xl lg:text-6xl text-balance">
          Ready to Transform
          <br />
          <span className="text-gold-300">Your Property?</span>
        </h2>

        <p className="reveal reveal-delay-2 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
          Schedule your free estimate today and discover why Oklahoma homeowners trust us for beautiful, durable fencing.
        </p>

        <div className="reveal reveal-delay-3 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button onClick={onQuoteClick} className="btn-primary text-lg">
            Request My Free Quote
            <ArrowRight className="h-5 w-5" />
          </button>
          <a href={COMPANY.phoneHref} className="btn-secondary text-lg">
            <Phone className="h-5 w-5" />
            {COMPANY.phone}
          </a>
        </div>

        <p className="reveal reveal-delay-4 mt-6 text-sm text-white/50">
          Free, no-obligation estimates · Financing available · Lifetime workmanship warranty
        </p>
      </div>
    </section>
  );
}
