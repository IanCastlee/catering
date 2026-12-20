import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import {
  eventTypes,
  gallery,
  locationInfo,
  menu,
  packages,
  siteInfo,
} from '../../data/dummyData.js';
import Button from '../atoms/Button.jsx';
import Image from '../atoms/Image.jsx';
import EventMarquee from '../molecules/EventMarquee.jsx';

export default function HeroSection({
  site = siteInfo,
  location = locationInfo,
  events = eventTypes,
  packageList = packages,
  galleryList = gallery,
  menuList = menu,
}) {
  const sectionRef = useRef(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [enableParallax, setEnableParallax] = useState(false);

  const featuredDish = menuList[1]?.items?.[0];
  const heroSlides = [
    galleryList[1]
      ? {
          image: galleryList[1].image,
          eyebrow: galleryList[1].category,
          title: galleryList[1].title,
        }
      : null,
    events[0]
      ? {
          image: events[0].image,
          eyebrow: events[0].shortTitle,
          title: events[0].title,
        }
      : null,
    featuredDish
      ? {
          image: featuredDish.image,
          eyebrow: menuList[1].title,
          title: featuredDish.name,
        }
      : null,
  ].filter(Boolean);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setEnableParallax(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  const activeSlide = heroSlides[slideIndex];
  const spotlightPackage = packageList[1] || packageList[0];

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[38svh] w-full flex-col justify-between overflow-hidden bg-espresso pt-16 text-cream sm:min-h-[100svh] sm:pt-28"
    >
      {/* Parallax & Slow Ken Burns Background */}
      <motion.div
        style={enableParallax ? { y: bgParallaxY } : undefined}
        className="pointer-events-none absolute inset-0 -top-10 -bottom-10"
      >
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={activeSlide.image.src}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1.01 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.15, ease: 'easeInOut' },
              scale: { duration: 6.5, ease: 'easeOut' },
            }}
            className="absolute inset-0"
          >
            <Image
              image={activeSlide.image}
              eager={slideIndex === 0}
              preload={slideIndex === 0}
              className="h-full w-full"
              imgClassName="h-full w-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Rich multi-layer editorial scrim for crisp contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/70 to-espresso/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-espresso/95 via-espresso/20 to-espresso/60"
        />
        <div
          aria-hidden="true"
          className="absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-terracotta/20 blur-3xl"
        />
      </motion.div>

      {/* Main Split Editorial Content */}
      <motion.div
        style={enableParallax ? { y: contentParallaxY } : undefined}
        className="editorial-container relative z-10 my-auto grid items-center gap-6 py-5 sm:gap-10 sm:py-8 lg:grid-cols-12 lg:gap-12"
      >
        <div className="space-y-4 sm:space-y-6 lg:col-span-7">
          {/* Location badge with subtle live pulse */}
          <motion.div
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-cream/25 bg-espresso/55 px-3 py-1 text-[11px] font-medium tracking-wide text-champagne backdrop-blur-md sm:gap-2.5 sm:px-4 sm:py-1.5 sm:text-xs"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-champagne opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-champagne" />
            </span>
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              Serving {location.province} &amp; Nearby {location.region}
            </span>
          </motion.div>

          {/* Hero Display Headline */}
          <motion.h1
            initial={{ y: 24 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[1.85rem] font-medium leading-[1.1] tracking-tight text-cream drop-shadow-[0_2px_14px_rgba(20,12,10,0.55)] sm:text-6xl sm:leading-[1.03] lg:text-[4.5rem]"
          >
            <span className="sm:hidden">
              Filipino &amp; Bicolano{' '}
              <span className="italic text-[#E8C784]">Catering</span>
            </span>
            <span className="hidden sm:inline">
              Warm Filipino &amp; Bicolano Catering,{' '}
              <span className="italic text-[#E8C784]">Styled for Meaningful Gatherings.</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="hidden max-w-xl text-base leading-relaxed text-cream/85 sm:block sm:text-lg"
          >
            {site.description}
          </motion.p>

          {/* Animated CTA Row */}
          <motion.div
            initial={{ y: 18 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-2.5 pt-1 sm:gap-3.5"
          >
            <Button
              to="/contact"
              variant="primary"
              size="md"
              className="group relative overflow-hidden shadow-editorial sm:px-7 sm:py-3.5"
            >
              <span className="relative z-10 inline-flex items-center gap-2">
                Request a Quote
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Button>
            <Button
              to="/menu"
              variant="outlineLight"
              size="md"
              className="backdrop-blur-sm sm:px-7 sm:py-3.5"
            >
              <UtensilsCrossed className="h-4 w-4 text-champagne" aria-hidden="true" />
              View Menu
            </Button>
          </motion.div>
        </div>

        {/* Floating Editorial Showcase Card (Desktop) */}
        <div className="hidden lg:col-span-5 lg:flex lg:justify-end">
          <motion.div
            initial={{ y: 26 }}
            animate={{ y: [0, -8, 0] }}
            transition={{
              y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="w-full max-w-[380px] rounded-3xl border border-cream/20 bg-espresso/60 p-4 shadow-2xl backdrop-blur-md"
          >
            <div className="relative overflow-hidden rounded-2xl">
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={activeSlide.title}
                  initial={{ opacity: 0.35, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.35 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                >
                  <Image image={activeSlide.image} aspectClass="aspect-[4/3]" />
                </motion.div>
              </AnimatePresence>

              <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-espresso/80 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-champagne backdrop-blur-sm">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                <span>{activeSlide.eyebrow}</span>
              </div>
            </div>

            <div className="mt-4 space-y-3 px-1 pb-1">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-serif text-2xl font-medium leading-snug text-cream">
                    {activeSlide.title}
                  </p>
                  {spotlightPackage ? (
                    <p className="mt-1 text-xs text-cream/70">
                      Featured: {spotlightPackage.name} · {spotlightPackage.guestRange}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-cream/15 pt-3">
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero showcase slides">
                  {heroSlides.map((slide, idx) => (
                    <button
                      key={slide.title}
                      type="button"
                      role="tab"
                      aria-selected={idx === slideIndex}
                      aria-label={`Show ${slide.title}`}
                      onClick={() => setSlideIndex(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === slideIndex ? 'w-7 bg-champagne' : 'w-2 bg-cream/35 hover:bg-cream/60'
                      }`}
                    />
                  ))}
                </div>

                <Link
                  to="/packages"
                  className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] text-champagne transition-colors hover:text-cream"
                >
                  Packages
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Elegant Auto-Scrolling Occasions Strip & Scroll Cue (Desktop / Tablet) */}
      <div className="relative z-10 hidden w-full sm:block">
        <EventMarquee events={events} />

        <div className="editorial-container flex w-full items-center justify-between py-4 text-xs text-cream/75">
          <a
            href="#occasions"
            className="group inline-flex items-center gap-2 uppercase tracking-[0.22em] transition-colors hover:text-champagne"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-4 w-4 text-champagne" aria-hidden="true" />
            </motion.span>
          </a>

          <span className="hidden tracking-wide text-cream/65 sm:inline-block">
            {site.tagline}
          </span>
        </div>
      </div>
    </section>
  );
}
