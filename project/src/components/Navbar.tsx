import { useEffect, useState } from 'react';
import { Phone, Menu, X, Hammer } from 'lucide-react';
import { COMPANY } from '../data';

interface NavbarProps {
  onQuoteClick: () => void;
}

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Fence Types', href: '#fence-types' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Process', href: '#process' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Service Area', href: '#service-area' },
];

export default function Navbar({ onQuoteClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-forest-900/95 backdrop-blur-lg shadow-soft-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="container-px mx-auto flex max-w-7xl items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500 shadow-gold transition-transform group-hover:scale-105">
            <Hammer className="h-6 w-6 text-forest-900" strokeWidth={2.5} />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-xl font-bold text-white">
              Greenleaf
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-300">
              Fence Co.
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-white/80 transition-colors hover:text-gold-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={COMPANY.phoneHref}
            className="flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-gold-300"
          >
            <Phone className="h-4 w-4" />
            {COMPANY.phone}
          </a>
          <button
            onClick={onQuoteClick}
            className="rounded-full bg-gold-500 px-6 py-2.5 text-sm font-semibold text-white shadow-gold transition-all hover:bg-gold-600 hover:-translate-y-0.5"
          >
            Free Estimate
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-white lg:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden transition-all duration-400 lg:hidden ${
          mobileOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="container-px mx-auto mt-3 rounded-2xl bg-forest-900/98 p-5 shadow-soft-lg backdrop-blur-xl">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-4 py-3 text-base font-medium text-white/85 transition-colors hover:bg-forest-800 hover:text-gold-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4">
            <a
              href={COMPANY.phoneHref}
              className="flex items-center justify-center gap-2 rounded-full border-2 border-gold-500/40 px-6 py-3 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4" />
              {COMPANY.phone}
            </a>
            <button
              onClick={() => {
                setMobileOpen(false);
                onQuoteClick();
              }}
              className="rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-white"
            >
              Get Free Estimate
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
