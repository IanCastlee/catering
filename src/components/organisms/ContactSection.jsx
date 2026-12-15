import React from 'react';
import { Clock, ExternalLink, MapPin, MessageCircle } from 'lucide-react';
import {
  contactInfo,
  locationInfo,
  siteInfo,
  socialLinks,
} from '../../data/dummyData.js';
import { formatAddress, getViberHref, getWhatsAppHref } from '../../utils/index.js';
import Badge from '../atoms/Badge.jsx';
import ContactLinkList from '../molecules/ContactLinkList.jsx';

export default function ContactSection({
  site = siteInfo,
  contact = contactInfo,
  location = locationInfo,
  socials = socialLinks,
  showMap = true,
}) {
  const whatsappUrl = contact.whatsapp
    ? getWhatsAppHref(
        contact.whatsapp,
        `Hello ${site.name}, I would like to inquire about catering.`
      )
    : '';
  const viberUrl = contact.viber ? getViberHref(contact.viber) : '';

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-sand bg-linen/60 p-6 sm:p-8">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
          Direct Channels
        </span>
        <h2 className="mt-2 font-serif text-3xl font-medium text-espresso">
          Connect with {site.name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-mocha">
          Reach our {contact.contactPerson} by phone, email, or Messenger for date availability and
          custom menu quotes.
        </p>

        <div className="mt-6">
          <ContactLinkList
            phones={contact.phones}
            emails={contact.emails}
            messengerUrl={contact.messengerUrl}
          />
        </div>

        {(whatsappUrl || viberUrl) && (
          <div className="mt-5 flex flex-wrap gap-2.5 border-t border-sand pt-5">
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-sage/30 bg-sage-soft px-3.5 py-1.5 text-xs font-medium text-sage transition-colors hover:bg-sage hover:text-cream"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp
              </a>
            ) : null}
            {viberUrl ? (
              <a
                href={viberUrl}
                className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-cream px-3.5 py-1.5 text-xs font-medium text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Viber
              </a>
            ) : null}
          </div>
        )}

        <div className="mt-6 space-y-3 border-t border-sand pt-6 text-sm text-mocha">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
            <span>{formatAddress(location)}</span>
          </div>
          {contact.officeHours ? (
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
              <span>{contact.officeHours}</span>
            </div>
          ) : null}
        </div>

        {socials?.length > 0 ? (
          <div className="mt-6 flex flex-wrap gap-2.5 border-t border-sand pt-6">
            {socials.map((item) => (
              <a
                key={item.platform}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-cream px-4 py-1.5 text-xs font-medium text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
              >
                <span>{item.label}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ))}
          </div>
        ) : null}
      </div>

      <div className="rounded-3xl border border-sand bg-cream p-6 sm:p-8">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
          Service Area
        </span>
        <h3 className="mt-2 font-serif text-2xl font-medium text-espresso">
          {location.province} &amp; Nearby {location.region}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-mocha">{location.deliveryNotes}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {(location.serviceAreas || []).map((area) => (
            <Badge key={area} tone="neutral">
              {area}
            </Badge>
          ))}
        </div>

        {showMap && location.mapEmbedUrl ? (
          <div className="mt-6 space-y-2">
            <div className="overflow-hidden rounded-2xl border border-sand bg-linen">
              <iframe
                title={`Map of ${location.city}, ${location.province}`}
                src={location.mapEmbedUrl}
                className="h-60 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            {location.mapLinkUrl ? (
              <a
                href={location.mapLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-terracotta hover:underline"
              >
                Open larger map of {location.city}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
