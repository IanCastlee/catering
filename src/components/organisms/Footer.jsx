import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, ExternalLink } from 'lucide-react';
import {
  contactInfo,
  footerData,
  locationInfo,
  siteInfo,
  socialLinks,
} from '../../data/dummyData.js';
import { formatAddress } from '../../utils/index.js';
import ContactLinkList from '../molecules/ContactLinkList.jsx';

export default function Footer({
  site = siteInfo,
  footer = footerData,
  contact = contactInfo,
  location = locationInfo,
  socials = socialLinks,
}) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="hidden border-t border-espresso/10 bg-espresso text-cream sm:block">
      <div className="editorial-container py-8 sm:py-16 lg:py-20">
        <div className="grid gap-6 sm:gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-3 sm:space-y-4 lg:col-span-4">
            <Link to="/" className="inline-block">
              <span className="font-serif text-2xl font-semibold tracking-tight text-cream sm:text-3xl">
                {site.name}
              </span>
            </Link>
            <p className="max-w-sm text-xs leading-relaxed text-cream/75 sm:text-sm">
              {footer.tagline || site.description}
            </p>
            <div className="hidden pt-2 sm:block">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                Service Coverage
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-cream/70">
                {(location.serviceAreas || []).join(' · ')}
              </p>
            </div>
          </div>

          {footer.columns?.map((column) => (
            <div key={column.title} className="hidden space-y-4 sm:block lg:col-span-2">
              <h2 className="font-serif text-xl font-medium text-cream">{column.title}</h2>
              <ul className="space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm text-cream/75 transition-colors hover:text-champagne"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="space-y-3 sm:space-y-4 lg:col-span-4">
            <h2 className="hidden font-serif text-xl font-medium text-cream sm:block">
              Inquiries &amp; Location
            </h2>
            <ContactLinkList
              phones={contact.phones}
              emails={contact.emails}
              messengerUrl={contact.messengerUrl}
              light
              compact
            />

            <div className="hidden space-y-2 pt-2 text-sm text-cream/75 sm:block">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" aria-hidden="true" />
                <span>{formatAddress(location)}</span>
              </div>
              {contact.officeHours ? (
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-champagne" aria-hidden="true" />
                  <span>{contact.officeHours}</span>
                </div>
              ) : null}
            </div>

            {socials?.length > 0 ? (
              <div className="flex flex-wrap gap-2.5 pt-1 sm:gap-3 sm:pt-2">
                {socials.map((item) => (
                  <a
                    key={item.platform}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-cream/20 px-3 py-1 text-xs font-medium text-cream/85 transition-colors hover:border-champagne hover:text-champagne sm:px-3.5 sm:py-1.5"
                  >
                    <span>{item.platform}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2.5 border-t border-cream/15 pb-24 pt-5 text-xs text-cream/60 sm:mt-14 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-8 lg:pb-4 lg:pr-36">
          <p>
            &copy; {currentYear} {site.name}. Serving {location.province} &amp; nearby{' '}
            {location.region} areas.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/admin" className="text-cream/60 underline underline-offset-4 hover:text-champagne">
              Admin Portal
            </Link>
            <p>{footer.photoCredit}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
