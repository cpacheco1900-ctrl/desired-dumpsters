import React from 'react';
import { DollarSign, Zap, Heart, Truck, Clock, CheckCircle } from 'lucide-react';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';

const features = [
  {
    icon: DollarSign,
    title: 'No Hidden Fees',
    description: 'What we quote is what you pay. Complete pricing transparency.',
  },
  {
    icon: Zap,
    title: 'Fast, Reliable Service',
    description: 'Same-day or next-day delivery available. Punctual pickups every time.',
  },
  {
    icon: Heart,
    title: 'Locally Owned',
    description: 'We are part of your community and committed to exceptional service.',
  },
  {
    icon: Truck,
    title: 'Driveway Friendly',
    description: 'Our professionals protect your property with care and precision.',
  },
  {
    icon: Clock,
    title: 'Flexible Rentals',
    description: 'Simple additional day pricing. Rent as long as you need.',
  },
  {
    icon: CheckCircle,
    title: 'Full-Service Cleanouts',
    description: 'We handle everything from start to finish for complete peace of mind.',
  },
];

export const Features: React.FC = () => {
  return (
    <Section id="features" bgColor="light">
      <SectionHeading
        eyebrow="The Desired Difference"
        title="Why Choose Us"
        subtitle="Excellence in service, transparency in pricing"
      />

      <div className="mt-12 md:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-neutral-200 bg-white">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="group border-b border-r border-neutral-200 p-8 hover:bg-ink-900 transition-colors duration-300"
          >
            <feature.icon
              className="text-orange-500 mb-5 transition-transform duration-300 group-hover:scale-110"
              size={36}
              aria-hidden="true"
            />
            <h3 className="font-display text-xl uppercase text-ink-900 group-hover:text-white mb-2 transition-colors duration-300">
              {feature.title}
            </h3>
            <p className="text-gray-600 group-hover:text-neutral-400 text-sm leading-relaxed transition-colors duration-300">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
};
