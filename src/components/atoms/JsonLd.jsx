import React from 'react';
import { Head } from 'vite-react-ssg';
import {
  contactInfo,
  locationInfo,
  siteInfo,
  socialLinks,
} from '../../data/dummyData.js';
import { getFullUrl } from '../../utils/index.js';

/**
 * Generates structured JSON-LD schemas directly from dummyData.
 */
export default function JsonLd({
  path = '/',
  breadcrumbs = [],
  faqItems = [],
  serviceData = null,
  site = siteInfo,
  contact = contactInfo,
  location = locationInfo,
  socials = socialLinks,
}) {
  const businessId = `${getFullUrl('/', site.siteUrl)}#caterer`;

  const catererSchema = {
    '@context': 'https://schema.org',
    '@type': ['FoodEstablishment', 'LocalBusiness'],
    '@id': businessId,
    name: site.name,
    description: site.description,
    url: getFullUrl('/', site.siteUrl),
    image: site.defaultOgImage?.src,
    telephone: contact.phones?.map((p) => p.intl || p.number).filter(Boolean),
    email: contact.emails?.[0]?.address,
    servesCuisine: ['Filipino', 'Bicolano', 'Asian Fusion'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: [location.streetAddress, location.barangay].filter(Boolean).join(', '),
      addressLocality: location.city,
      addressRegion: location.province,
      postalCode: location.postalCode,
      addressCountry: location.country,
    },
    geo:
      location.latitude && location.longitude
        ? {
            '@type': 'GeoCoordinates',
            latitude: location.latitude,
            longitude: location.longitude,
          }
        : undefined,
    areaServed: (location.serviceAreas || []).map((area) => ({
      '@type': 'Place',
      name: area,
    })),
    sameAs: (socials || []).map((item) => item.url).filter(Boolean),
  };

  const schemas = [catererSchema];

  if (breadcrumbs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.label,
        item: getFullUrl(crumb.path, site.siteUrl),
      })),
    });
  }

  if (faqItems.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  if (serviceData) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: serviceData.name,
      description: serviceData.description,
      url: getFullUrl(path, site.siteUrl),
      provider: {
        '@id': businessId,
      },
      areaServed: location.serviceAreas || [],
    });
  }

  return (
    <Head>
      <script type="application/ld+json">{JSON.stringify(schemas)}</script>
    </Head>
  );
}
