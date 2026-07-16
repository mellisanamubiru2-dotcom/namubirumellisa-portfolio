import { processSteps } from '../data';

export default function Process() {
  return (
    <section id="process" className="section-py bg-charcoal-50">
      <div className="container-px mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label reveal">How It Works</span>
          <h2 className="reveal reveal-delay-1 mt-5 font-display text-4xl font-bold text-forest-900 sm:text-5xl text-balance">
            Our Simple 4-Step Process
          </h2>
          <p className="reveal reveal-delay-2 mt-4 text-lg text-charcoal-500">
            From first call to final walkthrough, we make getting a new fence effortless.
          </p>
        </div>

        {/* Timeline */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {processSteps.map((step, i) => (
            <div key={step.number} className="relative">
              {/* Connector line (desktop) */}
              {i < processSteps.length - 1 && (
                <div className="absolute top-8 left-[calc(50%+3rem)] right-[-1.5rem] h-0.5 hidden lg:block">
                  <div className="h-full bg-gradient-to-r from-forest-300 to-forest-200" />
                </div>
              )}

              <div className={`reveal reveal-delay-${i + 1} relative flex flex-col items-center text-center lg:items-start lg:text-left`}>
                {/* Number + icon circle */}
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-forest-800 shadow-forest">
                  <step.icon className="h-7 w-7 text-gold-300" strokeWidth={1.8} />
                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-gold-500 text-xs font-bold text-white shadow-gold">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-forest-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-500 max-w-[16rem]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
