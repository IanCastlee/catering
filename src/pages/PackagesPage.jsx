import React, { useState } from 'react';
import { packages } from '../data/dummyData.js';
import SEO from '../components/atoms/SEO.jsx';
import JsonLd from '../components/atoms/JsonLd.jsx';
import SectionHeading from '../components/atoms/SectionHeading.jsx';
import PackageCard from '../components/molecules/PackageCard.jsx';
import AnimatedReveal from '../components/atoms/AnimatedReveal.jsx';
import CTASection from '../components/organisms/CTASection.jsx';
import PackageOrderSheet from '../components/organisms/PackageOrderSheet.jsx';

export default function PackagesPage() {
  const [selectedPackage, setSelectedPackage] = useState(null);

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

      <section className="border-b border-sand bg-linen/60 py-6 sm:py-16 lg:py-20">
        <div className="editorial-container">
          <div className="sm:hidden">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta">
              Curated Offerings
            </span>
            <h1 className="mt-1 font-serif text-3xl font-medium text-espresso">
              Catering Packages
            </h1>
          </div>

          <div className="hidden sm:block">
            <SectionHeading
              as="h1"
              eyebrow="Curated Offerings"
              title="Catering Packages"
              description="Flexible spreads designed for intimate family tables, milestone weddings and debuts, corporate seminars, and Bicol fiestas. All rates are quoted per event based on your headcount and dish selection."
            />
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-16 lg:py-24">
        <div className="editorial-container">
          <div className="grid gap-4 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg, idx) => (
              <AnimatedReveal key={pkg.slug} delay={idx * 0.05}>
                <PackageCard pkg={pkg} onInquire={setSelectedPackage} />
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      <PackageOrderSheet
        selectedPackage={selectedPackage}
        open={Boolean(selectedPackage)}
        onClose={() => setSelectedPackage(null)}
      />

      <CTASection
        eyebrow="Custom Headcount & Add-ons"
        title="Need a package adjusted for your exact guest list?"
        description="Whether you are hosting 25 guests at home or 300+ at a reception hall, we tailor dish counts, carving stations, and table setups to fit."
      />
    </>
  );
}
