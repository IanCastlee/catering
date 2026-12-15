import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { eventTypes, packages } from '../data/dummyData.js';
import SEO from '../components/atoms/SEO.jsx';
import JsonLd from '../components/atoms/JsonLd.jsx';
import Image from '../components/atoms/Image.jsx';
import Button from '../components/atoms/Button.jsx';
import SectionHeading from '../components/atoms/SectionHeading.jsx';
import PackageCard from '../components/molecules/PackageCard.jsx';
import CTASection from '../components/organisms/CTASection.jsx';

export default function EventDetailPage() {
  const { slug } = useParams();
  const event = eventTypes.find((item) => item.slug === slug);

  if (!event) {
    return (
      <>
        <SEO title="Event Not Found" path={`/events/${slug || ''}`} noindex />
        <section className="section-padding editorial-container text-center">
          <h1 className="font-serif text-4xl font-medium text-espresso">Event type not found</h1>
          <p className="mt-3 text-mocha">
            Explore our full range of celebrations and catering services below.
          </p>
          <div className="mt-6">
            <Button to="/events" variant="primary">
              View Events We Serve
            </Button>
          </div>
        </section>
      </>
    );
  }

  const routePath = `/events/${event.slug}`;
  const recommended = packages.filter((pkg) =>
    event.recommendedPackages?.includes(pkg.slug)
  );

  return (
    <>
      <SEO
        title={event.title}
        description={event.fullDescription}
        path={routePath}
        image={event.image}
      />
      <JsonLd
        path={routePath}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Events', path: '/events' },
          { label: event.title, path: routePath },
        ]}
        serviceData={{
          name: `${event.title} Catering`,
          description: event.shortDescription,
        }}
      />

      <section className="border-b border-sand bg-linen/60 py-12 sm:py-16">
        <div className="editorial-container">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-terracotta hover:text-terracotta-dark"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Events
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta">
                Occasion Spotlight
              </span>
              <h1 className="font-serif text-4xl font-medium leading-tight text-espresso sm:text-5xl">
                {event.title}
              </h1>
              <p className="text-base leading-relaxed text-mocha sm:text-lg">
                {event.fullDescription}
              </p>

              <div className="space-y-3 pt-2">
                <h2 className="font-serif text-2xl font-medium text-espresso">
                  What We Offer
                </h2>
                <ul className="space-y-2.5 text-sm text-mocha sm:text-base">
                  {event.highlights?.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button to={`/contact?event=${event.slug}`} variant="primary" size="lg">
                  Inquire for {event.shortTitle}
                </Button>
                <Button to="/menu" variant="secondary" size="lg">
                  Browse Menu
                </Button>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl shadow-editorial lg:col-span-6">
              <Image image={event.image} eager aspectClass="aspect-[4/3]" />
            </div>
          </div>
        </div>
      </section>

      {recommended.length > 0 ? (
        <section className="section-padding">
          <div className="editorial-container">
            <SectionHeading
              eyebrow="Recommended Spreads"
              title={`Popular packages for ${event.shortTitle.toLowerCase()}`}
              description="Each package can be customized with your preferred main dishes, spice levels, and table styling."
            />

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {recommended.map((pkg) => (
                <PackageCard key={pkg.slug} pkg={pkg} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CTASection
        eyebrow="Tailored Proposal"
        title={`Planning ${event.title.toLowerCase()} in Sorsogon or nearby Bicol?`}
        primaryTo={`/contact?event=${event.slug}`}
      />
    </>
  );
}
