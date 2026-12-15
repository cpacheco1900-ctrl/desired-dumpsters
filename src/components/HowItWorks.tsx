import React from 'react';
import { Calendar, Package, CheckCircle2 } from 'lucide-react';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';

const steps = [
  {
    number: 1,
    title: 'Book',
    description: 'Schedule your dumpster rental or cleanout service online or by phone',
    icon: Calendar,
  },
  {
    number: 2,
    title: 'Fill',
    description: 'We deliver your dumpster and you fill it at your own pace',
    icon: Package,
  },
  {
    number: 3,
    title: 'Done',
    description: 'We pick up and haul away your junk. Simple as that!',
    icon: CheckCircle2,
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <Section bgColor="white">
      <SectionHeading
        eyebrow="Simple As 1-2-3"
        title="How It Works"
        subtitle="Three simple steps to get your space cleaned up"
        align="center"
      />

      <div className="mt-12 md:mt-16 grid md:grid-cols-3 gap-6">
        {steps.map((step) => (
          <div
            key={step.number}
            className="relative border-2 border-ink-900 bg-white p-8 pt-16 hover:bg-ink-900 hover:text-white group transition-colors duration-300"
          >
            <span className="absolute -top-9 left-6 z-0 font-display text-8xl leading-none text-orange-500" aria-hidden="true">
              {step.number}
            </span>
            <div className="relative z-10 flex items-center gap-3 mb-4">
              <step.icon className="text-orange-500" size={32} aria-hidden="true" />
              <h3 className="font-display text-3xl uppercase">{step.title}</h3>
            </div>
            <p className={`transition-colors duration-300 ${'text-gray-600 group-hover:text-neutral-300'}`}>
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
};
