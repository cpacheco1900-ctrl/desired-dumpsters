import React from 'react';
import { Section } from './Section';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  dark = false,
  align = 'left',
}) => {
  const alignClasses = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`max-w-3xl flex flex-col gap-3 ${alignClasses} ${dark ? 'text-white' : 'text-ink-900'}`}>
      <p className={`font-sans font-semibold text-xs tracking-[0.3em] uppercase flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''} ${dark ? 'text-orange-400' : 'text-orange-600'}`}>
        <span className={`w-8 h-[3px] bg-orange-500 inline-block ${align === 'center' ? '' : ''}`} aria-hidden="true" />
        {eyebrow}
        {align === 'center' && <span className="w-8 h-[3px] bg-orange-500 inline-block" aria-hidden="true" />}
      </p>
      <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase leading-[0.95]">
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg ${dark ? 'text-neutral-400' : 'text-gray-600'}`}>{subtitle}</p>
      )}
    </div>
  );
};

export { Section };
