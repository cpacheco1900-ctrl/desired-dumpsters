import React, { useEffect } from 'react';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';

export const Booking: React.FC = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  useEffect(() => {
    function handleMessage(e: MessageEvent) {
      if (e.data.event && e.data.event === 'calendly.event_scheduled') {
        window.location.href = '/thank-you';
      }
    }
    window.addEventListener('message', handleMessage);
    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  return (
    <Section id="booking" bgColor="light">
      <SectionHeading
        eyebrow="Schedule Delivery"
        title="Ready to Book?"
        subtitle="Schedule your dumpster rental today"
        align="center"
      />

      <div className="mt-12">
        <div
          className="calendly-inline-widget border-4 border-ink-900"
          data-url="https://calendly.com/cpacheco1900/dumpster-delivery?background_color=0f172a&text_color=ffffff&primary_color=ea580c"
          style={{ minWidth: '320px', height: '700px' }}
        >
          <p className="text-center text-gray-500 py-12">
            Loading booking calendar&hellip; if it doesn&rsquo;t appear, call us at (616) 314-7778.
          </p>
        </div>
      </div>
    </Section>
  );
};
