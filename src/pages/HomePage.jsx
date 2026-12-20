import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, MapPin, Search, Sparkles, X } from 'lucide-react';
import {
  eventTypes,
  faqs,
  gallery,
  images,
  locationInfo,
  menu,
  ownerInfo,
  packages,
  process,
  siteInfo,
  testimonials,
} from '../data/dummyData.js';
import { formatPeso } from '../utils/index.js';
import SEO from '../components/atoms/SEO.jsx';
import JsonLd from '../components/atoms/JsonLd.jsx';
import Image from '../components/atoms/Image.jsx';
import Button from '../components/atoms/Button.jsx';
import Badge from '../components/atoms/Badge.jsx';
import SectionHeading from '../components/atoms/SectionHeading.jsx';
import AnimatedReveal from '../components/atoms/AnimatedReveal.jsx';
import EventCard from '../components/molecules/EventCard.jsx';
import PackageCard from '../components/molecules/PackageCard.jsx';
import FAQItem from '../components/molecules/FAQItem.jsx';
import TestimonialCard from '../components/molecules/TestimonialCard.jsx';
import HeroSection from '../components/organisms/HeroSection.jsx';
import DishesSlider from '../components/organisms/DishesSlider.jsx';
import DishDetailSheet from '../components/organisms/DishDetailSheet.jsx';
import CTASection from '../components/organisms/CTASection.jsx';

export default function HomePage() {
  const navigate = useNavigate();
  const [mobileQuery, setMobileQuery] = useState('');
  const [mobileCategory, setMobileCategory] = useState('all');
  const [inspectedDish, setInspectedDish] = useState(null);

  const featuredPackages = packages.slice(0, 3);
  const previewGallery = gallery.slice(0, 6);

  const mobileAllDishes = useMemo(
    () =>
      menu.flatMap((cat) =>
        cat.items.map((item) => ({
          ...item,
          categorySlug: cat.slug,
          categoryTitle: cat.title,
        }))
      ),
    []
  );

  const mobileCategoryTabs = useMemo(() => menu.slice(0, 6), []);

  const filteredMobileDishes = useMemo(() => {
    const q = mobileQuery.trim().toLowerCase();
    let list = mobileAllDishes;

    if (mobileCategory !== 'all') {
      list = list.filter((dish) => dish.categorySlug === mobileCategory);
    }

    if (q) {
      list = list.filter(
        (dish) =>
          dish.name.toLowerCase().includes(q) ||
          dish.categoryTitle.toLowerCase().includes(q) ||
          (dish.tags || []).some((t) => t.toLowerCase().includes(q))
      );
      return list.slice(0, 8);
    }

    if (mobileCategory === 'all') {
      return menu.slice(0, 4).flatMap((cat) =>
        cat.items.slice(0, 1).map((item) => ({
          ...item,
          categorySlug: cat.slug,
          categoryTitle: cat.title,
        }))
      );
    }

    return list.slice(0, 6);
  }, [mobileAllDishes, mobileCategory, mobileQuery]);

  const handleMobileSearchSubmit = (e) => {
    e.preventDefault();
    const q = mobileQuery.trim();
    if (q) {
      navigate(`/menu?q=${encodeURIComponent(q)}`);
    } else {
      navigate('/menu');
    }
  };

  return (
    <>
      <SEO path="/" image={images.heroFeast} />
      <JsonLd path="/" faqItems={faqs} />

      {/* Mobile App View (inspired by clean botanical storefront UI) */}
      <div className="bg-cream sm:hidden">
        {/* Deep Botanical Green Rounded App Header + Search */}
        <section className="relative overflow-hidden rounded-b-[1.75rem] bg-[#1F3B2D] pb-6 pt-20 text-cream shadow-editorial">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-6 h-44 w-44 rounded-full bg-[#2C5240]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 top-16 h-24 w-24 rounded-full bg-[#E9B8B4]/35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 bottom-0 h-32 w-32 rounded-full bg-[#2A4C3B]/80"
          />

          <div className="editorial-container relative z-10 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="inline-flex items-center gap-1 text-[11px] font-medium text-[#E9D7B8]">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  <span>{locationInfo.province} &amp; {locationInfo.region}</span>
                </p>
                <h1 className="mt-0.5 font-serif text-[2rem] font-medium leading-none tracking-tight text-cream">
                  Explore Menu
                </h1>
              </div>
            </div>

            <form onSubmit={handleMobileSearchSubmit} className="relative">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={mobileQuery}
                onChange={(e) => setMobileQuery(e.target.value)}
                placeholder="Search dishes, pasta, seafood..."
                aria-label="Search catering dishes"
                className="w-full rounded-full border border-cream/30 bg-cream py-2.5 pl-10 pr-10 text-sm text-espresso placeholder:text-muted focus:border-champagne focus:outline-none"
              />
              {mobileQuery ? (
                <button
                  type="button"
                  onClick={() => setMobileQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-linen text-espresso"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </form>
          </div>
        </section>

        {/* Featured Promo Card (Blush editorial card + START button) */}
        <section className="pt-5">
          <div className="editorial-container space-y-2.5">
            <h2 className="font-serif text-xl font-semibold text-espresso">Featured</h2>

            <div className="relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-espresso/20 bg-[#F3DDD8] p-4">
              <div className="min-w-0 flex-1 space-y-2.5">
                <p className="font-serif text-[19px] font-medium italic leading-snug text-espresso">
                  Build your own catering spread
                </p>

                <div className="space-y-1 text-[11px] font-medium text-espresso/85">
                  <p className="flex items-center gap-1.5">
                    <Check className="h-3 w-3 shrink-0 text-[#1F3B2D]" aria-hidden="true" />
                    <span>Custom trays &amp; buffet</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Check className="h-3 w-3 shrink-0 text-[#1F3B2D]" aria-hidden="true" />
                    <span>Freshly cooked to order</span>
                  </p>
                </div>

                <Link
                  to="/menu"
                  className="inline-flex items-center justify-center rounded-md border-[1.5px] border-espresso bg-cream px-5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-espresso shadow-[2px_2px_0_#2C221E] transition-transform active:translate-x-[1px] active:translate-y-[1px]"
                >
                  START
                </Link>
              </div>

              <div className="h-28 w-24 shrink-0 overflow-hidden rounded-xl border border-espresso/15 bg-cream shadow-sm">
                <Image
                  image={images.heroFeast}
                  eager
                  sizes="110px"
                  aspectClass="h-full w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Signature Dishes 2-Column Grid + Category Pills */}
        <section className="pt-6">
          <div className="editorial-container space-y-3">
            <div className="flex items-baseline justify-between">
              <h2 className="font-serif text-xl font-semibold text-espresso">
                {mobileQuery.trim() ? 'Search Results' : 'Popular Dishes'}
              </h2>
              <Link
                to="/menu"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F3B2D]"
              >
                <span>See all</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Category Filter Pills */}
            <div
              className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              role="tablist"
              aria-label="Filter popular dishes"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mobileCategory === 'all'}
                onClick={() => setMobileCategory('all')}
                className={`shrink-0 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] transition-colors ${
                  mobileCategory === 'all'
                    ? 'border-[#1F3B2D] bg-[#1F3B2D] text-cream'
                    : 'border-espresso/25 bg-cream text-espresso'
                }`}
              >
                ALL
              </button>
              {mobileCategoryTabs.map((cat) => {
                const active = mobileCategory === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMobileCategory(cat.slug)}
                    className={`shrink-0 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] transition-colors ${
                      active
                        ? 'border-[#1F3B2D] bg-[#1F3B2D] text-cream'
                        : 'border-espresso/25 bg-cream text-espresso'
                    }`}
                  >
                    {cat.title}
                  </button>
                );
              })}
            </div>

            {filteredMobileDishes.length > 0 ? (
              <div className="grid grid-cols-2 gap-3">
                {filteredMobileDishes.map((dish, idx) => (
                  <button
                    key={dish.id}
                    type="button"
                    onClick={() => setInspectedDish(dish)}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-espresso/15 bg-white/95 p-2.5 text-left shadow-sm transition-transform active:scale-[0.98]"
                  >
                    <Image
                      image={dish.image}
                      eager={idx < 4}
                      sizes="45vw"
                      aspectClass="aspect-square w-full rounded-xl"
                      imgClassName="transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="mt-2 flex flex-1 flex-col justify-between gap-2">
                      <h3 className="line-clamp-1 font-serif text-[15px] font-semibold leading-tight text-espresso">
                        {dish.name}
                      </h3>
                      <div className="flex items-center justify-between gap-1.5">
                        {Number.isFinite(Number(dish.price)) && Number(dish.price) > 0 ? (
                          <span className="inline-flex items-center rounded-full border border-espresso/25 px-2.5 py-0.5 text-[11px] font-semibold text-espresso">
                            {formatPeso(dish.price)}
                          </span>
                        ) : (
                          <span />
                        )}
                        <span
                          aria-hidden="true"
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-espresso/20 bg-linen text-espresso"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-sand bg-linen/70 p-5 text-center">
                <p className="text-xs font-medium text-mocha">
                  No dishes matched &ldquo;{mobileQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setMobileQuery('');
                    setMobileCategory('all');
                  }}
                  className="mt-2 text-xs font-semibold text-[#1F3B2D] underline underline-offset-4"
                >
                  Show all dishes
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Occasions 3-Column Grid (zero scroll trap, fits cleanly in 2 rows) */}
        <section id="occasions-mobile" className="pb-4 pt-6">
          <div className="editorial-container space-y-3">
            <div className="flex items-baseline justify-between">
              <h2 className="font-serif text-xl font-semibold text-espresso">
                Occasions We Serve
              </h2>
              <Link
                to="/events"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F3B2D]"
              >
                <span>All events</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {eventTypes.map((event, idx) => (
                <Link
                  key={event.slug}
                  to={`/events/${event.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-espresso/15 bg-white/95 p-2 text-center shadow-sm transition-transform active:scale-95"
                >
                  <Image
                    image={event.image}
                    eager={idx < 3}
                    sizes="30vw"
                    aspectClass="aspect-square w-full rounded-xl"
                    imgClassName="transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="mt-1.5 line-clamp-1 text-[11px] font-semibold text-espresso">
                    {event.shortTitle || event.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <DishDetailSheet
          dish={inspectedDish}
          orderMenuTo={
            inspectedDish?.categorySlug
              ? `/menu?category=${inspectedDish.categorySlug}`
              : '/menu'
          }
          onClose={() => setInspectedDish(null)}
        />
      </div>

      {/* Desktop / Tablet Full Editorial Experience */}
      <HeroSection />

      {/* Event Types Strip (Desktop / Tablet) */}
      <section id="occasions" className="hidden section-padding sm:block">
        <div className="editorial-container">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Occasions We Serve"
              title="Thoughtful spreads for every milestone"
              description="From intimate christening lunches to grand weddings and town fiestas, our setups adapt gracefully to your venue and guest count."
            />

            <Button to="/events" variant="secondary" size="sm">
              All Event Types
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {eventTypes.map((event, idx) => (
              <AnimatedReveal key={event.slug} delay={idx * 0.05}>
                <EventCard event={event} eager={idx < 3} />
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Dishes Slider (Desktop / Tablet) */}
      <div className="hidden sm:block">
        <DishesSlider />
      </div>

      {/* Desktop Editorial Sections */}
      <div className="hidden sm:block">

      {/* Packages Preview */}
      <section className="section-padding">
        <div className="editorial-container">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Catering Packages"
              title="Tailored menus, transparent inclusions"
              description="Every celebration differs in guest count, dish choices, and venue setup. Explore our starting packages and request a personalized quote."
            />

            <Button to="/packages" variant="secondary" size="sm">
              View All Packages
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-10 grid gap-7 lg:grid-cols-3">
            {featuredPackages.map((pkg, idx) => (
              <AnimatedReveal key={pkg.slug} delay={idx * 0.06} className="h-full">
                <PackageCard pkg={pkg} />
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-linen/70">
        <div className="editorial-container">
          <SectionHeading
            eyebrow="How It Works"
            title="Calm, unhurried coordination from inquiry to cleanup"
            align="center"
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((item, idx) => (
              <AnimatedReveal key={item.slug} delay={idx * 0.05}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-sand bg-cream p-6 shadow-card">
                  <div className="space-y-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-terracotta/10 font-serif text-xl font-semibold text-terracotta">
                      0{item.step}
                    </span>
                    <h3 className="font-serif text-2xl font-medium text-espresso">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-mocha">{item.description}</p>
                  </div>
                </div>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      {/* About the Caterer */}
      <section className="section-padding">
        <div className="editorial-container">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <AnimatedReveal className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-8 overflow-hidden rounded-3xl shadow-editorial">
                  <Image image={images.aboutKitchen} aspectClass="aspect-[4/5]" />
                </div>
                <div className="col-span-4 mt-10 overflow-hidden rounded-3xl shadow-card">
                  <Image image={ownerInfo.photo} aspectClass="aspect-[3/4]" />
                </div>
              </div>
            </AnimatedReveal>

            <AnimatedReveal delay={0.08} className="space-y-6 lg:col-span-6">
              <SectionHeading
                eyebrow={`About ${siteInfo.name}`}
                title="Rooted in Bicolano hospitality and honest kitchen craft"
                description={ownerInfo.shortStory}
              />

              <div className="rounded-2xl border border-sand bg-linen/60 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{ownerInfo.role}</span>
                </div>
                <p className="mt-1 font-serif text-xl font-medium text-espresso">
                  {ownerInfo.name}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button to="/about" variant="secondary">
                  Our Story &amp; Team
                </Button>
                <Button to="/contact" variant="primary">
                  Book a Consultation
                </Button>
              </div>
            </AnimatedReveal>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="section-padding bg-linen/70">
        <div className="editorial-container">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Visual Tasting"
              title="Buffet spreads &amp; table settings"
              description="Warm neutral linens, crisp garnishes, and abundant Filipino dishes styled for effortless serving."
            />
            <Button to="/gallery" variant="secondary" size="sm">
              Open Full Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {previewGallery.map((item, idx) => (
              <AnimatedReveal key={item.slug} delay={idx * 0.04}>
                <Link
                  to="/gallery"
                  className="group block overflow-hidden rounded-2xl border border-sand bg-cream shadow-card"
                >
                  <Image
                    image={item.image}
                    aspectClass="aspect-[4/3]"
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="flex items-center justify-between gap-2 p-4">
                    <span className="font-serif text-lg font-medium text-espresso">
                      {item.title}
                    </span>
                    <Badge tone="neutral">{item.category}</Badge>
                  </div>
                </Link>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials (Placeholders) */}
      <section className="section-padding">
        <div className="editorial-container">
          <SectionHeading
            eyebrow="Host Notes (Sample Placeholders)"
            title="Kind words around the table"
            description="Sample review placeholders illustrating how verified client feedback will appear once provided."
            align="center"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((item, idx) => (
              <AnimatedReveal key={item.id} delay={idx * 0.06}>
                <TestimonialCard item={item} />
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-linen/70">
        <div className="editorial-container">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Common Questions"
                title="Planning your Sorsogon catering inquiry"
                description="Everything hosts usually ask about booking timelines, menu customization, and out-of-town service across Bicol."
              />
            </div>
            <div className="lg:col-span-7">
              <div className="border-t border-sand">
                {faqs.map((item, idx) => (
                  <FAQItem key={item.question} item={item} defaultOpen={idx === 0} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      </div>

      <div className="hidden sm:block">
        <CTASection />
      </div>
    </>
  );
}
