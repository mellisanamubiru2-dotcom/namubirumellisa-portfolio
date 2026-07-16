import { fenceTypes } from '../data';
import { Check, ArrowRight } from 'lucide-react';

interface FenceTypesProps {
  onQuoteClick: () => void;
}

export default function FenceTypes({ onQuoteClick }: FenceTypesProps) {
  return (
    <section id="fence-types" className="section-py bg-charcoal-50">
      <div className="container-px mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label reveal">Fence Materials</span>
          <h2 className="reveal reveal-delay-1 mt-5 font-display text-4xl font-bold text-forest-900 sm:text-5xl text-balance">
            Find Your Perfect Fence
          </h2>
          <p className="reveal reveal-delay-2 mt-4 text-lg text-charcoal-500">
            Explore our most popular fencing materials, each selected for durability, beauty, and Oklahoma weather resistance.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {fenceTypes.map((fence, i) => (
            <div
              key={fence.name}
              className={`reveal reveal-delay-${(i % 3) + 1} group overflow-hidden rounded-3xl bg-white shadow-soft transition-all duration-400 hover:shadow-soft-lg hover:-translate-y-1`}
            >
              {/* Image */}
              <div className="relative h-60 overflow-hidden">
                <img
                  src={fence.image}
                  alt={`${fence.name} fence installation`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                  <h3 className="font-display text-xl font-bold text-white">{fence.name}</h3>
                  <span className="rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-white">
                    from {fence.startingPrice}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6">
                <p className="text-sm leading-relaxed text-charcoal-500">{fence.description}</p>
                <ul className="mt-4 space-y-2">
                  {fence.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-charcoal-700">
                      <Check className="h-4 w-4 shrink-0 text-forest-600" strokeWidth={2.5} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={onQuoteClick}
                  className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-forest-700 transition-colors hover:text-gold-600 group/btn"
                >
                  Get a Quote
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
