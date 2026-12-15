import React from 'react';
import Badge from '../atoms/Badge.jsx';

export default function TestimonialCard({ item }) {
  return (
    <figure className="flex h-full flex-col justify-between gap-5 rounded-2xl border border-sand bg-cream p-6 shadow-card sm:p-7">
      <div className="space-y-4">
        {item.isPlaceholder ? (
          <Badge tone="neutral">Sample Placeholder</Badge>
        ) : null}
        <blockquote className="font-serif text-xl italic leading-relaxed text-espresso">
          “{item.quote}”
        </blockquote>
      </div>
      <figcaption className="border-t border-sand/80 pt-4">
        <div className="text-sm font-semibold text-espresso">{item.author}</div>
        <div className="text-xs text-muted">{item.eventType}</div>
      </figcaption>
    </figure>
  );
}
