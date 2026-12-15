import React from 'react';

const toneClasses = {
  neutral: 'bg-linen text-mocha border-sand',
  terracotta: 'bg-terracotta/10 text-terracotta-dark border-terracotta/25',
  sage: 'bg-sage-soft text-sage border-sage/25',
  champagne: 'bg-champagne/15 text-espresso border-champagne/30',
  dark: 'bg-espresso/80 text-cream border-espresso',
};

export default function Badge({ children, tone = 'neutral', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium tracking-wide ${toneClasses[tone] ?? toneClasses.neutral} ${className}`}
    >
      {children}
    </span>
  );
}
