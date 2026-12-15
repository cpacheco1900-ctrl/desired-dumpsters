import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Service Areas', href: '#areas' },
  { name: 'Why Us', href: '#features' },
  { name: 'Contact', href: '#contact' },
];

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-shadow duration-300 bg-ink-900 ${
          scrolled ? 'shadow-[0_4px_20px_rgba(0,0,0,0.4)]' : ''
        }`}
      >
        <div className="h-1 hazard-bar" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 md:h-24">
            <div className="flex items-center gap-3">
              <img
                src="/transparent-logo.png"
                alt="Desired Dumpsters"
                className="h-12 md:h-14 w-auto object-contain"
              />
              <span className="hidden sm:block text-white font-display uppercase text-lg leading-none tracking-wide">
                Desired
                <span className="block text-orange-500">Dumpsters</span>
              </span>
            </div>

            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-white hover:text-orange-500 font-sans font-semibold text-sm uppercase tracking-wider transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <a
                href="tel:+16163147778"
                className="hidden md:flex items-center gap-2 text-white hover:text-orange-400 font-display uppercase tracking-wider text-lg transition-colors"
              >
                <Phone size={18} aria-hidden="true" />
                (616) 314-7778
              </a>
              <button
                onClick={() => {
                  const element = document.querySelector('#booking');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="hidden md:inline-block bg-orange-500 hover:bg-white hover:text-ink-900 text-white font-display uppercase tracking-wider px-6 py-3 transition-colors duration-300"
              >
                Book Now
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden text-white p-2"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              >
                {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 top-20 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-72 bg-ink-900 shadow-lg slide-in-drawer border-l-2 border-orange-500">
            <nav className="flex flex-col p-6 pt-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-white hover:text-orange-500 font-display uppercase tracking-wider text-xl py-3 border-b border-white/10 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="tel:+16163147778"
                className="flex items-center gap-2 text-orange-500 font-display uppercase tracking-wider text-xl py-4"
              >
                <Phone size={20} aria-hidden="true" />
                (616) 314-7778
              </a>
            </nav>
          </div>
        </div>
      )}

      <style>{`
        .slide-in-drawer {
          animation: slideInRight 0.3s ease-out;
        }
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
};
