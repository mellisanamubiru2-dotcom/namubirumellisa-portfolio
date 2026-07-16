import { useState } from 'react';
import { serviceAreas } from '../data';
import { MapPin, Navigation } from 'lucide-react';

export default function ServiceArea() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="service-area" className="section-py bg-white">
      <div className="container-px mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label reveal">Service Areas</span>
          <h2 className="reveal reveal-delay-1 mt-5 font-display text-4xl font-bold text-forest-900 sm:text-5xl text-balance">
 Proudly Serving the OKC Metro
          </h2>
          <p className="reveal reveal-delay-2 mt-4 text-lg text-charcoal-500">
            We install fences across the greater Oklahoma City area. Hover or tap a pin to learn more.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          {/* Map */}
          <div className="reveal relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] w-full rounded-3xl bg-forest-50 overflow-hidden border border-charcoal-100">
            {/* Stylized Oklahoma shape */}
            <svg
              viewBox="0 0 100 120"
              className="absolute inset-0 h-full w-full"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* Oklahoma panhandle + body simplified */}
              <path
                d="M 8 20 L 30 20 L 30 28 L 95 28 L 95 42 L 82 48 L 78 58 L 72 62 L 65 60 L 58 68 L 50 72 L 42 66 L 35 58 L 25 52 L 15 45 L 8 38 Z"
                fill="#dce9e3"
                stroke="#8fb3a5"
                strokeWidth="0.5"
                className="transition-all"
              />
              {/* Subtle grid dots */}
              {[...Array(40)].map((_, i) => (
                <circle
                  key={i}
                  cx={(i % 8) * 11 + 8}
                  cy={Math.floor(i / 8) * 14 + 14}
                  r="0.3"
                  fill="#8fb3a5"
                  opacity="0.3"
                />
              ))}
            </svg>

            {/* Pins */}
            {serviceAreas.map((area, i) => (
              <button
                key={area.name}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onClick={() => setActive(active === i ? null : i)}
                className="absolute z-10 -translate-x-1/2 -translate-y-full group"
                style={{ left: `${area.x}%`, top: `${area.y}%` }}
                aria-label={area.name}
              >
                {/* Tooltip */}
                {active === i && (
                  <div className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-forest-800 px-3 py-1.5 text-xs font-semibold text-white shadow-soft-lg">
                    {area.name}
                  </div>
                )}
                <div className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-white shadow-soft transition-all duration-300 ${
                  active === i ? 'bg-gold-500 scale-125' : 'bg-forest-700 group-hover:bg-forest-800'
                }`}>
                  <MapPin className="h-3.5 w-3.5 text-white" strokeWidth={2.5} />
                </div>
                <div className={`mx-auto h-2 w-1 ${active === i ? 'bg-gold-500' : 'bg-forest-700'}`} />
              </button>
            ))}

            {/* Active area info card */}
            {active !== null && (
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/95 backdrop-blur-md p-4 shadow-soft-lg border border-charcoal-100 animate-fade-up">
                <div className="flex items-center gap-2">
                  <Navigation className="h-4 w-4 text-forest-700" />
                  <h3 className="font-display text-base font-bold text-forest-900">
                    {serviceAreas[active].name}
                  </h3>
                </div>
                <p className="mt-1 text-sm text-charcoal-500">
                  {serviceAreas[active].description}
                </p>
              </div>
            )}
          </div>

          {/* Area list */}
          <div className="reveal reveal-delay-2">
            <h3 className="font-display text-2xl font-bold text-forest-900">
              Cities We Serve
            </h3>
            <p className="mt-3 text-charcoal-500">
              Don't see your city? We likely still cover your area — give us a call and we'll let you know.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {serviceAreas.map((area, i) => (
                <button
                  key={area.name}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  onClick={() => setActive(active === i ? null : i)}
                  className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-left transition-all duration-200 ${
                    active === i
                      ? 'border-forest-300 bg-forest-50 shadow-soft'
                      : 'border-charcoal-100 bg-white hover:border-forest-200'
                  }`}
                >
                  <MapPin className={`h-4 w-4 shrink-0 ${active === i ? 'text-gold-600' : 'text-forest-600'}`} />
                  <span className="font-semibold text-charcoal-800">{area.name}</span>
                </button>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3 rounded-2xl bg-forest-50 p-4">
              <MapPin className="h-5 w-5 shrink-0 text-forest-700" />
              <p className="text-sm text-charcoal-600">
                <span className="font-semibold text-forest-900">Don't see your area?</span> We're expanding fast. Call us and we'll confirm coverage.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
