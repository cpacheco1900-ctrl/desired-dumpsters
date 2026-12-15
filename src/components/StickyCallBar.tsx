import React from 'react';
import { Phone } from 'lucide-react';

export const StickyCallBar: React.FC = () => {
  return (
    <a
      href="tel:+16163147778"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-orange-500 text-white flex items-center justify-center gap-2 py-4 font-display uppercase tracking-wider text-lg shadow-[0_-4px_16px_rgba(0,0,0,0.3)] active:bg-orange-600 transition-colors"
      aria-label="Call Desired Dumpsters at (616) 314-7778"
    >
      <Phone size={20} aria-hidden="true" />
      Call Now — (616) 314-7778
    </a>
  );
};
