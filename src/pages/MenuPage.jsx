import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { menu } from '../data/dummyData.js';
import SEO from '../components/atoms/SEO.jsx';
import JsonLd from '../components/atoms/JsonLd.jsx';
import SectionHeading from '../components/atoms/SectionHeading.jsx';
import DishCard from '../components/molecules/DishCard.jsx';
import AnimatedReveal from '../components/atoms/AnimatedReveal.jsx';
import CTASection from '../components/organisms/CTASection.jsx';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleCategories =
    activeCategory === 'all'
      ? menu
      : menu.filter((cat) => cat.slug === activeCategory);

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

      <section className="border-b border-sand bg-linen/60 py-14 sm:py-20">
        <div className="editorial-container">
          <SectionHeading
            as="h1"
            eyebrow="Culinary Repertoire"
            title="Our Catering Menu"
            description="A curated selection of Bicolano specialties, festive roasts, coastal seafood, comforting pasta, and Filipino desserts."
          />

          <div className="mt-6 inline-flex items-start gap-3 rounded-2xl border border-champagne/40 bg-cream px-5 py-4 text-sm text-mocha shadow-sm">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
            <p>
              <strong className="font-semibold text-espresso">Menus are fully customizable:</strong>{' '}
              Adjust spice levels on Bicolano dishes, swap proteins, or request vegetarian-friendly
              and kid-friendly options when you inquire.
            </p>
          </div>

          <div
            className="mt-8 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter menu categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                activeCategory === 'all'
                  ? 'bg-espresso text-cream'
                  : 'border border-sand bg-cream text-mocha hover:border-terracotta hover:text-espresso'
              }`}
            >
              All Categories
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
                  className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                    isSelected
                      ? 'bg-espresso text-cream'
                      : 'border border-sand bg-cream text-mocha hover:border-terracotta hover:text-espresso'
                  }`}
                >
                  {category.title}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="editorial-container space-y-16">
          {visibleCategories.map((category) => (
            <div key={category.slug} id={category.slug} className="space-y-6">
              <div className="border-b border-sand pb-4">
                <h2 className="font-serif text-3xl font-medium text-espresso">
                  {category.title}
                </h2>
                <p className="mt-1 text-sm text-mocha">{category.description}</p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {category.items.map((dish, idx) => (
                  <AnimatedReveal key={dish.id} delay={idx * 0.04}>
                    <DishCard dish={dish} />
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
    </>
  );
}
