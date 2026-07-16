import { testimonials } from '../data';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-py bg-white">
      <div className="container-px mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label reveal">Testimonials</span>
          <h2 className="reveal reveal-delay-1 mt-5 font-display text-4xl font-bold text-forest-900 sm:text-5xl text-balance">
            Loved by Oklahoma Homeowners
          </h2>
          <div className="reveal reveal-delay-2 mt-5 flex items-center justify-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-gold-400 text-gold-400" />
              ))}
            </div>
            <span className="text-lg font-semibold text-charcoal-700">5.0</span>
            <span className="text-charcoal-400">·</span>
            <span className="text-charcoal-500">327+ reviews</span>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`reveal reveal-delay-${(i % 3) + 1} relative flex flex-col rounded-3xl border border-charcoal-100 bg-white p-7 shadow-soft transition-all duration-300 hover:shadow-soft-lg hover:-translate-y-1`}
            >
              <Quote className="absolute right-6 top-6 h-10 w-10 text-forest-50" fill="currentColor" />

              <div className="flex gap-1">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="h-5 w-5 fill-gold-400 text-gold-400" />
                ))}
              </div>

              <p className="mt-4 flex-1 text-charcoal-600 leading-relaxed">
                "{t.text}"
              </p>

              <div className="mt-6 flex items-center gap-3 border-t border-charcoal-100 pt-5">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="h-12 w-12 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <p className="font-semibold text-charcoal-900">{t.name}</p>
                  <p className="text-sm text-charcoal-400">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
