import React from 'react';
import { availability } from '../data/dummyData.js';
import SEO from '../components/atoms/SEO.jsx';
import JsonLd from '../components/atoms/JsonLd.jsx';
import SectionHeading from '../components/atoms/SectionHeading.jsx';
import AvailabilityCalendar from '../components/organisms/AvailabilityCalendar.jsx';

export default function AvailabilityPage() {
  return (
    <>
      <SEO path="/availability" />
      <JsonLd
        path="/availability"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Availability', path: '/availability' },
        ]}
      />

      <section className="section-padding">
        <div className="editorial-container space-y-10">
          <SectionHeading
            as="h1"
            eyebrow="Booking Schedule"
            title="Event Date Availability"
            description="View occupied and open dates at a glance before planning your celebration."
            align="center"
          />

          <AvailabilityCalendar schedule={availability} />
        </div>
      </section>
    </>
  );
}
