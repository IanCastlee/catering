import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Image from '../atoms/Image.jsx';

export default function EventCard({ event, eager = false, compactMobile = false }) {
  return (
    <Link
      to={`/events/${event.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-sand bg-cream shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial"
    >
      <div className="relative overflow-hidden">
        <Image
          image={event.image}
          eager={eager}
          sizes="(max-width: 640px) 48vw, (max-width: 1024px) 46vw, 400px"
          aspectClass="aspect-[4/3]"
          imgClassName="transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className={`flex flex-1 flex-col justify-between ${compactMobile ? 'gap-1 p-3 sm:gap-3 sm:p-6' : 'gap-3 p-6'}`}>
        <div className="space-y-2">
          <h3
            className={`font-serif font-medium text-espresso transition-colors group-hover:text-terracotta ${
              compactMobile ? 'text-base leading-snug sm:text-2xl' : 'text-2xl'
            }`}
          >
            {compactMobile ? event.shortTitle || event.title : event.title}
          </h3>
          <p className={`text-sm leading-relaxed text-mocha ${compactMobile ? 'hidden sm:block' : ''}`}>
            {event.shortDescription}
          </p>
        </div>
        <span
          className={`items-center gap-1.5 pt-2 text-xs font-semibold uppercase tracking-[0.16em] text-terracotta ${
            compactMobile ? 'hidden sm:inline-flex' : 'inline-flex'
          }`}
        >
          Explore details
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
