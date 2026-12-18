import React from 'react';
import { Eye, Minus, Plus } from 'lucide-react';
import { formatPeso } from '../../utils/index.js';
import Image from '../atoms/Image.jsx';
import Badge from '../atoms/Badge.jsx';

export default function DishCard({ dish, quantity = 0, onQuantityChange, onInspect }) {
  const hasPrice = Number.isFinite(Number(dish.price)) && Number(dish.price) > 0;
  const interactive = typeof onQuantityChange === 'function';
  const inspectable = typeof onInspect === 'function';

  return (
    <article
      className={`group relative flex flex-row items-center gap-3.5 overflow-hidden rounded-2xl border bg-cream p-2.5 shadow-card transition-all duration-300 hover:shadow-editorial sm:h-full sm:flex-col sm:items-stretch sm:gap-0 sm:p-0 ${
        quantity > 0 ? 'border-terracotta/60 ring-1 ring-terracotta/25' : 'border-sand'
      }`}
    >
      {inspectable ? (
        <button
          type="button"
          onClick={() => onInspect(dish)}
          aria-label={`View ingredients and details for ${dish.name}`}
          className="absolute right-2.5 top-2.5 z-10 inline-flex h-7 items-center gap-1 rounded-full border border-sand bg-cream/95 px-2.5 text-[11px] font-medium text-espresso shadow-sm backdrop-blur-sm transition-colors hover:border-terracotta hover:text-terracotta sm:right-3 sm:top-3"
        >
          <Eye className="h-3 w-3 text-terracotta" aria-hidden="true" />
          <span>View</span>
        </button>
      ) : null}

      <Image
        image={dish.image}
        aspectClass="h-24 w-24 shrink-0 rounded-xl sm:h-auto sm:w-full sm:rounded-none sm:aspect-[4/3]"
        imgClassName="transition-transform duration-700 group-hover:scale-105"
      />

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 py-0.5 pr-1 sm:p-5">
        <div className={`space-y-1.5 sm:space-y-2.5 ${inspectable ? 'pr-16 sm:pr-0' : ''}`}>
          {dish.tags?.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {dish.tags.map((tag) => (
                <Badge
                  key={tag}
                  tone={
                    tag === 'Vegetarian'
                      ? 'sage'
                      : tag === 'Spicy'
                        ? 'terracotta'
                        : 'champagne'
                  }
                  className="px-2 py-0.5 text-[10px] sm:px-3 sm:py-1 sm:text-xs"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          ) : null}

          <h3 className="font-serif text-lg font-medium leading-snug text-espresso sm:text-2xl">
            {dish.name}
          </h3>

          <p className="hidden text-sm leading-relaxed text-mocha sm:block">
            {dish.description}
          </p>
        </div>

        {(hasPrice || interactive) && (
          <div className="flex items-center justify-between gap-2 pt-1 sm:border-t sm:border-sand/70 sm:pt-3.5">
            {hasPrice ? (
              <div className="min-w-0 leading-tight">
                <span className="whitespace-nowrap font-serif text-base font-semibold text-terracotta-dark sm:text-lg">
                  {formatPeso(dish.price)}
                </span>
                {dish.unit ? (
                  <span className="block whitespace-nowrap text-[10px] text-muted sm:ml-1 sm:inline sm:text-[11px]">
                    / {dish.unit}
                  </span>
                ) : null}
              </div>
            ) : (
              <span />
            )}

            {interactive ? (
              quantity > 0 ? (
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
                  className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-espresso/20 bg-linen/80 px-3 text-xs font-semibold text-espresso transition-colors hover:border-terracotta hover:bg-terracotta hover:text-cream active:scale-95"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add</span>
                </button>
              )
            ) : null}
          </div>
        )}
      </div>
    </article>
  );
}
