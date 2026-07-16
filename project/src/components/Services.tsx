import { services } from '../data';

export default function Services() {
  return (
    <section id="services" className="section-py bg-white">
      <div className="container-px mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label reveal">
            What We Do
          </span>
          <h2 className="reveal reveal-delay-1 mt-5 font-display text-4xl font-bold text-forest-900 sm:text-5xl text-balance">
            Comprehensive Fencing Services
          </h2>
          <p className="reveal reveal-delay-2 mt-4 text-lg text-charcoal-500">
            From backyard privacy to commercial security, we handle every type of fencing project with precision and care.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`reveal reveal-delay-${(i % 4) + 1} group relative overflow-hidden rounded-2xl border border-charcoal-100 bg-white p-7 transition-all duration-400 hover:-translate-y-1.5 hover:border-forest-200 hover:shadow-soft-lg`}
            >
              {/* Hover gradient accent */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-400 to-gold-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-forest-50 text-forest-700 transition-all duration-300 group-hover:bg-forest-800 group-hover:text-gold-300">
                <service.icon className="h-7 w-7" strokeWidth={1.8} />
              </div>

              <h3 className="mt-5 font-display text-lg font-bold text-charcoal-900">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-500">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
