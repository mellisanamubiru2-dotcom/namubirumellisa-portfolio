import { reasons } from '../data';
import { Phone } from 'lucide-react';
import { COMPANY } from '../data';

interface WhyChooseUsProps {
  onQuoteClick: () => void;
}

export default function WhyChooseUs({ onQuoteClick }: WhyChooseUsProps) {
  return (
    <section id="why-us" className="section-py relative overflow-hidden bg-forest-900">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, #e6ad35 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="container-px relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: heading + image */}
          <div className="lg:col-span-5">
            <span className="section-label-gold reveal">
              Why Choose Us
            </span>
            <h2 className="reveal reveal-delay-1 mt-5 font-display text-4xl font-bold text-white sm:text-5xl text-balance">
              The Fence Company Oklahoma Trusts
            </h2>
            <p className="reveal reveal-delay-2 mt-5 text-lg leading-relaxed text-white/70">
              We've built our reputation one fence at a time. When you choose Greenleaf, you're choosing craftsmanship, honesty, and a team that genuinely cares about your property.
            </p>

            <div className="reveal reveal-delay-3 mt-8 rounded-2xl overflow-hidden shadow-forest">
              <img
                src="https://images.pexels.com/photos/8438922/pexels-photo-8438922.jpeg?auto=compress&cs=tinysrgb&w=700&h=500&fit=crop"
                alt="Professional fence installer working on a residential project"
                className="w-full h-72 object-cover"
                loading="lazy"
              />
            </div>

            <div className="reveal reveal-delay-4 mt-8 flex flex-col gap-3 sm:flex-row">
              <button onClick={onQuoteClick} className="btn-primary">
                Get My Free Estimate
              </button>
              <a href={COMPANY.phoneHref} className="flex items-center justify-center gap-2 rounded-full border-2 border-white/20 px-8 py-4 text-base font-semibold text-white transition-all hover:bg-white/10">
                <Phone className="h-5 w-5" />
                {COMPANY.phone}
              </a>
            </div>
          </div>

          {/* Right: reasons grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {reasons.map((reason, i) => (
                <div
                  key={reason.title}
                  className={`reveal reveal-delay-${(i % 4) + 1} group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-gold-400/30`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500/15 text-gold-300 transition-all duration-300 group-hover:bg-gold-500 group-hover:text-forest-900">
                    <reason.icon className="h-6 w-6" strokeWidth={1.8} />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-white">
                    {reason.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/60">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
