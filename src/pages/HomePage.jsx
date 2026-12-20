import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  MessageCircle,
  Package,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import {
  eventTypes,
  faqs,
  gallery,
  images,
  ownerInfo,
  packages,
  process,
  siteInfo,
  testimonials,
} from '../data/dummyData.js';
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
import CTASection from '../components/organisms/CTASection.jsx';

export default function HomePage() {
  const featuredPackages = packages.slice(0, 3);
  const previewGallery = gallery.slice(0, 6);
  const mobileQuickLinks = [
    { label: 'Order Menu', to: '/menu', icon: UtensilsCrossed },
    { label: 'Calendar', to: '/availability', icon: CalendarCheck },
    { label: 'Packages', to: '/packages', icon: Package },
    { label: 'Get Quote', to: '/contact', icon: MessageCircle },
  ];

  return (
    <>
      <SEO path="/" image={images.heroFeast} />
      <JsonLd path="/" faqItems={faqs} />

      <HeroSection />

      {/* Mobile App Quick Actions Strip */}
      <section className="border-b border-sand bg-cream py-4 sm:hidden" aria-label="Quick app actions">
        <div className="editorial-container">
          <div className="grid grid-cols-4 gap-2">
            {mobileQuickLinks.map((action) => {
              const IconComponent = action.icon;
              return (
                <Link
                  key={action.to}
                  to={action.to}
                  className="flex flex-col items-center gap-1.5 rounded-2xl border border-sand bg-linen/70 px-1.5 py-2.5 text-center transition-colors active:scale-95 hover:border-terracotta"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-terracotta/12 text-terracotta">
                    <IconComponent className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-semibold leading-tight text-espresso">
                    {action.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Event Types Strip */}
      <section id="occasions" className="py-6 sm:section-padding">
        <div className="editorial-container">
          <div className="flex items-end justify-between gap-4 sm:gap-6">
            <div className="sm:hidden">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                Occasions
              </span>
              <h2 className="mt-0.5 font-serif text-2xl font-medium text-espresso">
                Events We Cater
              </h2>
            </div>

            <Link
              to="/events"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-terracotta sm:hidden"
            >
              <span>See All</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <div className="hidden sm:block">
              <SectionHeading
                eyebrow="Occasions We Serve"
                title="Thoughtful spreads for every milestone"
                description="From intimate christening lunches to grand weddings and town fiestas, our setups adapt gracefully to your venue and guest count."
              />
            </div>

            <Button to="/events" variant="secondary" size="sm" className="hidden sm:inline-flex">
              All Event Types
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="-mx-4 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
            {eventTypes.map((event, idx) => (
              <div key={event.slug} className="w-[152px] shrink-0 snap-start sm:w-auto">
                <AnimatedReveal delay={idx * 0.05}>
                  <EventCard event={event} eager={idx < 3} compactMobile />
                </AnimatedReveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Dishes Slider */}
      <DishesSlider />

      {/* Mobile Compact Packages Banner */}
      <section className="py-5 sm:hidden">
        <div className="editorial-container">
          <Link
            to="/packages"
            className="flex items-center justify-between gap-4 rounded-2xl border border-sand bg-espresso px-4 py-4 text-cream shadow-card active:scale-[0.99]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-terracotta text-cream">
                <Package className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne">
                  Full Catering Setups
                </p>
                <p className="truncate font-serif text-lg font-medium text-cream">
                  Browse Buffet Packages
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-champagne" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Desktop Editorial Sections (hidden on mobile app home for clean UX) */}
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
