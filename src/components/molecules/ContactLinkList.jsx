import React from 'react';
import { Phone, Mail, MessageCircle } from 'lucide-react';
import { contactInfo, siteInfo } from '../../data/dummyData.js';
import {
  formatPhone,
  getMailtoHref,
  getMessengerHref,
  getTelHref,
} from '../../utils/index.js';

/**
 * Loops over phones and emails from dummyData (or overrides) and renders clickable links
 * showing carrier/label next to each number.
 */
export default function ContactLinkList({
  phones = contactInfo.phones,
  emails = contactInfo.emails,
  messengerUrl = contactInfo.messengerUrl,
  messengerSupportsPrefill = contactInfo.messengerSupportsPrefill,
  messengerPrefillText = `Hello ${siteInfo.name} Catering! I would like to inquire about availability and catering rates:\n• Occasion: \n• Target Date: \n• Venue: \n• Guests: `,
  showMessenger = true,
  light = false,
  compact = false,
  className = '',
}) {
  const textClass = light ? 'text-cream/85 hover:text-champagne' : 'text-mocha hover:text-terracotta';
  const iconClass = light ? 'text-champagne' : 'text-terracotta';
  const resolvedMessengerHref = getMessengerHref(
    messengerUrl,
    messengerPrefillText,
    Boolean(messengerSupportsPrefill)
  );

  return (
    <ul className={`flex flex-col ${compact ? 'gap-2' : 'gap-3'} ${className}`}>
      {phones.map((phone, idx) => (
        <li key={`${phone.number}-${idx}`}>
          <a
            href={getTelHref(phone.intl || phone.number)}
            className={`inline-flex items-center gap-2.5 text-sm transition-colors ${textClass}`}
          >
            <Phone className={`h-4 w-4 shrink-0 ${iconClass}`} aria-hidden="true" />
            <span>{formatPhone(phone)}</span>
          </a>
        </li>
      ))}

      {emails.map((email, idx) => (
        <li key={`${email.address}-${idx}`}>
          <a
            href={getMailtoHref(email.address)}
            className={`inline-flex items-center gap-2.5 text-sm transition-colors ${textClass}`}
          >
            <Mail className={`h-4 w-4 shrink-0 ${iconClass}`} aria-hidden="true" />
            <span>{email.label ? `${email.label}: ${email.address}` : email.address}</span>
          </a>
        </li>
      ))}

      {showMessenger && messengerUrl ? (
        <li>
          <a
            href={resolvedMessengerHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2.5 text-sm transition-colors ${textClass}`}
          >
            <MessageCircle className={`h-4 w-4 shrink-0 ${iconClass}`} aria-hidden="true" />
            <span>Messenger Inquiry</span>
          </a>
        </li>
      ) : null}
    </ul>
  );
}
