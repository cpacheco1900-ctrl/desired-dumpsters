import React from 'react';
import { Container, Trash2, CheckCircle, ArrowRight } from 'lucide-react';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';

const services = [
  {
    number: '01',
    title: 'Dumpster Rentals',
    description: 'Convenient roll-off dumpsters for any size project',
    icon: Container,
    features: ['15-yard and 20-yard sizes', '3-day rental periods', 'Same/next-day delivery', 'Driveway-friendly'],
    cta: 'See Pricing',
    ctaHref: '#pricing',
  },
  {
    number: '02',
    title: 'Junk Removal & Cleanout Services',
    description: 'Full-service cleanouts for homes and businesses',
    icon: Trash2,
    features: ['Residential cleanouts', 'Estate sales prep', 'Garage & basement cleanup', 'Furniture removal'],
    cta: 'Get a Free Quote',
    ctaHref: '#contact',
  },
];

export const Services: React.FC = () => {
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Section id="services" bgColor="light">
      <SectionHeading
        eyebrow="What We Do"
        title="Our Services"
        subtitle="Choose the perfect solution for your cleanup needs"
      />

      <div className="mt-12 md:mt-16 space-y-6">
        {services.map((service) => (
          <div
            key={service.number}
            className="group bg-white border border-neutral-200 hover:border-orange-500 transition-colors duration-300"
          >
            <div className="grid md:grid-cols-12">
              <div className="md:col-span-2 flex md:flex-col items-center md:items-start justify-between md:justify-start p-6 md:p-8 border-b md:border-b-0 md:border-r border-neutral-200">
                <span className="font-display text-5xl md:text-7xl text-neutral-200 group-hover:text-orange-500 transition-colors duration-300 leading-none">
                  {service.number}
                </span>
                <service.icon className="text-ink-900 group-hover:text-orange-500 transition-colors duration-300" size={36} aria-hidden="true" />
              </div>

              <div className="md:col-span-7 p-6 md:p-8 space-y-5">
                <div>
                  <h3 className="font-display text-2xl md:text-3xl uppercase text-ink-900">{service.title}</h3>
                  <p className="text-gray-600 mt-1">{service.description}</p>
                </div>
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <CheckCircle className="text-orange-500 flex-shrink-0" size={18} aria-hidden="true" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-3 flex items-stretch border-t md:border-t-0 md:border-l border-neutral-200">
                <button
                  onClick={() => handleNavClick(service.ctaHref)}
                  className="w-full flex items-center justify-between px-6 md:px-8 py-5 md:py-0 font-display uppercase tracking-wider text-ink-900 hover:bg-orange-500 hover:text-white transition-colors duration-300 text-left"
                >
                  {service.cta}
                  <ArrowRight size={20} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
