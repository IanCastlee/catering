import React from 'react';

const toneClasses = {
  neutral: 'bg-linen text-mocha border-sand',
  terracotta: 'bg-terracotta/10 text-terracotta-dark border-terracotta/25',
  sage: 'bg-sage-soft text-sage border-sage/25',
  champagne: 'bg-champagne/15 text-espresso border-champagne/30',
  dark: 'bg-espresso/80 text-cream border-espresso',
};

const sizeClasses = {
  compact: 'px-1.5 py-[3px] text-[9px] leading-none tracking-normal sm:px-2.5 sm:py-1 sm:text-xs sm:tracking-wide',
  sm: 'px-2.5 py-0.5 text-[11px] leading-tight tracking-wide',
  md: 'px-3 py-1 text-xs tracking-wide',
};

export default function Badge({ children, tone = 'neutral', size = 'md', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border font-medium ${sizeClasses[size] ?? sizeClasses.md} ${toneClasses[tone] ?? toneClasses.neutral} ${className}`}
    >
      {children}
    </span>
  );
}
