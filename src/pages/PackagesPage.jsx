import React from 'react';
import { packages } from '../data/dummyData.js';
import SEO from '../components/atoms/SEO.jsx';
import JsonLd from '../components/atoms/JsonLd.jsx';
import SectionHeading from '../components/atoms/SectionHeading.jsx';
import PackageCard from '../components/molecules/PackageCard.jsx';
import AnimatedReveal from '../components/atoms/AnimatedReveal.jsx';
import CTASection from '../components/organisms/CTASection.jsx';

export default function PackagesPage() {
  return (
    <>
      <SEO path="/packages" />
      <JsonLd
        path="/packages"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Packages', path: '/packages' },
        ]}
      />

      <section className="border-b border-sand bg-linen/60 py-14 sm:py-20">
        <div className="editorial-container">
          <SectionHeading
            as="h1"
            eyebrow="Curated Offerings"
            title="Catering Packages"
            description="Flexible spreads designed for intimate family tables, milestone weddings and debuts, corporate seminars, and Bicol fiestas. All rates are quoted per event based on your headcount and dish selection."
          />
        </div>
      </section>

      <section className="section-padding">
        <div className="editorial-container">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg, idx) => (
              <AnimatedReveal key={pkg.slug} delay={idx * 0.05}>
                <PackageCard pkg={pkg} />
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Custom Headcount & Add-ons"
        title="Need a package adjusted for your exact guest list?"
        description="Whether you are hosting 25 guests at home or 300+ at a reception hall, we tailor dish counts, carving stations, and table setups to fit."
      />
    </>
  );
}
