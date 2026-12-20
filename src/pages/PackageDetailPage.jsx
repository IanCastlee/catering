import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Users, Utensils } from 'lucide-react';
import { packages } from '../data/dummyData.js';
import SEO from '../components/atoms/SEO.jsx';
import JsonLd from '../components/atoms/JsonLd.jsx';
import Image from '../components/atoms/Image.jsx';
import Badge from '../components/atoms/Badge.jsx';
import Button from '../components/atoms/Button.jsx';
import FAQItem from '../components/molecules/FAQItem.jsx';
import CTASection from '../components/organisms/CTASection.jsx';
import PackageOrderSheet from '../components/organisms/PackageOrderSheet.jsx';

export default function PackageDetailPage() {
  const { slug } = useParams();
  const [orderSheetOpen, setOrderSheetOpen] = useState(false);
  const pkg = packages.find((item) => item.slug === slug);

  if (!pkg) {
    return (
      <>
        <SEO title="Package Not Found" path={`/packages/${slug || ''}`} noindex />
        <section className="section-padding editorial-container text-center">
          <h1 className="font-serif text-4xl font-medium text-espresso">Package not found</h1>
          <p className="mt-3 text-mocha">
            The catering package you are looking for is not available.
          </p>
          <div className="mt-6">
            <Button to="/packages" variant="primary">
              Browse All Packages
            </Button>
          </div>
        </section>
      </>
    );
  }

  const routePath = `/packages/${pkg.slug}`;

  return (
    <>
      <SEO
        title={pkg.name}
        description={`${pkg.tagline} Ideal for ${pkg.bestFor} (${pkg.guestRange}). ${pkg.price}.`}
        path={routePath}
        image={pkg.image}
      />
      <JsonLd
        path={routePath}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Packages', path: '/packages' },
          { label: pkg.name, path: routePath },
        ]}
        faqItems={pkg.faqs || []}
        serviceData={{
          name: pkg.name,
          description: pkg.tagline,
        }}
      />

      <section className="border-b border-sand bg-linen/60 py-12 sm:py-16">
        <div className="editorial-container">
          <Link
            to="/packages"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-terracotta hover:text-terracotta-dark"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Packages
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge tone="terracotta">{pkg.bestFor}</Badge>
                <Badge tone="sage">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  {pkg.guestRange}
                </Badge>
              </div>

              <h1 className="font-serif text-4xl font-medium leading-tight text-espresso sm:text-5xl">
                {pkg.name}
              </h1>
              <p className="text-base leading-relaxed text-mocha sm:text-lg">{pkg.tagline}</p>

              <div className="rounded-2xl border border-sand bg-cream p-5 shadow-card">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                    Package Rate
                  </span>
                  <span className="font-serif text-2xl font-medium text-espresso">
                    {pkg.price}
                  </span>
                </div>
                <p className="mt-2 text-xs text-mocha">{pkg.dishCount}</p>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button
                  type="button"
                  onClick={() => setOrderSheetOpen(true)}
                  variant="primary"
                  size="lg"
                >
                  Inquire / Order This Package
                </Button>
                <Button to="/menu" variant="secondary" size="lg">
                  Explore Menu Options
                </Button>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl shadow-editorial lg:col-span-6">
              <Image image={pkg.image} eager aspectClass="aspect-[4/3]" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="editorial-container grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="rounded-3xl border border-sand bg-cream p-6 sm:p-8">
              <h2 className="font-serif text-3xl font-medium text-espresso">Menu Inclusions</h2>
              <ul className="mt-5 space-y-3 text-sm text-mocha sm:text-base">
                {pkg.inclusions?.menuItems?.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-sand bg-cream p-6 sm:p-8">
              <h2 className="font-serif text-3xl font-medium text-espresso">
                Setup, Tableware &amp; Service
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-mocha sm:text-base">
                {pkg.inclusions?.serviceAndSetup?.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {pkg.inclusions?.optionalAddOns?.length ? (
              <div className="rounded-3xl border border-sand bg-linen/60 p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-medium text-espresso">Optional Add-ons</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-mocha">
                  {pkg.inclusions.optionalAddOns.map((addon, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" />
                      <span>{addon}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <div className="space-y-8 lg:col-span-5">
            <div className="rounded-3xl border border-sand bg-linen/70 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                <Utensils className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sample Menu Lineup</span>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-medium text-espresso">
                Example Pairing
              </h2>
              <ul className="mt-4 divide-y divide-sand text-sm text-espresso">
                {pkg.sampleMenu?.map((dish) => (
                  <li key={dish} className="py-2.5">
                    {dish}
                  </li>
                ))}
              </ul>
              {pkg.notes ? (
                <p className="mt-5 border-t border-sand pt-4 text-xs leading-relaxed text-mocha">
                  {pkg.notes}
                </p>
              ) : null}
            </div>

            {pkg.faqs?.length ? (
              <div className="rounded-3xl border border-sand bg-cream p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-medium text-espresso">Package FAQ</h2>
                <div className="mt-3 border-t border-sand">
                  {pkg.faqs.map((faq) => (
                    <FAQItem key={faq.question} item={faq} />
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <PackageOrderSheet
        selectedPackage={pkg}
        open={orderSheetOpen}
        onClose={() => setOrderSheetOpen(false)}
      />

      <CTASection
        eyebrow="Check Date Availability"
        title={`Interested in the ${pkg.name}?`}
        primaryTo={`/contact?package=${pkg.slug}`}
      />
    </>
  );
}
