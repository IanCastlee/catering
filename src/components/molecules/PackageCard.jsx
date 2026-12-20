import React from 'react';
import { Check, Users } from 'lucide-react';
import Image from '../atoms/Image.jsx';
import Badge from '../atoms/Badge.jsx';
import Button from '../atoms/Button.jsx';

export default function PackageCard({ pkg, showImage = true, onInquire }) {
  const previewInclusions = [
    ...(pkg.inclusions?.menuItems?.slice(0, 3) || []),
    ...(pkg.inclusions?.serviceAndSetup?.slice(0, 2) || []),
  ];

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-sand bg-cream shadow-card transition-shadow duration-300 hover:shadow-editorial">
      {showImage && pkg.image ? (
        <Image
          image={pkg.image}
          aspectClass="aspect-[16/9] sm:aspect-[16/10]"
          imgClassName="transition-transform duration-700 hover:scale-105"
        />
      ) : null}

      <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:gap-6 sm:p-7">
        <div className="space-y-3 sm:space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge tone="terracotta" className="px-2.5 py-0.5 text-[11px] sm:px-3 sm:py-1 sm:text-xs">
              {pkg.bestFor}
            </Badge>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
              <Users className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
              {pkg.guestRange}
            </span>
          </div>

          <div>
            <h3 className="font-serif text-2xl font-medium text-espresso sm:text-[1.75rem]">
              {pkg.name}
            </h3>
            <p className="mt-1.5 hidden text-sm leading-relaxed text-mocha sm:block">
              {pkg.tagline}
            </p>
          </div>

          <div className="rounded-xl bg-linen/80 px-3.5 py-2.5 text-xs font-medium text-espresso sm:px-4 sm:py-3">
            {pkg.dishCount}
          </div>

          <ul className="hidden space-y-2.5 text-sm text-mocha sm:block">
            {previewInclusions.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 border-t border-sand/80 pt-3.5 sm:space-y-4 sm:pt-5">
          <div className="flex items-baseline justify-between">
            <span className="text-xs uppercase tracking-[0.16em] text-muted">Rate</span>
            <span className="font-serif text-lg font-medium text-espresso sm:text-xl">
              {pkg.price}
            </span>
          </div>

          <div className="flex gap-2 sm:flex-wrap sm:gap-2.5">
            <Button to={`/packages/${pkg.slug}`} variant="secondary" size="sm" className="flex-1">
              Details
            </Button>
            {typeof onInquire === 'function' ? (
              <Button
                type="button"
                onClick={() => onInquire(pkg)}
                variant="primary"
                size="sm"
                className="flex-1"
              >
                Inquire
              </Button>
            ) : (
              <Button
                to={`/contact?package=${pkg.slug}`}
                variant="primary"
                size="sm"
                className="flex-1"
              >
                Inquire
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
