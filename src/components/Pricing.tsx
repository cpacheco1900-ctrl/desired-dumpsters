import React from 'react';
import { Check, Phone } from 'lucide-react';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';

const pricingPlans = [
  {
    name: '15 Yard Dumpster',
    price: 375,
    dimensions: '12ft long × 8ft wide × 5ft high',
    description: 'Perfect for small home cleanouts, bathroom or kitchen remodels, and single-room renovations.',
    features: [
      'Flat-rate delivery included',
      '3-day and 7-day rentals available',
      'Includes up to 1 ton',
      '$115 per additional ton',
      'Same day / next day delivery available',
      'Great for residential projects',
      'Up to 15-yard capacity',
    ],
  },
  {
    name: '20 Yard Dumpster',
    price: 400,
    dimensions: '14ft long × 8ft wide × 6ft high',
    description: 'Ideal for whole-home cleanouts, large construction projects, deck removals, and roofing jobs.',
    features: [
      'Flat-rate delivery included',
      '3-day and 7-day rentals available',
      'Includes up to 2 tons',
      '$115 per additional ton',
      'Same day / next day delivery available',
      'Ideal for larger cleanouts',
      'Up to 20-yard capacity',
    ],
  },
];

export const Pricing: React.FC = () => {
  const handleScrollToBooking = () => {
    const element = document.querySelector('#booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Section id="pricing" bgColor="ink">
      <SectionHeading
        eyebrow="Flat-Rate. No Surprises."
        title="Transparent Pricing"
        subtitle="What we quote is what you pay. No hidden fees, no surprises."
        dark
      />

      <div className="mt-12 md:mt-16 grid md:grid-cols-2 gap-6 lg:gap-8">
        {pricingPlans.map((plan, index) => (
          <div
            key={plan.name}
            className="relative bg-ink-800 border border-white/15 hover:border-orange-500 transition-colors duration-300"
          >
            <div className="absolute top-0 left-0 font-display text-7xl text-white/5 leading-none p-4 select-none" aria-hidden="true">
              {index === 0 ? '15' : '20'}
            </div>

            <div className="relative p-8 md:p-10 space-y-6">
              <div>
                <p className="font-sans font-semibold text-xs tracking-[0.25em] uppercase text-orange-400 mb-2">
                  {plan.dimensions}
                </p>
                <h3 className="font-display text-3xl md:text-4xl uppercase text-white">{plan.name}</h3>
              </div>

              <div className="flex items-end gap-3 border-y border-white/15 py-6">
                <span className="font-display text-7xl md:text-8xl text-orange-500 leading-none">${plan.price}</span>
                <span className="font-display uppercase text-neutral-400 text-lg pb-2">/ 3 days</span>
              </div>

              <p className="text-neutral-300">{plan.description}</p>

              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="text-orange-500 flex-shrink-0 mt-1" size={18} aria-hidden="true" />
                    <span className="text-neutral-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={handleScrollToBooking}
                className="w-full bg-orange-500 hover:bg-white hover:text-ink-900 text-white font-display uppercase tracking-wider text-lg py-4 transition-colors duration-300"
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 border-2 border-orange-500 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-display uppercase text-2xl text-white">Full-Service Cleanouts:</p>
          <p className="text-neutral-400 mt-1">
            Custom pricing based on project scope. Call us for a free estimate.
          </p>
        </div>
        <a
          href="tel:+16163147778"
          className="flex-shrink-0 inline-flex items-center gap-2 bg-orange-500 hover:bg-white hover:text-ink-900 text-white font-display uppercase tracking-wider text-xl px-8 py-4 transition-colors duration-300"
        >
          <Phone size={20} aria-hidden="true" />
          (616) 314-7778
        </a>
      </div>
    </Section>
  );
};
