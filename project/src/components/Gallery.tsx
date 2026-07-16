import { useState, useEffect, useCallback } from 'react';
import { galleryItems } from '../data';
import { X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const next = useCallback(() => {
    setLightbox((prev) => (prev === null ? prev : (prev + 1) % galleryItems.length));
  }, []);
  const prev = useCallback(() => {
    setLightbox((prev) => (prev === null ? prev : (prev - 1 + galleryItems.length) % galleryItems.length));
  }, []);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightbox, closeLightbox, next, prev]);

  // Masonry layout: assign column spans for visual variety
  const spans = [
    'lg:col-span-2 lg:row-span-2',
    '',
    '',
    'lg:col-span-2',
    '',
    '',
  ];

  return (
    <section id="gallery" className="section-py bg-white">
      <div className="container-px mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label reveal">Our Work</span>
          <h2 className="reveal reveal-delay-1 mt-5 font-display text-4xl font-bold text-forest-900 sm:text-5xl text-balance">
            Project Gallery
          </h2>
          <p className="reveal reveal-delay-2 mt-4 text-lg text-charcoal-500">
            A selection of our recent fence installations across the Oklahoma City metro.
          </p>
        </div>

        {/* Masonry grid */}
        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:auto-rows-[220px]">
          {galleryItems.map((item, i) => (
            <button
              key={i}
              onClick={() => setLightbox(i)}
              className={`reveal reveal-delay-${(i % 4) + 1} group relative overflow-hidden rounded-2xl gallery-shadow ${spans[i] ?? ''}`}
            >
              <img
                src={item.image}
                alt={`${item.title} in ${item.location}`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-left translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
                <span className="inline-block rounded-full bg-gold-500 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  {item.category}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="flex items-center gap-1 text-xs text-white/70">
                  <MapPin className="h-3 w-3" />
                  {item.location}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-forest-950/90 backdrop-blur-md animate-fade-in p-4">
          <button
            onClick={closeLightbox}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>

          <button
            onClick={prev}
            className="absolute left-4 sm:left-8 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Previous"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>

          <button
            onClick={next}
            className="absolute right-4 sm:right-8 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Next"
          >
            <ChevronRight className="h-7 w-7" />
          </button>

          <div className="max-w-4xl w-full animate-scale-in">
            <img
              src={galleryItems[lightbox].image}
              alt={galleryItems[lightbox].title}
              className="w-full max-h-[75vh] object-contain rounded-xl"
            />
            <div className="mt-4 text-center">
              <h3 className="font-display text-xl font-bold text-white">{galleryItems[lightbox].title}</h3>
              <p className="mt-1 flex items-center justify-center gap-1 text-sm text-white/60">
                <MapPin className="h-4 w-4" />
                {galleryItems[lightbox].location}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
