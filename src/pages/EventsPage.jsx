import React from 'react';
import { eventTypes } from '../data/dummyData.js';
import SEO from '../components/atoms/SEO.jsx';
import JsonLd from '../components/atoms/JsonLd.jsx';
import SectionHeading from '../components/atoms/SectionHeading.jsx';
import EventCard from '../components/molecules/EventCard.jsx';
import AnimatedReveal from '../components/atoms/AnimatedReveal.jsx';
import CTASection from '../components/organisms/CTASection.jsx';

export default function EventsPage() {
  return (
    <>
      <SEO path="/events" />
      <JsonLd
        path="/events"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Events', path: '/events' },
        ]}
      />

      <section className="border-b border-sand bg-linen/60 py-14 sm:py-20">
        <div className="editorial-container">
          <SectionHeading
            as="h1"
            eyebrow="Celebrations &amp; Gatherings"
            title="Events We Serve"
            description="Every gathering carries its own rhythm. Explore how our kitchen and service team tailor menus and styling for life’s occasions across Sorsogon and Bicol."
          />
        </div>
      </section>

      <section className="section-padding">
        <div className="editorial-container">
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {eventTypes.map((event, idx) => (
              <AnimatedReveal key={event.slug} delay={idx * 0.05}>
                <EventCard event={event} />
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
