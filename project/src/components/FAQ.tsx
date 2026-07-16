import { useState } from 'react';
import { faqs } from '../data';
import { Plus, Minus } from 'lucide-react';

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-py bg-charcoal-50">
      <div className="container-px mx-auto max-w-3xl">
        {/* Header */}
        <div className="text-center">
          <span className="section-label reveal">FAQ</span>
          <h2 className="reveal reveal-delay-1 mt-5 font-display text-4xl font-bold text-forest-900 sm:text-5xl text-balance">
            Frequently Asked Questions
          </h2>
          <p className="reveal reveal-delay-2 mt-4 text-lg text-charcoal-500">
            Everything you need to know before starting your fencing project.
          </p>
        </div>

        {/* Accordion */}
        <div className="mt-12 space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className={`reveal reveal-delay-${(i % 4) + 1} overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                  isOpen ? 'border-forest-200 shadow-soft' : 'border-charcoal-100'
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-lg font-semibold text-charcoal-900">
                    {faq.question}
                  </span>
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                    isOpen ? 'bg-forest-800 text-white' : 'bg-forest-50 text-forest-700'
                  }`}>
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-charcoal-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
