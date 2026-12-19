import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { formatPeso } from '../../utils/index.js';
import Image from '../atoms/Image.jsx';
import Badge from '../atoms/Badge.jsx';

export default function DishCard({ dish, quantity = 0, onQuantityChange, onInspect }) {
  const hasPrice = Number.isFinite(Number(dish.price)) && Number(dish.price) > 0;
  const interactive = typeof onQuantityChange === 'function';
  const inspectable = typeof onInspect === 'function';

  const handleCardKeyDown = (e) => {
    if (!inspectable) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onInspect(dish);
    }
  };

  return (
    <article
      role={inspectable ? 'button' : undefined}
      tabIndex={inspectable ? 0 : undefined}
      aria-label={inspectable ? `View ingredients and details for ${dish.name}` : undefined}
      onClick={inspectable ? () => onInspect(dish) : undefined}
      onKeyDown={inspectable ? handleCardKeyDown : undefined}
      className={`group relative flex flex-row items-start gap-3 overflow-hidden rounded-2xl border bg-cream p-3 shadow-card transition-all duration-300 hover:shadow-editorial sm:h-full sm:flex-col sm:items-stretch sm:gap-0 sm:p-0 ${
        inspectable ? 'cursor-pointer focus:outline-none focus:ring-2 focus:ring-terracotta/50' : ''
      } ${quantity > 0 ? 'border-terracotta/60 ring-1 ring-terracotta/25' : 'border-sand'}`}
    >
      <Image
        image={dish.image}
        sizes="(max-width: 640px) 110px, 400px"
        aspectClass="h-[5.5rem] w-[5.5rem] shrink-0 rounded-xl sm:h-auto sm:w-full sm:rounded-none sm:aspect-[4/3]"
        imgClassName="transition-transform duration-500 group-hover:scale-105"
      />

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 sm:p-5">
        <div className="space-y-1 sm:space-y-2.5">
          {dish.tags?.length > 0 ? (
            <div className="flex flex-wrap gap-1 sm:gap-1.5">
              {dish.tags.map((tag) => (
                <Badge
                  key={tag}
                  size="compact"
                  tone={
                    tag === 'Vegetarian'
                      ? 'sage'
                      : tag === 'Spicy'
                        ? 'terracotta'
                        : 'champagne'
                  }
                >
                  {tag}
                </Badge>
              ))}
            </div>
          ) : null}

          <h3 className="font-serif text-[17px] font-medium leading-snug text-espresso sm:text-2xl">
            {dish.name}
          </h3>

          <p className="hidden text-sm leading-relaxed text-mocha sm:block">
            {dish.description}
          </p>
        </div>

        {(hasPrice || interactive) && (
          <div className="flex flex-col items-start gap-2 pt-0.5 sm:flex-row sm:items-center sm:justify-between sm:border-t sm:border-sand/70 sm:pt-3.5">
            {hasPrice ? (
              <div className="flex w-full items-baseline gap-1 whitespace-nowrap leading-none sm:w-auto sm:min-w-0">
                <span className="font-serif text-[17px] font-semibold text-terracotta-dark sm:text-lg">
                  {formatPeso(dish.price)}
                </span>
                {dish.unit ? (
                  <span className="truncate text-[11px] text-muted">
                    / {dish.unit}
                  </span>
                ) : null}
              </div>
            ) : (
              <span className="hidden sm:inline" />
            )}

            {interactive ? (
              <div
                className="shrink-0"
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => e.stopPropagation()}
              >
                {quantity > 0 ? (
                  <div className="inline-flex shrink-0 items-center gap-1 rounded-full border border-terracotta/40 bg-terracotta/10 p-0.5">
                    <button
                      type="button"
                      onClick={() => onQuantityChange(dish, quantity - 1)}
                      aria-label={`Decrease quantity of ${dish.name}`}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-cream text-espresso shadow-sm transition-colors hover:bg-terracotta hover:text-cream"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span
                      className="min-w-[1.5rem] text-center text-xs font-semibold text-espresso"
                      aria-live="polite"
                    >
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onQuantityChange(dish, quantity + 1)}
                      aria-label={`Increase quantity of ${dish.name}`}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-terracotta text-cream shadow-sm transition-colors hover:bg-terracotta-dark"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onQuantityChange(dish, 1)}
                    aria-label={`Add ${dish.name} to order`}
                    className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-espresso/20 bg-linen/80 px-4 text-xs font-semibold text-espresso transition-colors hover:border-terracotta hover:bg-terracotta hover:text-cream active:scale-95"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add</span>
                  </button>
                )}
              </div>
            ) : null}
          </div>
        )}
      </div>
    </article>
  );
}
