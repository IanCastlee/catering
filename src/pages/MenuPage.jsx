import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Sparkles, X } from 'lucide-react';
import { menu, menuOrderConfig } from '../data/dummyData.js';
import SEO from '../components/atoms/SEO.jsx';
import JsonLd from '../components/atoms/JsonLd.jsx';
import SectionHeading from '../components/atoms/SectionHeading.jsx';
import DishCard from '../components/molecules/DishCard.jsx';
import AnimatedReveal from '../components/atoms/AnimatedReveal.jsx';
import CTASection from '../components/organisms/CTASection.jsx';
import MenuOrderSheet from '../components/organisms/MenuOrderSheet.jsx';
import DishDetailSheet from '../components/organisms/DishDetailSheet.jsx';

export default function MenuPage() {
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState(
    () => searchParams.get('category') || 'all'
  );
  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') || '');
  const [quantities, setQuantities] = useState({});
  const [inspectedDish, setInspectedDish] = useState(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    const paramQ = searchParams.get('q');
    if (paramCat) setActiveCategory(paramCat);
    if (paramQ !== null) setSearchQuery(paramQ);
  }, [searchParams]);

  const visibleCategories = useMemo(() => {
    const base =
      activeCategory === 'all'
        ? menu
        : menu.filter((cat) => cat.slug === activeCategory);
    const q = searchQuery.trim().toLowerCase();
    if (!q) return base;

    return base
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (dish) =>
            dish.name.toLowerCase().includes(q) ||
            dish.description.toLowerCase().includes(q) ||
            (dish.tags || []).some((t) => t.toLowerCase().includes(q))
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [activeCategory, searchQuery]);

  const allDishesMap = useMemo(() => {
    const map = new Map();
    for (const cat of menu) {
      for (const dish of cat.items) {
        map.set(dish.id, dish);
      }
    }
    return map;
  }, []);

  const selectedItems = useMemo(
    () =>
      Object.entries(quantities)
        .filter(([, qty]) => qty > 0)
        .map(([id, quantity]) => ({
          dish: allDishesMap.get(id),
          quantity,
        }))
        .filter((entry) => Boolean(entry.dish)),
    [quantities, allDishesMap]
  );

  const handleQuantityChange = (dish, nextQty) => {
    const clamped = Math.max(0, Math.min(99, nextQty));
    setQuantities((prev) => {
      if (clamped === 0) {
        const copy = { ...prev };
        delete copy[dish.id];
        return copy;
      }
      return { ...prev, [dish.id]: clamped };
    });
  };

  return (
    <>
      <SEO path="/menu" />
      <JsonLd
        path="/menu"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Menu', path: '/menu' },
        ]}
      />

      <section className="border-b border-sand bg-linen/60 py-6 sm:py-16 lg:py-20">
        <div className="editorial-container">
          <div className="space-y-3 sm:hidden">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                Categories
              </span>
              <h1 className="mt-0.5 font-serif text-3xl font-medium text-espresso">
                Our Catering Menu
              </h1>
            </div>

            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dish or ingredient..."
                aria-label="Search menu dishes"
                className="w-full rounded-full border border-espresso/20 bg-cream py-2 pl-9 pr-9 text-sm text-espresso placeholder:text-muted focus:border-[#1F3B2D] focus:outline-none"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear menu search"
                  className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-linen text-espresso"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>
          </div>

          <div className="hidden sm:block">
            <SectionHeading
              as="h1"
              eyebrow="Culinary Repertoire"
              title="Our Catering Menu"
              description="Select dishes and quantities below to build your custom order list, add your occasion and Google Maps venue, and send directly via Messenger."
            />

            <div className="mt-6 inline-flex items-start gap-3 rounded-2xl border border-champagne/40 bg-cream px-5 py-4 text-sm text-mocha shadow-sm">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
              <p>
                <strong className="font-semibold text-espresso">
                  Customizable tray orders:
                </strong>{' '}
                {menuOrderConfig.priceDisclaimer}
              </p>
            </div>
          </div>

          <div
            className="mt-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-8 sm:flex-wrap sm:overflow-visible sm:pb-0"
            role="tablist"
            aria-label="Filter menu categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors sm:px-4 sm:py-2 sm:text-xs sm:font-medium sm:normal-case sm:tracking-wide ${
                activeCategory === 'all'
                  ? 'border-[#1F3B2D] bg-[#1F3B2D] text-cream sm:border-espresso sm:bg-espresso'
                  : 'border-espresso/25 bg-cream text-espresso sm:border-sand sm:text-mocha sm:hover:border-terracotta sm:hover:text-espresso'
              }`}
            >
              All
            </button>
            {menu.map((category) => {
              const isSelected = activeCategory === category.slug;
              return (
                <button
                  key={category.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.slug)}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors sm:px-4 sm:py-2 sm:text-xs sm:font-medium sm:normal-case sm:tracking-wide ${
                    isSelected
                      ? 'border-[#1F3B2D] bg-[#1F3B2D] text-cream sm:border-espresso sm:bg-espresso'
                      : 'border-espresso/25 bg-cream text-espresso sm:border-sand sm:text-mocha sm:hover:border-terracotta sm:hover:text-espresso'
                  }`}
                >
                  {category.title}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-16 lg:py-24">
        <div className="editorial-container space-y-8 sm:space-y-16">
          {visibleCategories.length === 0 ? (
            <div className="rounded-2xl border border-sand bg-linen/70 p-6 text-center">
              <p className="text-sm font-medium text-mocha">
                No menu dishes matched &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="mt-2 text-xs font-semibold text-[#1F3B2D] underline underline-offset-4"
              >
                Reset filters &amp; show all dishes
              </button>
            </div>
          ) : null}

          {visibleCategories.map((category) => (
            <div key={category.slug} id={category.slug} className="space-y-3.5 sm:space-y-6">
              <div className="flex items-baseline justify-between border-b border-sand pb-2.5 sm:block sm:pb-4">
                <h2 className="font-serif text-2xl font-medium text-espresso sm:text-3xl">
                  {category.title}
                </h2>
                <span className="text-xs text-muted sm:hidden">
                  {category.items.length} items
                </span>
                <p className="mt-1 hidden text-sm text-mocha sm:block">
                  {category.description}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {category.items.map((dish, idx) => (
                  <AnimatedReveal key={dish.id} delay={idx * 0.04}>
                    <DishCard
                      dish={dish}
                      quantity={quantities[dish.id] || 0}
                      onQuantityChange={handleQuantityChange}
                      onInspect={(selected) =>
                        setInspectedDish({ ...selected, categoryTitle: category.title })
                      }
                    />
                  </AnimatedReveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection
        eyebrow="Custom Menu Pairing"
        title="Want to mix and match dishes for your celebration?"
        description="Tell us your favorite dishes from the menu above and we will build a tailored package quote for your guest count."
      />

      <DishDetailSheet
        dish={inspectedDish}
        quantity={inspectedDish ? quantities[inspectedDish.id] || 0 : 0}
        onQuantityChange={handleQuantityChange}
        onClose={() => setInspectedDish(null)}
      />

      <MenuOrderSheet
        selectedItems={selectedItems}
        onQuantityChange={handleQuantityChange}
        onClearOrder={() => setQuantities({})}
      />
    </>
  );
}
