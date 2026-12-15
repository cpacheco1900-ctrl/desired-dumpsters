import React from 'react';
import { Star } from 'lucide-react';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';

const testimonials = [
  {
    name: 'Sarah M.',
    location: 'Holland, MI',
    text: 'Desired Dumpsters made our garage cleanout stress-free. Same-day delivery, fair pricing, and excellent service. Highly recommend!',
    rating: 5,
  },
  {
    name: 'Mike D.',
    location: 'Zeeland, MI',
    text: 'The team was professional and punctual. They didn\'t just drop off a dumpster—they actually cared about protecting my driveway.',
    rating: 5,
  },
  {
    name: 'Jason R.',
    location: 'Grand Rapids, MI',
    text: 'Best dumpster rental experience I\'ve had. No surprises, no hidden fees, just honest service at a fair price.',
    rating: 5,
  },
];

export const Testimonials: React.FC = () => {
  return (
    <Section bgColor="white">
      <SectionHeading
        eyebrow="Real Feedback, Real Customers"
        title="What Customers Say"
        subtitle="Real feedback from real customers in West Michigan"
        align="center"
      />

      <div className="mt-12 md:mt-16 grid md:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <figure
            key={testimonial.name}
            className="relative bg-neutral-100 border-l-4 border-orange-500 p-8 pt-10 flex flex-col"
          >
            <span
              className="absolute top-2 right-4 font-display text-7xl text-orange-500/10 leading-none select-none"
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, '0')}
            </span>

            <div className="flex gap-1 mb-4">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star key={i} size={18} className="fill-orange-500 text-orange-500" aria-hidden="true" />
              ))}
            </div>

            <blockquote className="text-gray-800 leading-relaxed flex-1">
              {testimonial.text}
            </blockquote>

            <figcaption className="mt-6 pt-4 border-t border-neutral-300">
              <p className="font-display uppercase text-ink-900 text-lg">{testimonial.name}</p>
              <p className="text-sm text-gray-600">{testimonial.location}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
};
