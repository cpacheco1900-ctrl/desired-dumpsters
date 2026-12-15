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
    <section id="home" className="relative overflow-hidden bg-navy-900">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #ffffff 0, #ffffff 1px, transparent 1px, transparent 14px)',
        }}
        aria-hidden="true"
      />
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-orange-500" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-28">
        <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">
          <div className="space-y-8">
            <div>
              <p className="inline-block text-orange-400 font-display font-bold text-xs md:text-sm tracking-[0.2em] uppercase border border-orange-500/40 rounded-full px-4 py-1.5 mb-6">
                No Hidden Fees
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1]">
                West Michigan's Most Trusted Dumpster Rental &amp; Cleanout Service
              </h1>
              <p className="text-lg md:text-xl text-navy-100 mt-5 leading-relaxed max-w-xl">
                Fast, reliable dumpster rentals and junk removal with transparent, flat-rate pricing.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+16163147778"
                className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-display font-bold text-lg px-8 py-4 rounded-lg transition-colors duration-300"
              >
                <Phone size={20} aria-hidden="true" />
                Call (616) 314-7778
              </a>
              <Button
                variant="secondary"
                size="lg"
                onClick={handleScrollToBooking}
                className="border-white text-white hover:bg-white hover:text-navy-900"
              >
                Book Your Dumpster
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
              {stats.map((stat) => (
                <div key={stat.label} className="pt-5 flex flex-col items-start gap-2">
                  <stat.icon className="text-orange-400" size={22} aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-white leading-tight">{stat.label}</p>
                    <p className="text-xs text-navy-200 mt-0.5">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 bg-orange-500 rounded-2xl translate-x-3 translate-y-3" aria-hidden="true" />
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="/dumpster.jpg"
                alt="Desired Dumpsters roll-off dumpster rental"
                className="w-full h-auto object-cover"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
