import React from 'react';
import { Link } from 'react-router-dom';

const variantStyles = {
  primary:
    'bg-terracotta text-cream hover:bg-terracotta-dark shadow-sm border border-terracotta',
  secondary:
    'bg-transparent text-espresso border border-espresso/25 hover:border-espresso hover:bg-linen',
  light:
    'bg-cream text-espresso hover:bg-linen border border-cream shadow-sm',
  outlineLight:
    'bg-transparent text-cream border border-cream/60 hover:bg-cream/15',
  ghost:
    'bg-transparent text-espresso hover:bg-linen/80 border border-transparent',
};

const sizeStyles = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-sm sm:text-base',
};

/**
 * Reusable editorial button atom supporting Router links, external/protocol anchors, and native buttons.
 */
export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  external = false,
  type = 'button',
  ...props
}) {
  const baseClasses = `inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles[variant] ?? variantStyles.primary} ${sizeStyles[size] ?? sizeStyles.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={baseClasses} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={baseClasses}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={baseClasses} {...props}>
      {children}
    </button>
  );
}
