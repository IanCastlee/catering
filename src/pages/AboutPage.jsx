import React from 'react';
import { Flame, HeartHandshake, Leaf, UtensilsCrossed } from 'lucide-react';
import {
  companyValues,
  images,
  locationInfo,
  ownerInfo,
  siteInfo,
  team,
} from '../data/dummyData.js';
import SEO from '../components/atoms/SEO.jsx';
import JsonLd from '../components/atoms/JsonLd.jsx';
import Image from '../components/atoms/Image.jsx';
import Button from '../components/atoms/Button.jsx';
import SectionHeading from '../components/atoms/SectionHeading.jsx';
import AnimatedReveal from '../components/atoms/AnimatedReveal.jsx';
import CTASection from '../components/organisms/CTASection.jsx';

const valueIcons = [Flame, Leaf, HeartHandshake, UtensilsCrossed];

export default function AboutPage() {
  return (
    <>
      <SEO path="/about" image={images.aboutKitchen} />
      <JsonLd
        path="/about"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'About', path: '/about' },
        ]}
      />

      <section className="border-b border-sand bg-linen/60 py-14 sm:py-20">
        <div className="editorial-container grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <SectionHeading
              as="h1"
              eyebrow={`About ${siteInfo.name}`}
              title="Warm Bicolano hospitality around every table"
              description={ownerInfo.shortStory}
            />
            <p className="text-sm leading-relaxed text-mocha sm:text-base">
              Based in {locationInfo.city}, {locationInfo.province}, our team serves family
              milestones, weddings, debuts, and institutional gatherings throughout Sorsogon and
              nearby Bicol towns with fresh batch cooking and attentive floor coordination.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button to="/menu" variant="secondary">
                Explore Our Menu
              </Button>
              <Button to="/contact" variant="primary">
                Request a Quote
              </Button>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl shadow-editorial lg:col-span-6">
            <Image image={images.aboutKitchen} eager aspectClass="aspect-[4/3]" />
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="editorial-container">
          <SectionHeading
            eyebrow="How We Cook &amp; Serve"
            title="Grounded in fresh prep and thoughtful pacing"
            description="We focus on fundamentals that guests notice at the table—hot food kept crisp, balanced regional seasoning, and calm service."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {companyValues.map((value, idx) => {
              const Icon = valueIcons[idx % valueIcons.length];
              return (
                <AnimatedReveal key={value.title} delay={idx * 0.05}>
                  <div className="flex h-full flex-col gap-3 rounded-2xl border border-sand bg-cream p-6 shadow-card">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="font-serif text-2xl font-medium text-espresso">
                      {value.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-mocha">{value.description}</p>
                  </div>
                </AnimatedReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-linen/70">
        <div className="editorial-container">
          <SectionHeading
            eyebrow="The People Behind the Spread"
            title="Meet our culinary &amp; events leads"
            description="Sample team roles shown below can be updated directly with your actual staff profiles in src/data/dummyData.js."
          />

          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {team.map((member, idx) => (
              <AnimatedReveal key={member.id} delay={idx * 0.06}>
                <article className="overflow-hidden rounded-2xl border border-sand bg-cream shadow-card">
                  <Image image={member.image} aspectClass="aspect-[4/5]" />
                  <div className="space-y-2 p-6">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
                      {member.role}
                    </span>
                    <h3 className="font-serif text-2xl font-medium text-espresso">
                      {member.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-mocha">{member.bio}</p>
                  </div>
                </article>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
