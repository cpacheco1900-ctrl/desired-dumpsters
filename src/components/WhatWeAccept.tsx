import React from 'react';
import { CheckCircle, DollarSign, XCircle } from 'lucide-react';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';

export const WhatWeAccept: React.FC = () => {
  const acceptedItems = [
    'Household junk and clutter',
    'Furniture',
    'Construction debris',
    'Wood',
    'Drywall',
    'Roofing materials',
    'Yard waste',
    'Leaves',
    'Brush',
    'Tree branches and limbs',
  ];

  const additionalFeeItems = [
    'Mattresses and box springs ($75 each)',
    'Couches and large upholstered furniture ($75 each)',
  ];

  const notAcceptedItems = [
    'Refrigerants and appliances containing Freon (refrigerators, freezers, AC units)',
    'Hazardous materials and chemicals',
    'Paint (latex or oil based)',
    'Gas cans and propane tanks',
    'Asbestos',
    'Medical waste and biohazardous materials',
  ];

  const lists = [
    {
      icon: CheckCircle,
      iconColor: 'text-green-600',
      title: 'Accepted Items',
      items: acceptedItems,
      marker: <span className="text-green-600 flex-shrink-0 mt-0.5" aria-hidden="true">✓</span>,
      border: 'border-t-4 border-t-green-600',
    },
    {
      icon: DollarSign,
      iconColor: 'text-orange-600',
      title: 'Additional Fee',
      items: additionalFeeItems,
      marker: <span className="text-orange-600 flex-shrink-0 mt-0.5 font-bold" aria-hidden="true">!</span>,
      border: 'border-t-4 border-t-orange-500',
      note: 'Call for pricing on special items',
    },
    {
      icon: XCircle,
      iconColor: 'text-red-600',
      title: 'Not Accepted',
      items: notAcceptedItems,
      marker: <span className="text-red-600 flex-shrink-0 mt-0.5" aria-hidden="true">✕</span>,
      border: 'border-t-4 border-t-red-600',
    },
  ];

  return (
    <Section id="accept" bgColor="light">
      <SectionHeading
        eyebrow="Know Before You Load"
        title="What We Accept"
        subtitle="Know exactly what can go in your dumpster"
      />

      <div className="mt-12 md:mt-16 grid md:grid-cols-3 gap-6">
        {lists.map((list) => (
          <div key={list.title} className={`bg-white border border-neutral-200 ${list.border} p-8`}>
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-neutral-200">
              <list.icon className={list.iconColor} size={28} aria-hidden="true" />
              <h3 className="font-display text-2xl uppercase text-ink-900">{list.title}</h3>
            </div>

            <ul className="space-y-3">
              {list.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  {list.marker}
                  <span className="text-gray-700 text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            {list.note && (
              <div className="bg-orange-50 border border-orange-200 p-4 mt-6">
                <p className="text-sm text-orange-900 font-semibold">{list.note}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
};
