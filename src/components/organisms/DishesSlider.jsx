import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { menu } from '../../data/dummyData.js';
import Badge from '../atoms/Badge.jsx';
import Button from '../atoms/Button.jsx';
import Image from '../atoms/Image.jsx';
import SectionHeading from '../atoms/SectionHeading.jsx';

export default function DishesSlider({ categories = menu }) {
  const scrollRef = useRef(null);

  const signatureDishes = categories.flatMap((cat) =>
    cat.items.slice(0, 2).map((item) => ({
      ...item,
      categoryTitle: cat.title,
    }))
  );

  const scrollByCard = (direction) => {
    const container = scrollRef.current;
    if (!container) return;
    const amount = Math.min(container.clientWidth * 0.78, 420) * direction;
    container.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <section className="section-padding bg-linen/70">
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="From Our Kitchen"
            title="Signature Dishes &amp; Regional Favorites"
            description="Cooked fresh in small batches—from crispy roasted belly and creamy Bicolano classics to coastal seafood and chilled Filipino desserts."
          />

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Scroll dishes left"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sand bg-cream text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Scroll dishes right"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sand bg-cream text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {signatureDishes.map((dish) => (
            <article
              key={dish.id}
              className="w-[230px] shrink-0 snap-start overflow-hidden rounded-2xl border border-sand bg-cream shadow-card sm:w-[330px]"
            >
              <Image image={dish.image} aspectClass="aspect-[4/3]" />
              <div className="space-y-2 p-4 sm:space-y-2.5 sm:p-5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge tone="neutral">{dish.categoryTitle}</Badge>
                  {dish.tags?.slice(0, 1).map((tag) => (
                    <Badge key={tag} tone="terracotta" className="hidden sm:inline-flex">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <h3 className="font-serif text-xl font-medium text-espresso sm:text-2xl">
                  {dish.name}
                </h3>
                <p className="hidden text-sm leading-relaxed text-mocha sm:block">
                  {dish.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center sm:justify-start">
          <Button to="/menu" variant="secondary">
            Explore Full Menu
          </Button>
        </div>
      </div>
    </section>
  );
}
