import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Image from '../atoms/Image.jsx';
import Badge from '../atoms/Badge.jsx';

export default function GalleryLightbox({ items = [] }) {
  const categories = ['All', ...Array.from(new Set(items.map((item) => item.category)))];
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);

  const filteredItems =
    selectedCategory === 'All'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const close = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((idx) =>
      idx === null ? null : (idx - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setActiveIndex((idx) =>
      idx === null ? null : (idx + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, close, showPrev, showNext]);

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] : null;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery by category">
        {categories.map((category) => {
          const isActive = category === selectedCategory;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setSelectedCategory(category);
                setActiveIndex(null);
              }}
              className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                isActive
                  ? 'bg-espresso text-cream'
                  : 'border border-sand bg-cream text-mocha hover:border-terracotta hover:text-espresso'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
        {filteredItems.map((item, idx) => (
          <figure
            key={item.slug}
            className="group break-inside-avoid overflow-hidden rounded-2xl border border-sand bg-cream shadow-card transition-shadow hover:shadow-editorial"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="relative block w-full text-left focus-visible:outline-none"
              aria-label={`View larger photo: ${item.title}`}
            >
              <Image
                image={item.image}
                aspectClass={idx % 3 === 0 ? 'aspect-[4/5]' : 'aspect-[4/3]'}
                imgClassName="transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-espresso/75 text-cream opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
            <figcaption className="space-y-1.5 p-5">
              <Badge tone="neutral">{item.category}</Badge>
              <h3 className="font-serif text-xl font-medium text-espresso">{item.title}</h3>
              <p className="text-xs leading-relaxed text-mocha">{item.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <AnimatePresence>
        {activeItem ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={close}
            className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/90 p-4 backdrop-blur-sm sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-cream shadow-2xl"
            >
              <button
                type="button"
                onClick={close}
                aria-label="Close lightbox"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-espresso/80 text-cream transition-colors hover:bg-terracotta"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative bg-espresso">
                <img
                  src={activeItem.image.src}
                  alt={activeItem.image.alt}
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>

              <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
                <div className="space-y-1">
                  <Badge tone="terracotta">{activeItem.category}</Badge>
                  <h3 className="font-serif text-2xl font-medium text-espresso">
                    {activeItem.title}
                  </h3>
                  <p className="text-sm text-mocha">{activeItem.caption}</p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sand bg-linen text-espresso transition-colors hover:border-terracotta"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <span className="min-w-[4rem] text-center text-xs font-medium text-muted">
                    {activeIndex + 1} / {filteredItems.length}
                  </span>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sand bg-linen text-espresso transition-colors hover:border-terracotta"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
