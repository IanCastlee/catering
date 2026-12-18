import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { contactInfo, locationInfo, siteInfo } from '../../data/dummyData.js';
import { formatPhone, getMessengerHref, getTelHref } from '../../utils/index.js';
import Button from '../atoms/Button.jsx';
import AnimatedReveal from '../atoms/AnimatedReveal.jsx';

export default function CTASection({
  eyebrow = 'Plan Your Table',
  title = 'Ready to share a warm, memorable meal with your guests?',
  description,
  site = siteInfo,
  contact = contactInfo,
  location = locationInfo,
  primaryLabel = 'Request a Quote',
  primaryTo = '/contact',
}) {
  const defaultDesc = `Tell ${site.name} your target date, venue in ${location.province} or nearby ${location.region}, and guest count—we will prepare a tailored menu proposal.`;
  const firstPhone = contact.phones?.[0];
  const messengerInquiryHref = getMessengerHref(
    contact.messengerUrl,
    `Hello ${site.name} Catering! I would like to request a quote:\n• Occasion: \n• Target Date: \n• Venue: \n• Guests: `,
    Boolean(contact.messengerSupportsPrefill)
  );

  return (
    <section className="section-padding">
      <div className="editorial-container">
        <AnimatedReveal>
          <div className="relative overflow-hidden rounded-3xl bg-espresso px-6 py-12 text-cream shadow-editorial sm:px-12 sm:py-16 lg:px-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-terracotta/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-champagne/15 blur-3xl"
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-4">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-champagne">
                  {eyebrow}
                </span>
                <h2 className="font-serif text-3xl font-medium leading-tight text-cream sm:text-4xl lg:text-5xl">
                  {title}
                </h2>
                <p className="text-base leading-relaxed text-cream/80">
                  {description || defaultDesc}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Button to={primaryTo} variant="light" size="lg">
                  {primaryLabel}
                </Button>
                {contact.messengerUrl ? (
                  <Button
                    href={messengerInquiryHref}
                    external
                    variant="outlineLight"
                    size="lg"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Message on Messenger
                  </Button>
                ) : null}
                {firstPhone ? (
                  <Button
                    href={getTelHref(firstPhone.intl || firstPhone.number)}
                    variant="outlineLight"
                    size="lg"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {formatPhone(firstPhone)}
                  </Button>
                ) : null}
              </div>
            </div>
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}
