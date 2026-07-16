import { Phone, Star, ShieldCheck, BadgeCheck, CreditCard, Users } from 'lucide-react';
import { COMPANY } from '../data';

interface HeroProps {
  onQuoteClick: () => void;
}

const trustBadges = [
  { icon: ShieldCheck, label: 'Licensed & Insured' },
  { icon: BadgeCheck, label: 'Free Estimates' },
  { icon: CreditCard, label: 'Financing Available' },
  { icon: Users, label: 'Hundreds of Happy Customers' },
];

export default function Hero({ onQuoteClick }: HeroProps) {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/2595806/pexels-photo-2595806.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&fit=crop"
          alt="Premium cedar wood privacy fence in a residential backyard"
          className="h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 hero-overlay" />
      </div>

      {/* Content */}
      <div className="container-px relative z-10 mx-auto max-w-7xl pt-28 pb-16">
        <div className="max-w-3xl">
          <div className="reveal is-visible flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-md border border-white/15 w-fit">
            <span className="flex h-2 w-2 rounded-full bg-gold-400 animate-pulse" />
            <span className="text-sm font-medium text-white/90">Oklahoma's Premier Fencing Company</span>
          </div>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl text-balance">
            Beautiful Fences
            <br />
            <span className="text-gold-300">Built to Last.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
            We design and install premium residential and commercial fencing across Oklahoma with unmatched craftsmanship and honest pricing.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <button onClick={onQuoteClick} className="btn-primary">
              Get My Free Estimate
            </button>
            <a href={COMPANY.phoneHref} className="btn-secondary">
              <Phone className="h-5 w-5" />
              Call Now
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
            {trustBadges.map((badge) => (
              <div key={badge.label} className="flex items-center gap-2.5">
                <badge.icon className="h-5 w-5 shrink-0 text-gold-300" />
                <span className="text-sm font-medium text-white/85">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating review badge */}
      <div className="absolute bottom-8 right-8 hidden lg:block animate-float">
        <div className="glass-card rounded-2xl p-5 max-w-[240px]">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-gold-400 text-gold-400" />
            ))}
          </div>
          <p className="mt-2 text-2xl font-bold text-forest-900">5.0 Rating</p>
          <p className="text-sm text-charcoal-500">Based on 327+ reviews</p>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
