import React from 'react';
import { Check, Users } from 'lucide-react';
import Image from '../atoms/Image.jsx';
import Badge from '../atoms/Badge.jsx';
import Button from '../atoms/Button.jsx';

export default function PackageCard({ pkg, showImage = true }) {
  const previewInclusions = [
    ...(pkg.inclusions?.menuItems?.slice(0, 3) || []),
    ...(pkg.inclusions?.serviceAndSetup?.slice(0, 2) || []),
  ];

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-sand bg-cream shadow-card transition-shadow duration-300 hover:shadow-editorial">
      {showImage && pkg.image ? (
        <Image
          image={pkg.image}
          aspectClass="aspect-[16/10]"
          imgClassName="transition-transform duration-700 hover:scale-105"
        />
      ) : null}

      <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge tone="terracotta">{pkg.bestFor}</Badge>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
              <Users className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
              {pkg.guestRange}
            </span>
          </div>

          <div>
            <h3 className="font-serif text-2xl font-medium text-espresso sm:text-[1.75rem]">
              {pkg.name}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-mocha">{pkg.tagline}</p>
          </div>

          <div className="rounded-xl bg-linen/80 px-4 py-3 text-xs font-medium text-espresso">
            {pkg.dishCount}
          </div>

          <ul className="space-y-2.5 text-sm text-mocha">
            {previewInclusions.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4 border-t border-sand/80 pt-5">
          <div className="flex items-baseline justify-between">
            <span className="text-xs uppercase tracking-[0.16em] text-muted">Rate</span>
            <span className="font-serif text-xl font-medium text-espresso">{pkg.price}</span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Button to={`/packages/${pkg.slug}`} variant="secondary" size="sm" className="flex-1">
              View Package
            </Button>
            <Button
              to={`/contact?package=${pkg.slug}`}
              variant="primary"
              size="sm"
              className="flex-1"
            >
              Request Quote
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
