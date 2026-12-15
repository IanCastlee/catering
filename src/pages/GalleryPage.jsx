import React from 'react';
import { gallery } from '../data/dummyData.js';
import SEO from '../components/atoms/SEO.jsx';
import JsonLd from '../components/atoms/JsonLd.jsx';
import SectionHeading from '../components/atoms/SectionHeading.jsx';
import GalleryLightbox from '../components/organisms/GalleryLightbox.jsx';
import CTASection from '../components/organisms/CTASection.jsx';

export default function GalleryPage() {
  return (
    <>
      <SEO path="/gallery" />
      <JsonLd
        path="/gallery"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Gallery', path: '/gallery' },
        ]}
      />

      <section className="border-b border-sand bg-linen/60 py-14 sm:py-20">
        <div className="editorial-container">
          <SectionHeading
            as="h1"
            eyebrow="Editorial Showcase"
            title="Gallery &amp; Table Styling"
            description="Browse sample buffet arrangements, culinary plating, and dining setups. Select any photo to open the full-screen viewer (use Left/Right arrows or Escape to close)."
          />
        </div>
      </section>

      <section className="section-padding">
        <div className="editorial-container">
          <GalleryLightbox items={gallery} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
