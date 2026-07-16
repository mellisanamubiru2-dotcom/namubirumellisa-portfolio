import { Phone, Mail, MapPin, Clock, Hammer, ShieldCheck, Facebook, Instagram, Youtube, Star } from 'lucide-react';
import { COMPANY } from '../data';

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Fence Types', href: '#fence-types' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Our Process', href: '#process' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Service Areas', href: '#service-area' },
];

const fenceLinks = [
  'Wood Fences',
  'Vinyl Fences',
  'Aluminum Fences',
  'Iron Fences',
  'Chain Link',
  'Privacy Fences',
  'Automatic Gates',
  'Fence Repair',
];

export default function Footer() {
  return (
    <footer className="bg-forest-950 text-white/70">
      {/* Top accent */}
      <div className="h-1 gold-line" />

      <div className="container-px mx-auto max-w-7xl py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Company info */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500">
                <Hammer className="h-6 w-6 text-forest-900" strokeWidth={2.5} />
              </div>
              <div className="leading-tight">
                <span className="block font-display text-xl font-bold text-white">Greenleaf</span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-300">Fence Co.</span>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-white/50">
              Oklahoma's premier fencing company. We design and install beautiful, durable fences built to last a lifetime.
            </p>

            {/* License badge */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white/5 border border-white/10 px-3 py-2">
              <ShieldCheck className="h-5 w-5 text-gold-300" />
              <span className="text-xs font-semibold text-white/80">{COMPANY.license}</span>
            </div>

            {/* Social */}
            <div className="mt-5 flex gap-3">
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/60 transition-all hover:bg-gold-500 hover:text-forest-900 hover:border-gold-500"
                  aria-label="Social link"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display text-base font-bold text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-white/50 transition-colors hover:text-gold-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Fence types */}
          <div>
            <h4 className="font-display text-base font-bold text-white">Fence Types</h4>
            <ul className="mt-4 space-y-2.5">
              {fenceLinks.map((link) => (
                <li key={link}>
                  <a href="#fence-types" className="text-sm text-white/50 transition-colors hover:text-gold-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-base font-bold text-white">Get In Touch</h4>
            <ul className="mt-4 space-y-3.5">
              <li>
                <a href={COMPANY.phoneHref} className="flex items-start gap-3 text-sm text-white/60 transition-colors hover:text-gold-300">
                  <Phone className="h-5 w-5 shrink-0 text-gold-400" />
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className="flex items-start gap-3 text-sm text-white/60 transition-colors hover:text-gold-300">
                  <Mail className="h-5 w-5 shrink-0 text-gold-400" />
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/60">
                <MapPin className="h-5 w-5 shrink-0 text-gold-400" />
                {COMPANY.address}
              </li>
              <li className="flex items-start gap-3 text-sm text-white/60">
                <Clock className="h-5 w-5 shrink-0 text-gold-400" />
                {COMPANY.hours}
              </li>
            </ul>

            {/* Rating */}
            <div className="mt-5 flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-4 py-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                ))}
              </div>
              <span className="text-sm font-semibold text-white">5.0</span>
              <span className="text-xs text-white/40">· 327+ reviews</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Greenleaf Fence Co. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-white/40 transition-colors hover:text-gold-300">Privacy Policy</a>
            <a href="#" className="text-xs text-white/40 transition-colors hover:text-gold-300">Terms of Service</a>
            <a href="#" className="text-xs text-white/40 transition-colors hover:text-gold-300">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
