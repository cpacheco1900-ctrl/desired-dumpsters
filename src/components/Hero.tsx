import React from 'react';
import { Zap, Percent, MapPin, Phone } from 'lucide-react';
import { Button } from './Button';

export const Hero: React.FC = () => {
  const handleScrollToBooking = () => {
    const element = document.querySelector('#booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { icon: Zap, label: 'Same-Day Delivery', value: 'Available' },
    { icon: Percent, label: 'Flat-Rate Pricing', value: 'No Surprises' },
    { icon: MapPin, label: 'Locally Owned', value: 'Since Day 1' },
  ];

  return (
    <section id="home" className="relative overflow-hidden bg-ink-900">
      <div className="h-2 hazard-bar" aria-hidden="true" />

      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #ffffff 0, #ffffff 1px, transparent 1px, transparent 80px)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 pb-16 md:pb-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          <div className="lg:col-span-7 space-y-8">
            <p className="text-orange-400 font-sans font-semibold text-xs tracking-[0.3em] uppercase flex items-center gap-3">
              <span className="w-10 h-[3px] bg-orange-500 inline-block" aria-hidden="true" />
              No Hidden Fees
            </p>

            <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] text-white uppercase leading-[0.9]">
              <span className="block">West Michigan's Most</span>
              <span className="block text-stroke-orange">Trusted Dumpster</span>
              <span className="block">
                Rental <span className="text-orange-500">&amp;</span> Cleanout Service
              </span>
            </h1>

            <p className="text-lg md:text-2xl text-neutral-300 leading-relaxed max-w-2xl border-l-4 border-orange-500 pl-6">
              Fast, reliable dumpster rentals and junk removal with transparent, flat-rate pricing.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="tel:+16163147778"
                className="inline-flex items-center justify-center gap-3 bg-orange-500 hover:bg-white hover:text-ink-900 text-white font-display uppercase tracking-wider text-xl px-10 py-5 transition-colors duration-300"
              >
                <Phone size={24} aria-hidden="true" />
                (616) 314-7778
              </a>
              <Button
                variant="secondary"
                size="lg"
                onClick={handleScrollToBooking}
                className="text-white border-white hover:bg-white hover:text-ink-900 text-xl px-10 py-5"
              >
                Book Your Dumpster
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="absolute -top-4 -left-4 right-4 bottom-4 hazard-bar opacity-80" aria-hidden="true" />
            <div className="relative border-4 border-white/90">
              <img
                src="/dumpster.jpg"
                alt="Desired Dumpsters roll-off dumpster rental"
                className="w-full h-auto object-cover block"
                loading="eager"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 md:mt-20 grid grid-cols-1 sm:grid-cols-3 border border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-4 px-6 py-5">
              <stat.icon className="text-orange-500 flex-shrink-0" size={28} aria-hidden="true" />
              <div>
                <p className="font-display uppercase text-white text-lg leading-tight">{stat.label}</p>
                <p className="text-sm text-neutral-400">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
