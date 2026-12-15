import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { eventTypes } from '../../data/dummyData.js';

/**
 * Seamless infinite auto-scrolling editorial strip of catered occasions.
 * Pauses smoothly on hover/focus and reads directly from dummyData.eventTypes.
 */
export default function EventMarquee({ events = eventTypes, className = '' }) {
  if (!events?.length) return null;

  const renderTrack = (ariaHidden = false) => (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden || undefined}>
      {events.map((ev) => (
        <div key={`${ev.slug}-${ariaHidden ? 'dup' : 'main'}`} className="flex items-center">
          <Link
            to={`/events/${ev.slug}`}
            tabIndex={ariaHidden ? -1 : undefined}
            className="group/item inline-flex items-center gap-3 px-6 py-3 transition-colors duration-300"
          >
            {ev.image?.src ? (
              <span className="h-7 w-7 overflow-hidden rounded-full border border-champagne/50 shadow-sm transition-transform duration-300 group-hover/item:scale-110">
                <img
                  src={ev.image.src}
                  alt={ariaHidden ? '' : ev.image.alt}
                  width={28}
                  height={28}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </span>
            ) : null}
            <span className="font-serif text-lg italic tracking-wide text-cream/90 transition-colors duration-300 group-hover/item:text-[#E8C784] sm:text-xl">
              {ev.shortTitle || ev.title}
            </span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-champagne/70 opacity-60 transition-all duration-300 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:text-[#E8C784] group-hover/item:opacity-100"
              aria-hidden="true"
            />
          </Link>

          <span
            aria-hidden="true"
            className="mx-1 text-[10px] text-champagne/55 select-none"
          >
            &#10022;
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div
      className={`group relative w-full border-y border-cream/15 bg-espresso/40 backdrop-blur-md ${className}`}
      aria-label="Celebrations and events we cater"
    >
      <div className="editorial-container flex items-center gap-4">
        <span className="hidden shrink-0 border-r border-cream/15 pr-5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E8C784] sm:inline-block">
          Curated For
        </span>

        <div className="marquee-mask relative flex-1 overflow-hidden">
          <div className="animate-editorial-marquee flex w-max items-center">
            {renderTrack(false)}
            {renderTrack(true)}
          </div>
        </div>
      </div>
    </div>
  );
}
