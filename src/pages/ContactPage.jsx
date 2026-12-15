import React from 'react';
import { siteInfo } from '../data/dummyData.js';
import SEO from '../components/atoms/SEO.jsx';
import JsonLd from '../components/atoms/JsonLd.jsx';
import SectionHeading from '../components/atoms/SectionHeading.jsx';
import QuoteForm from '../components/organisms/QuoteForm.jsx';
import ContactSection from '../components/organisms/ContactSection.jsx';

export default function ContactPage() {
  return (
    <>
      <SEO path="/contact" />
      <JsonLd
        path="/contact"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Contact', path: '/contact' },
        ]}
      />

      <section className="border-b border-sand bg-linen/60 py-14 sm:py-20">
        <div className="editorial-container">
          <SectionHeading
            as="h1"
            eyebrow="Bookings &amp; Inquiries"
            title={`Request a Quote from ${siteInfo.name}`}
            description="Reach us through the inquiry form below, call our booking number directly, or send us a message on Messenger."
          />
        </div>
      </section>

      <section className="section-padding">
        <div className="editorial-container grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <QuoteForm />
          </div>
          <div className="lg:col-span-5">
            <ContactSection />
          </div>
        </div>
      </section>
    </>
  );
}
