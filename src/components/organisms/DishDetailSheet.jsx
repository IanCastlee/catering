import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Minus, Plus, Sparkles, Utensils, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { formatPeso } from '../../utils/index.js';
import Badge from '../atoms/Badge.jsx';
import Image from '../atoms/Image.jsx';

export default function DishDetailSheet({
  dish,
  quantity = 0,
  onQuantityChange,
  orderMenuTo = '/menu',
  onClose,
}) {
  useEffect(() => {
    if (!dish) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dish, onClose]);

  const hasPrice = dish && Number.isFinite(Number(dish.price)) && Number(dish.price) > 0;
  const ingredients = dish?.ingredients || [];

  return (
    <AnimatePresence>
      {dish ? (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[70] bg-espresso/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${dish.name} ingredients and details`}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            className="fixed inset-x-0 bottom-0 z-[75] mx-auto flex max-h-[88vh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl border border-sand bg-cream shadow-2xl sm:bottom-6 sm:rounded-3xl"
          >
            {/* Top Image + Close Button */}
            <div className="relative shrink-0">
              <Image image={dish.image} aspectClass="aspect-[16/9]" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-espresso/50 to-transparent"
              />
              <div className="absolute inset-x-0 top-2 flex justify-center sm:hidden" aria-hidden="true">
                <span className="h-1 w-12 rounded-full bg-cream/80" />
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dish details"
                className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-espresso/75 text-cream backdrop-blur-sm transition-colors hover:bg-terracotta"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {dish.categoryTitle ? (
                    <Badge tone="neutral">{dish.categoryTitle}</Badge>
                  ) : null}
                  {dish.tags?.map((tag) => (
                    <Badge
                      key={tag}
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

                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-serif text-3xl font-medium leading-tight text-espresso">
                    {dish.name}
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-mocha">{dish.description}</p>
              </div>

              {/* Ingredients Section */}
              <div className="rounded-2xl border border-sand bg-linen/55 p-4 sm:p-5">
                <div className="flex items-center gap-2 border-b border-sand pb-2.5">
                  <Utensils className="h-4 w-4 text-terracotta" aria-hidden="true" />
                  <h3 className="font-serif text-xl font-medium text-espresso">
                    Main Ingredients
                  </h3>
                </div>

                {ingredients.length > 0 ? (
                  <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {ingredients.map((ing) => (
                      <li
                        key={ing}
                        className="flex items-start gap-2 text-sm text-espresso"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-mocha">
                    Freshly prepared in small batches. Ask us for specific allergen details.
                  </p>
                )}

                <div className="mt-4 flex items-start gap-2 border-t border-sand/80 pt-3 text-xs text-mocha">
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
                  <span>
                    Have food allergies or spice preferences? Let us know when you send your order
                    and we can adjust ingredients where possible.
                  </span>
                </div>
              </div>
            </div>

            {/* Sticky Bottom Bar */}
            <div className="flex items-center justify-between gap-4 border-t border-sand bg-cream px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3.5 sm:px-6 sm:pb-4">
              {hasPrice ? (
                <div className="min-w-0 leading-tight">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted">
                    Estimated Rate
                  </span>
                  <span className="whitespace-nowrap font-serif text-xl font-semibold text-terracotta-dark">
                    {formatPeso(dish.price)}
                  </span>
                  {dish.unit ? (
                    <span className="ml-1 whitespace-nowrap text-xs text-muted">
                      / {dish.unit}
                    </span>
                  ) : null}
                </div>
              ) : (
                <span />
              )}

              {typeof onQuantityChange === 'function' ? (
                quantity > 0 ? (
                  <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-terracotta/40 bg-terracotta/10 p-1">
                    <button
                      type="button"
                      onClick={() => onQuantityChange(dish, quantity - 1)}
                      aria-label={`Decrease quantity of ${dish.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-espresso shadow-sm hover:bg-terracotta hover:text-cream"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-[2rem] text-center text-sm font-semibold text-espresso">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onQuantityChange(dish, quantity + 1)}
                      aria-label={`Increase quantity of ${dish.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-terracotta text-cream shadow-sm hover:bg-terracotta-dark"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onQuantityChange(dish, 1)}
                    className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-terracotta px-5 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-terracotta-dark active:scale-95"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Add to Order</span>
                  </button>
                )
              ) : (
                <Link
                  to={orderMenuTo}
                  onClick={onClose}
                  className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-[#1F3B2D] px-5 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-espresso active:scale-95"
                >
                  <span>Order in Menu</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
