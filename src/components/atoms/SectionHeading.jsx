import React from 'react';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as = 'h2',
  light = false,
  className = '',
}) {
  const HeadingTag = as;
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col gap-3 max-w-2xl ${alignment} ${className}`}>
      {eyebrow ? (
        <span
          className={`text-xs font-semibold uppercase tracking-[0.22em] ${
            light ? 'text-champagne' : 'text-terracotta'
          }`}
        >
          {eyebrow}
        </span>
      ) : null}
      <HeadingTag
        className={`font-serif text-3xl font-medium leading-tight sm:text-4xl lg:text-[2.75rem] ${
          light ? 'text-cream' : 'text-espresso'
        }`}
      >
        {title}
      </HeadingTag>
      {description ? (
        <p
          className={`text-base leading-relaxed sm:text-[1.0625rem] ${
            light ? 'text-cream/80' : 'text-mocha'
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
