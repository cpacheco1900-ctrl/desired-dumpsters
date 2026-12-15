import React from 'react';
import { Phone, MapPin } from 'lucide-react';

const navLinks = [
  { name: 'Services', href: '#services' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Service Areas', href: '#areas' },
  { name: 'Why Choose Us', href: '#features' },
  { name: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-ink-900 text-white">
      <div className="h-2 hazard-bar" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-28 md:py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/transparent-logo.png"
                alt="Desired Dumpsters"
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed">
              West Michigan's most trusted dumpster rental and junk removal service with transparent, flat-rate pricing.
            </p>
          </div>

          <div>
            <h4 className="font-display uppercase text-lg mb-4 text-orange-500">Quick Links</h4>
            <nav className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="block text-neutral-400 hover:text-orange-500 transition-colors text-sm uppercase tracking-wider font-semibold"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-display uppercase text-lg mb-4 text-orange-500">Contact</h4>
            <div className="space-y-3">
              <a
                href="tel:+16163147778"
                className="flex items-center gap-2 text-neutral-300 hover:text-orange-500 transition-colors font-display uppercase tracking-wider text-lg"
              >
                <Phone size={18} aria-hidden="true" />
                (616) 314-7778
              </a>
              <p className="text-neutral-400 text-sm">Mon-Sat, 7AM-7PM</p>
            </div>
          </div>

          <div>
            <h4 className="font-display uppercase text-lg mb-4 text-orange-500">Service Area</h4>
            <div className="flex items-start gap-2">
              <MapPin size={18} className="text-orange-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-neutral-400 text-sm leading-relaxed">
                Serving over 20 West Michigan cities including Grand Rapids, Holland, Zeeland, and more.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
            <p className="text-neutral-500 text-sm">
              &copy; 2026 Desired Dumpsters. All rights reserved.
            </p>
            <div className="text-neutral-500 text-sm uppercase tracking-wider">
              No Hidden Fees | Transparent Pricing | Locally Owned
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-center gap-4 md:gap-6 text-neutral-500 text-sm border-t border-white/10 pt-6">
            <a href="/privacy-policy" className="hover:text-orange-500 transition-colors">
              Privacy Policy
            </a>
            <a href="/terms-and-conditions" className="hover:text-orange-500 transition-colors">
              Terms and Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
