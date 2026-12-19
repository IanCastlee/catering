import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MessageCircle,
  MessageSquare,
  Phone,
} from 'lucide-react';
import {
  contactInfo,
  eventTypes,
  locationInfo,
  packages,
  siteInfo,
  socialLinks,
} from '../../data/dummyData.js';
import {
  formatPhone,
  getMailtoHref,
  getMessengerHref,
  getSmsHref,
  getTelHref,
} from '../../utils/index.js';
import { downloadOrderCardImage } from '../../utils/orderCardImage.js';
import Button from '../atoms/Button.jsx';

export default function QuoteForm({
  site = siteInfo,
  contact = contactInfo,
  events = eventTypes,
  packageOptions = packages,
  location = locationInfo,
  socials = socialLinks,
  defaultEventSlug = '',
  defaultPackageSlug = '',
}) {
  const [searchParams] = useSearchParams();

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: defaultEventSlug || searchParams.get('event') || '',
    packageSlug: defaultPackageSlug || searchParams.get('package') || '',
    eventDate: searchParams.get('date') || '',
    guestCount: '',
    venue: '',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    const paramPkg = searchParams.get('package');
    const paramEvt = searchParams.get('event');
    const paramDate = searchParams.get('date');
    if (paramPkg || paramEvt || paramDate) {
      setForm((prev) => ({
        ...prev,
        packageSlug: paramPkg || prev.packageSlug,
        eventType: paramEvt || prev.eventType,
        eventDate: paramDate || prev.eventDate,
      }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const selectedEventTitle =
    events.find((ev) => ev.slug === form.eventType)?.title || form.eventType || 'Not specified';
  const selectedPackageName =
    packageOptions.find((pkg) => pkg.slug === form.packageSlug)?.name ||
    form.packageSlug ||
    'Custom / Not sure yet';

  const summaryText = [
    `Hello ${site.name} Catering! Here is my quote inquiry:`,
    '',
    `• Name: ${form.name}`,
    `• Phone: ${form.phone}`,
    form.email ? `• Email: ${form.email}` : null,
    `• Event Type: ${selectedEventTitle}`,
    `• Preferred Package: ${selectedPackageName}`,
    `• Target Date: ${form.eventDate || 'Flexible / TBD'}`,
    `• Estimated Guests: ${form.guestCount || 'TBD'}`,
    `• Venue / Municipality: ${form.venue || location.province}`,
    form.notes ? `• Notes / Dish Requests: ${form.notes}` : null,
  ]
    .filter((line) => line !== null)
    .join('\n');

  const messengerHref = getMessengerHref(
    contact.messengerUrl,
    summaryText,
    Boolean(contact.messengerSupportsPrefill)
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.eventType.trim() || !form.venue.trim()) {
      return;
    }
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadImage = async () => {
    try {
      const brandSlug = String(site.shortName || site.name || 'catering')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-');
      const refSlug = String(form.name || selectedEventTitle || 'inquiry')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-');

      await downloadOrderCardImage({
        site,
        contact,
        eyebrow: 'Quote Inquiry Slip',
        title: `${selectedEventTitle} Inquiry`,
        details: [
          { label: 'Client Name', value: form.name },
          { label: 'Phone / Mobile', value: form.phone },
          form.email ? { label: 'Email', value: form.email } : null,
          { label: 'Event Type', value: selectedEventTitle },
          { label: 'Package', value: selectedPackageName },
          { label: 'Target Date', value: form.eventDate || 'Flexible / TBD' },
          { label: 'Estimated Guests', value: form.guestCount || 'TBD' },
          { label: 'Venue / Town', value: form.venue || location.province },
          form.notes ? { label: 'Notes / Dishes', value: form.notes } : null,
        ].filter(Boolean),
        items: [],
        footerNote:
          'Quote summary prepared for confirmation. Pricing and menu inclusions will be finalized by the catering team.',
        filename: `${brandSlug}-quote-${refSlug}.png`,
      });

      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 3500);
    } catch {
      setDownloaded(false);
    }
  };

  const primaryPhone = contact.phones?.[0];
  const primaryEmail = contact.emails?.[0]?.address || '';
  const facebookUrl =
    socials.find((s) => s.platform === 'Facebook')?.url || contact.messengerUrl;
  const mailSubject = `Catering Quote Inquiry — ${selectedEventTitle} (${form.eventDate || 'Date TBD'})`;
  const smsHref = primaryPhone
    ? getSmsHref(primaryPhone.intl || primaryPhone.number, summaryText)
    : '';

  return (
    <div className="rounded-3xl border border-sand bg-cream p-6 shadow-editorial sm:p-8 lg:p-10">
      <div className="space-y-2 border-b border-sand pb-6">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
          Inquiry Form
        </span>
        <h2 className="font-serif text-3xl font-medium text-espresso">
          Request a Tailored Quote
        </h2>
        <p className="text-sm leading-relaxed text-mocha">
          Share your gathering details below and choose how you would like to send your inquiry—by
          email, Messenger, or phone.
        </p>
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="quote-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-espresso">
                Your Name *
              </label>
              <input
                id="quote-name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Maria Clara Reyes"
                className="w-full rounded-xl border border-sand bg-linen/40 px-4 py-3 text-sm text-espresso placeholder:text-muted/70 focus:border-terracotta focus:bg-cream focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="quote-phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-espresso">
                Mobile / Contact Number *
              </label>
              <input
                id="quote-phone"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="e.g. 09XX XXX XXXX"
                className="w-full rounded-xl border border-sand bg-linen/40 px-4 py-3 text-sm text-espresso placeholder:text-muted/70 focus:border-terracotta focus:bg-cream focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="quote-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-espresso">
                Email Address (Optional)
              </label>
              <input
                id="quote-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-sand bg-linen/40 px-4 py-3 text-sm text-espresso placeholder:text-muted/70 focus:border-terracotta focus:bg-cream focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="quote-event" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-espresso">
                Event Type *
              </label>
              <select
                id="quote-event"
                name="eventType"
                required
                value={form.eventType}
                onChange={handleChange}
                className="w-full rounded-xl border border-sand bg-linen/40 px-4 py-3 text-sm text-espresso focus:border-terracotta focus:bg-cream focus:outline-none"
              >
                <option value="">Select event type</option>
                {events.map((ev) => (
                  <option key={ev.slug} value={ev.slug}>
                    {ev.title}
                  </option>
                ))}
                <option value="Other Celebration">Other Celebration</option>
              </select>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label htmlFor="quote-package" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-espresso">
                Preferred Package
              </label>
              <select
                id="quote-package"
                name="packageSlug"
                value={form.packageSlug}
                onChange={handleChange}
                className="w-full rounded-xl border border-sand bg-linen/40 px-4 py-3 text-sm text-espresso focus:border-terracotta focus:bg-cream focus:outline-none"
              >
                <option value="">Help me choose</option>
                {packageOptions.map((pkg) => (
                  <option key={pkg.slug} value={pkg.slug}>
                    {pkg.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="quote-date" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-espresso">
                Target Date
              </label>
              <input
                id="quote-date"
                name="eventDate"
                type="date"
                value={form.eventDate}
                onChange={handleChange}
                className="w-full rounded-xl border border-sand bg-linen/40 px-4 py-3 text-sm text-espresso focus:border-terracotta focus:bg-cream focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="quote-guests" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-espresso">
                Estimated Guests
              </label>
              <input
                id="quote-guests"
                name="guestCount"
                type="number"
                min="10"
                step="5"
                value={form.guestCount}
                onChange={handleChange}
                placeholder="e.g. 80"
                className="w-full rounded-xl border border-sand bg-linen/40 px-4 py-3 text-sm text-espresso placeholder:text-muted/70 focus:border-terracotta focus:bg-cream focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="quote-venue" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-espresso">
              Venue / Municipality ({location.province} &amp; {location.region}) *
            </label>
            <input
              id="quote-venue"
              name="venue"
              type="text"
              required
              value={form.venue}
              onChange={handleChange}
              placeholder={`e.g. ${location.city}, Gubat, Casiguran, or venue name`}
              className="w-full rounded-xl border border-sand bg-linen/40 px-4 py-3 text-sm text-espresso placeholder:text-muted/70 focus:border-terracotta focus:bg-cream focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="quote-notes" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-espresso">
              Preferred Dishes, Motif, or Dietary Notes
            </label>
            <textarea
              id="quote-notes"
              name="notes"
              rows={4}
              value={form.notes}
              onChange={handleChange}
              placeholder="Share preferred dishes (e.g. Lechon Belly, Bicol Express, seafood), spice preferences, or whether tables & chairs are needed."
              className="w-full rounded-xl border border-sand bg-linen/40 px-4 py-3 text-sm text-espresso placeholder:text-muted/70 focus:border-terracotta focus:bg-cream focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <Button type="submit" variant="primary" size="lg">
              Prepare Quote Request
            </Button>
            <p className="text-xs text-muted">
              No payment needed—we respond with a tailored proposal and menu options.
            </p>
          </div>
        </form>
      ) : (
        <div className="mt-6 space-y-6">
          <div className="flex items-start gap-3 rounded-2xl border border-sage/30 bg-sage-soft p-5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sage" aria-hidden="true" />
            <div className="space-y-1 text-sm text-espresso">
              <p className="font-semibold">Your inquiry summary is ready to send!</p>
              <p className="text-mocha">
                Choose your preferred channel below to send these details directly to {site.name}.
              </p>
            </div>
          </div>

          <pre className="whitespace-pre-wrap rounded-2xl border border-sand bg-linen/60 p-5 font-sans text-sm leading-relaxed text-espresso">
            {summaryText}
          </pre>

          <div className="space-y-4">
            <div className="grid gap-2.5 sm:grid-cols-2">
              <Button
                type="button"
                variant={copied ? 'secondary' : 'primary'}
                size="lg"
                onClick={handleCopy}
                className={`w-full ${
                  copied ? 'border-sage bg-sage-soft text-sage hover:bg-sage-soft' : ''
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Inquiry Copied! Ready to Paste
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy Inquiry Details
                  </>
                )}
              </Button>

              <Button
                type="button"
                variant="secondary"
                size="lg"
                onClick={handleDownloadImage}
                className={`w-full ${
                  downloaded ? 'border-sage bg-sage-soft text-sage hover:bg-sage-soft' : ''
                }`}
              >
                {downloaded ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Image Saved!
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download Image
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Send via (auto-copies details &amp; redirects)
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {smsHref ? (
                  <Button
                    href={smsHref}
                    variant="secondary"
                    size="sm"
                    onClick={handleCopy}
                    className="w-full"
                  >
                    <MessageSquare className="h-4 w-4 text-terracotta" aria-hidden="true" />
                    SMS ({primaryPhone.number})
                  </Button>
                ) : null}

                {facebookUrl ? (
                  <Button
                    href={facebookUrl}
                    external
                    variant="secondary"
                    size="sm"
                    onClick={handleCopy}
                    className="w-full"
                  >
                    <ExternalLink className="h-4 w-4 text-terracotta" aria-hidden="true" />
                    Owner FB
                  </Button>
                ) : null}

                {contact.messengerUrl ? (
                  <Button
                    href={messengerHref}
                    variant="secondary"
                    size="sm"
                    onClick={handleCopy}
                    className="w-full"
                  >
                    <MessageCircle className="h-4 w-4 text-terracotta" aria-hidden="true" />
                    Messenger
                  </Button>
                ) : null}

                {primaryEmail ? (
                  <Button
                    href={getMailtoHref(primaryEmail, mailSubject, summaryText)}
                    variant="secondary"
                    size="sm"
                    onClick={handleCopy}
                    className="w-full"
                  >
                    <Mail className="h-4 w-4 text-terracotta" aria-hidden="true" />
                    Email
                  </Button>
                ) : null}

                {primaryPhone ? (
                  <Button
                    href={getTelHref(primaryPhone.intl || primaryPhone.number)}
                    variant="ghost"
                    size="sm"
                    className="w-full"
                  >
                    <Phone className="h-4 w-4 text-terracotta" aria-hidden="true" />
                    Call {formatPhone(primaryPhone)}
                  </Button>
                ) : null}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="text-xs font-medium text-terracotta underline underline-offset-4 hover:text-terracotta-dark"
          >
            Edit inquiry details
          </button>
        </div>
      )}
    </div>
  );
}
