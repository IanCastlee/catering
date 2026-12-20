import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { menu } from '../../data/dummyData.js';
import { formatPeso } from '../../utils/index.js';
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
    <section className="bg-linen/70 py-6 sm:section-padding">
      <div className="editorial-container">
        <div className="flex items-end justify-between gap-4 sm:flex-row sm:gap-6">
          <div className="sm:hidden">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta">
              From Our Kitchen
            </span>
            <h2 className="mt-0.5 font-serif text-2xl font-medium text-espresso">
              Signature Dishes
            </h2>
          </div>

          <Link
            to="/menu"
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-terracotta sm:hidden"
          >
            <span>See Menu</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <div className="hidden sm:block">
            <SectionHeading
              eyebrow="From Our Kitchen"
              title="Signature Dishes &amp; Regional Favorites"
              description="Cooked fresh in small batches—from crispy roasted belly and creamy Bicolano classics to coastal seafood and chilled Filipino desserts."
            />
          </div>

          <div className="hidden items-center gap-3 sm:flex">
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
          className="-mx-4 mt-3.5 flex snap-x snap-mandatory gap-3 overflow-x-auto overflow-y-hidden touch-pan-x px-4 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mt-10 sm:gap-6 sm:px-0 sm:py-0 sm:pb-4"
        >
          {signatureDishes.map((dish) => (
            <Link
              key={dish.id}
              to="/menu"
              className="group w-[148px] shrink-0 snap-start overflow-hidden rounded-2xl border border-sand bg-cream shadow-card transition-transform active:scale-[0.98] sm:w-[330px]"
            >
              <Image
                image={dish.image}
                sizes="(max-width: 640px) 150px, 330px"
                aspectClass="aspect-[4/3]"
                imgClassName="transition-transform duration-500 group-hover:scale-105"
              />
              <div className="space-y-1 p-2.5 sm:space-y-2.5 sm:p-5">
                <div className="hidden flex-wrap items-center gap-1.5 sm:flex">
                  <Badge tone="neutral" size="compact">
                    {dish.categoryTitle}
                  </Badge>
                  {dish.tags?.slice(0, 1).map((tag) => (
                    <Badge key={tag} tone="terracotta" size="compact">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <h3 className="line-clamp-1 font-serif text-[15px] font-medium leading-snug text-espresso sm:line-clamp-none sm:text-2xl">
                  {dish.name}
                </h3>
                {Number.isFinite(Number(dish.price)) && Number(dish.price) > 0 ? (
                  <p className="text-xs font-semibold text-terracotta-dark sm:hidden">
                    {formatPeso(dish.price)}
                  </p>
                ) : null}
                <p className="hidden text-sm leading-relaxed text-mocha sm:block">
                  {dish.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 hidden justify-start sm:flex">
          <Button to="/menu" variant="secondary">
            Explore Full Menu
          </Button>
        </div>
      </div>
    </section>
  );
}
