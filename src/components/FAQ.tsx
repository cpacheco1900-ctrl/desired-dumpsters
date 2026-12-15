import React, { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';

const faqs = [
  {
    question: 'What sizes of dumpsters do you offer?',
    answer:
      'We offer 15-yard and 20-yard roll-off dumpsters. The 15-yard is 12ft long × 8ft wide × 5ft high, and the 20-yard is 14ft long × 8ft wide × 6ft high.',
  },
  {
    question: 'How much does a dumpster rental cost?',
    answer:
      'Flat-rate pricing: $375 for the 15-yard and $400 for the 20-yard. Delivery is included, and each rental includes up to 1 ton (15-yard) or 2 tons (20-yard). Additional tons are $115 each.',
  },
  {
    question: 'How long can I keep the dumpster?',
    answer:
      '3-day and 7-day rentals are available, with simple additional day pricing if you need it longer.',
  },
  {
    question: 'How fast can you deliver?',
    answer:
      'Same-day or next-day delivery is available. Book online or call to schedule.',
  },
  {
    question: 'What items are not allowed in the dumpster?',
    answer:
      'We cannot accept refrigerants and appliances containing Freon (refrigerators, freezers, AC units), hazardous materials and chemicals, paint (latex or oil based), gas cans and propane tanks, asbestos, or medical waste and biohazardous materials. Mattresses, box springs, couches, and large upholstered furniture can be taken for an additional $75 each.',
  },
  {
    question: 'Do you offer full-service cleanouts?',
    answer:
      'Yes. We handle residential cleanouts, estate sales prep, garage and basement cleanup, and furniture removal. Pricing is custom based on project scope — call us for a free estimate.',
  },
  {
    question: 'Which areas do you serve?',
    answer:
      'We proudly serve over 20 West Michigan cities, including Grand Rapids, Holland, Zeeland, Grand Haven, Muskegon, Wyoming, Kentwood, and more. Don\'t see your city listed? Call us to check availability.',
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq" bgColor="white">
      <SectionHeading
        eyebrow="Questions & Answers"
        title="Frequently Asked Questions"
        subtitle="Everything you need to know before you book"
        align="center"
      />

      <div className="mt-12 md:mt-16 max-w-3xl mx-auto divide-y-2 divide-ink-900 border-y-2 border-ink-900">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={faq.question}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 text-left py-5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <span className="flex items-center gap-4">
                  <span className="font-display text-2xl text-orange-500 hidden sm:block" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display uppercase text-ink-900 text-lg md:text-xl group-hover:text-orange-600 transition-colors">
                    {faq.question}
                  </span>
                </span>
                <ChevronDown
                  size={24}
                  aria-hidden="true"
                  className={`flex-shrink-0 text-orange-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isOpen && (
                <div className="pb-6 pl-0 sm:pl-14 pr-4 -mt-1">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-12 max-w-3xl mx-auto hazard-bar p-1">
        <div className="bg-ink-900 p-8 text-center">
          <p className="font-display uppercase text-2xl text-white mb-2">Still have questions?</p>
          <p className="text-neutral-400 mb-6">We're happy to help — Monday to Saturday, 7:00 AM to 7:00 PM.</p>
          <a
            href="tel:+16163147778"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-white hover:text-ink-900 text-white font-display uppercase tracking-wider text-lg px-8 py-4 transition-colors duration-300"
          >
            <Phone size={18} aria-hidden="true" />
            Call (616) 314-7778
          </a>
        </div>
      </div>
    </Section>
  );
};
