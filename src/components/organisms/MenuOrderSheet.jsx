import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Crosshair,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  contactInfo,
  eventTypes,
  menuOrderConfig,
  siteInfo,
  socialLinks,
} from '../../data/dummyData.js';
import {
  formatPeso,
  getMailtoHref,
  getMessengerHref,
  getSmsHref,
  getTelHref,
} from '../../utils/index.js';
import { downloadOrderCardImage } from '../../utils/orderCardImage.js';
import Button from '../atoms/Button.jsx';

export default function MenuOrderSheet({
  selectedItems = [],
  onQuantityChange,
  onClearOrder,
  site = siteInfo,
  contact = contactInfo,
  events = eventTypes,
  socials = socialLinks,
  orderConfig = menuOrderConfig,
}) {
  const [open, setOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [occasion, setOccasion] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [venueAddress, setVenueAddress] = useState('');
  const [googleMapLink, setGoogleMapLink] = useState('');
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [showValidation, setShowValidation] = useState(false);
  const [shakeActive, setShakeActive] = useState(false);

  const occasionRef = useRef(null);
  const nameRef = useRef(null);
  const phoneRef = useRef(null);
  const venueRef = useRef(null);
  const shakeTimerRef = useRef(null);

  const totalCount = useMemo(
    () => selectedItems.reduce((sum, entry) => sum + entry.quantity, 0),
    [selectedItems]
  );

  const missingFields = useMemo(() => {
    const list = [];
    if (!occasion.trim()) list.push({ key: 'occasion', label: 'Occasion' });
    if (!customerName.trim()) list.push({ key: 'name', label: 'Your Name' });
    if (!customerPhone.trim()) list.push({ key: 'phone', label: 'Mobile Number' });
    if (!venueAddress.trim()) list.push({ key: 'venue', label: 'Exact Venue Address' });
    return list;
  }, [occasion, customerName, customerPhone, venueAddress]);

  const missingRequiredFields = useMemo(
    () => missingFields.map((item) => item.label),
    [missingFields]
  );

  const missingKeys = useMemo(
    () => new Set(missingFields.map((item) => item.key)),
    [missingFields]
  );

  const isRequiredComplete = missingFields.length === 0;

  useEffect(() => {
    if (isRequiredComplete && showValidation) {
      setShowValidation(false);
    }
  }, [isRequiredComplete, showValidation]);

  useEffect(
    () => () => {
      if (shakeTimerRef.current) {
        window.clearTimeout(shakeTimerRef.current);
      }
    },
    []
  );

  const estimatedTotal = useMemo(
    () =>
      selectedItems.reduce(
        (sum, entry) => sum + Number(entry.dish.price || 0) * entry.quantity,
        0
      ),
    [selectedItems]
  );

  useEffect(() => {
    if (totalCount === 0) setOpen(false);
  }, [totalCount]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleUseCurrentGps = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocationError('GPS is not supported in this browser. You can open Google Maps and paste your link.');
      return;
    }

    setLocating(true);
    setLocationError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        setGoogleMapLink(`https://maps.google.com/?q=${lat},${lng}`);
        setLocating(false);
      },
      () => {
        setLocating(false);
        setLocationError('Could not access GPS location. Please allow location permission or open Google Maps.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const googleMapsSearchHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    venueAddress.trim() || orderConfig.defaultGoogleMapsQuery
  )}`;

  const bulletedOrderMessage = useMemo(() => {
    const dishLines = selectedItems.map(
      ({ dish, quantity }) =>
        `• ${quantity}x ${dish.name} (${formatPeso(dish.price)}/${dish.unit || 'order'}) = ${formatPeso(
          Number(dish.price || 0) * quantity
        )}`
    );

    const lines = [
      `Hello ${site.name} Catering! Here is my menu order inquiry:`,
      '',
      'EVENT & VENUE DETAILS:',
      customerName.trim() ? `• Name: ${customerName.trim()}` : null,
      customerPhone.trim() ? `• Mobile: ${customerPhone.trim()}` : null,
      `• Occasion: ${occasion || 'Not specified'}`,
      `• Target Date: ${eventDate || 'To be confirmed'}`,
      `• Exact Venue Address: ${venueAddress.trim() || 'To be provided'}`,
      googleMapLink.trim() ? `• Google Maps Pin: ${googleMapLink.trim()}` : null,
      '',
      'ORDERED DISHES:',
      ...dishLines,
      '',
      `• Estimated Total: ${formatPeso(estimatedTotal)} (Sample estimate — subject to final confirmation)`,
    ].filter((line) => line !== null);

    return lines.join('\n');
  }, [
    selectedItems,
    site.name,
    customerName,
    customerPhone,
    occasion,
    eventDate,
    venueAddress,
    googleMapLink,
    estimatedTotal,
  ]);

  const messengerHref = getMessengerHref(
    contact.messengerUrl,
    bulletedOrderMessage,
    Boolean(contact.messengerSupportsPrefill)
  );

  const primaryPhone = contact.phones?.[0];
  const primaryEmail = contact.emails?.[0]?.address || '';
  const facebookUrl =
    socials.find((s) => s.platform === 'Facebook')?.url || contact.messengerUrl;
  const smsHref = primaryPhone
    ? getSmsHref(primaryPhone.intl || primaryPhone.number, bulletedOrderMessage)
    : '';
  const telHref = primaryPhone
    ? getTelHref(primaryPhone.intl || primaryPhone.number)
    : '';
  const mailHref = primaryEmail
    ? getMailtoHref(primaryEmail, `Catering Order — ${occasion}`, bulletedOrderMessage)
    : '';

  const validateBeforeAction = () => {
    if (isRequiredComplete) return true;

    setShowValidation(true);
    setShakeActive(false);
    window.requestAnimationFrame(() => {
      setShakeActive(true);
    });
    if (shakeTimerRef.current) {
      window.clearTimeout(shakeTimerRef.current);
    }
    shakeTimerRef.current = window.setTimeout(() => {
      setShakeActive(false);
    }, 480);

    const fieldRefs = {
      occasion: occasionRef,
      name: nameRef,
      phone: phoneRef,
      venue: venueRef,
    };
    const firstKey = missingFields[0]?.key;
    const targetEl = firstKey ? fieldRefs[firstKey]?.current : null;
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      targetEl.focus({ preventScroll: true });
    }
    return false;
  };

  const getInputBorderClass = (key) =>
    showValidation && missingKeys.has(key)
      ? 'border-red-500 bg-red-50/40 ring-2 ring-red-500/20 focus:border-red-600'
      : 'border-sand bg-cream focus:border-terracotta';

  const handleCopyMessage = async () => {
    if (!validateBeforeAction()) return;
    try {
      await navigator.clipboard.writeText(bulletedOrderMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 3500);
    } catch {
      setCopied(false);
    }
  };

  const handleSendMessenger = async () => {
    try {
      await navigator.clipboard.writeText(bulletedOrderMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 4000);
    } catch {
      // Clipboard may be blocked on non-HTTPS; target link still opens
    }
  };

  const handleSendViaClick = async (e) => {
    if (!validateBeforeAction()) {
      e.preventDefault();
      return;
    }
    await handleSendMessenger();
  };

  const handleDownloadOrderImage = async () => {
    if (!validateBeforeAction()) return;
    try {
      const brandSlug = String(site.shortName || site.name || 'catering')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-');
      const refSlug = String(customerName.trim() || occasion || 'order')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-');

      await downloadOrderCardImage({
        site,
        contact,
        eyebrow: 'Menu Order Slip',
        title: occasion ? `${occasion} Order` : 'Menu Order Summary',
        details: [
          customerName.trim() ? { label: 'Customer Name', value: customerName.trim() } : null,
          customerPhone.trim() ? { label: 'Mobile Number', value: customerPhone.trim() } : null,
          { label: 'Occasion', value: occasion || 'Not specified' },
          { label: 'Target Date', value: eventDate || 'To be confirmed' },
          { label: 'Exact Venue', value: venueAddress.trim() || 'To be provided' },
          googleMapLink.trim() ? { label: 'Google Maps Pin', value: googleMapLink.trim() } : null,
        ].filter(Boolean),
        items: selectedItems.map(({ dish, quantity }) => ({
          qty: `${quantity}x`,
          name: dish.name,
          meta: `${formatPeso(dish.price)} / ${dish.unit || 'order'}`,
          subtotal: formatPeso(Number(dish.price || 0) * quantity),
        })),
        totalLabel: 'Estimated Total',
        totalText: formatPeso(estimatedTotal),
        footerNote: orderConfig.priceDisclaimer,
        filename: `${brandSlug}-${refSlug}.png`,
      });

      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 3500);
    } catch {
      setDownloaded(false);
    }
  };

  if (totalCount === 0) return null;

  return (
    <>
      {/* Floating Bottom Order Bar */}
      <div className="pointer-events-none fixed inset-x-3 bottom-24 z-40 mx-auto max-w-md lg:bottom-6">
        <div className="pointer-events-auto flex items-center justify-between gap-3 rounded-2xl border border-espresso/15 bg-espresso px-4 py-3 text-cream shadow-2xl">
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-terracotta text-cream">
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium text-champagne">
                {totalCount} {totalCount === 1 ? 'order selected' : 'orders selected'}
              </p>
              <p className="truncate font-serif text-xl font-semibold leading-tight text-cream">
                Est. {formatPeso(estimatedTotal)}
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="light"
            size="sm"
            onClick={() => setOpen(true)}
            className="shrink-0"
          >
            Review &amp; Send
          </Button>
        </div>
      </div>

      {/* Bottom Sheet / Modal for Reviewing & Sending Order to Messenger */}
      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[65] bg-espresso/60 backdrop-blur-sm"
              aria-hidden="true"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Review your menu order and send via Messenger"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 320 }}
              className="fixed inset-x-0 bottom-0 z-[70] mx-auto flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-sand bg-cream shadow-2xl sm:bottom-6 sm:rounded-3xl"
            >
              {/* Handle & Header */}
              <div className="border-b border-sand bg-cream px-5 pb-3.5 pt-3 sm:px-6">
                <div className="mx-auto mb-3 h-1 w-12 rounded-full bg-sand sm:hidden" aria-hidden="true" />
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                      Order Summary · {totalCount} {totalCount === 1 ? 'item' : 'items'}
                    </span>
                    <h2 className="truncate font-serif text-2xl font-medium text-espresso sm:text-3xl">
                      Your Selected Menu
                    </h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onClearOrder}
                      className="inline-flex h-9 items-center gap-1 rounded-full border border-sand bg-linen px-3 text-xs font-medium text-mocha hover:border-terracotta hover:text-terracotta"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Clear</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Close order summary"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-linen text-espresso hover:bg-sand/70"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
                {/* 1. Selected Dishes */}
                <div className="space-y-3">
                  <ul className="divide-y divide-sand rounded-2xl border border-sand bg-linen/40 px-4">
                    {selectedItems.map(({ dish, quantity }) => (
                      <li
                        key={dish.id}
                        className="flex items-center justify-between gap-3 py-3"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-serif text-lg font-medium text-espresso">
                            {dish.name}
                          </p>
                          <p className="text-xs text-mocha">
                            {formatPeso(dish.price)} / {dish.unit || 'order'} ·{' '}
                            <strong className="text-espresso">
                              {formatPeso(Number(dish.price || 0) * quantity)}
                            </strong>
                          </p>
                        </div>

                        <div className="inline-flex shrink-0 items-center gap-1 rounded-full border border-sand bg-cream p-0.5">
                          <button
                            type="button"
                            onClick={() => onQuantityChange(dish, quantity - 1)}
                            aria-label={`Decrease ${dish.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full text-espresso hover:bg-linen"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[1.5rem] text-center text-xs font-semibold text-espresso">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onQuantityChange(dish, quantity + 1)}
                            aria-label={`Increase ${dish.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-terracotta text-cream hover:bg-terracotta-dark"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-baseline justify-between rounded-2xl bg-espresso px-4 py-3 text-cream">
                    <span className="text-xs uppercase tracking-[0.16em] text-cream/75">
                      Estimated Total
                    </span>
                    <span className="font-serif text-2xl font-semibold text-champagne">
                      {formatPeso(estimatedTotal)}
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-muted">
                    {orderConfig.priceDisclaimer}
                  </p>
                </div>

                {/* 2. Occasion, Exact Venue & Google Maps */}
                <div className="space-y-4 rounded-2xl border border-sand bg-linen/50 p-4 sm:p-5">
                  <h3 className="font-serif text-xl font-medium text-espresso">
                    Event &amp; Venue Details
                  </h3>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <motion.div
                      animate={
                        shakeActive && missingKeys.has('occasion')
                          ? { x: [0, -8, 8, -6, 6, -3, 3, 0] }
                          : { x: 0 }
                      }
                      transition={{ duration: 0.42 }}
                    >
                      <label
                        htmlFor="order-occasion"
                        className="mb-1 block text-xs font-semibold uppercase tracking-wider text-espresso"
                      >
                        Occasion *
                      </label>
                      <select
                        ref={occasionRef}
                        id="order-occasion"
                        required
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none ${
                          occasion ? 'text-espresso' : 'text-muted'
                        } ${getInputBorderClass('occasion')}`}
                      >
                        <option value="">Select occasion...</option>
                        {events.map((ev) => (
                          <option key={ev.slug} value={ev.title}>
                            {ev.title}
                          </option>
                        ))}
                        <option value="Family Gathering / Other">
                          Family Gathering / Other
                        </option>
                      </select>
                    </motion.div>

                    <div>
                      <label
                        htmlFor="order-date"
                        className="mb-1 block text-xs font-semibold uppercase tracking-wider text-espresso"
                      >
                        Target Date
                      </label>
                      <input
                        id="order-date"
                        type="date"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="w-full rounded-xl border border-sand bg-cream px-3.5 py-2.5 text-sm text-espresso focus:border-terracotta focus:outline-none"
                      />
                    </div>

                    <motion.div
                      animate={
                        shakeActive && missingKeys.has('name')
                          ? { x: [0, -8, 8, -6, 6, -3, 3, 0] }
                          : { x: 0 }
                      }
                      transition={{ duration: 0.42 }}
                    >
                      <label
                        htmlFor="order-name"
                        className="mb-1 block text-xs font-semibold uppercase tracking-wider text-espresso"
                      >
                        Your Name *
                      </label>
                      <input
                        ref={nameRef}
                        id="order-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Maria Reyes"
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted/70 focus:outline-none ${getInputBorderClass('name')}`}
                      />
                    </motion.div>

                    <motion.div
                      animate={
                        shakeActive && missingKeys.has('phone')
                          ? { x: [0, -8, 8, -6, 6, -3, 3, 0] }
                          : { x: 0 }
                      }
                      transition={{ duration: 0.42 }}
                    >
                      <label
                        htmlFor="order-phone"
                        className="mb-1 block text-xs font-semibold uppercase tracking-wider text-espresso"
                      >
                        Mobile Number *
                      </label>
                      <input
                        ref={phoneRef}
                        id="order-phone"
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="09XX XXX XXXX"
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted/70 focus:outline-none ${getInputBorderClass('phone')}`}
                      />
                    </motion.div>
                  </div>

                  <motion.div
                    animate={
                      shakeActive && missingKeys.has('venue')
                        ? { x: [0, -8, 8, -6, 6, -3, 3, 0] }
                        : { x: 0 }
                    }
                    transition={{ duration: 0.42 }}
                  >
                    <label
                      htmlFor="order-venue"
                      className="mb-1 block text-xs font-semibold uppercase tracking-wider text-espresso"
                    >
                      Exact Venue Address *
                    </label>
                    <textarea
                      ref={venueRef}
                      id="order-venue"
                      rows={2}
                      required
                      value={venueAddress}
                      onChange={(e) => setVenueAddress(e.target.value)}
                      placeholder="House/Hall No., Street, Barangay, Municipality/City, Landmark"
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted/70 focus:outline-none ${getInputBorderClass('venue')}`}
                    />
                  </motion.div>

                  <div className="space-y-2">
                    <label
                      htmlFor="order-gmaps"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso"
                    >
                      Google Maps Link / Pin (Optional)
                    </label>
                    <input
                      id="order-gmaps"
                      type="url"
                      value={googleMapLink}
                      onChange={(e) => setGoogleMapLink(e.target.value)}
                      placeholder="Paste Google Maps link or tap Use GPS below"
                      className="w-full rounded-xl border border-sand bg-cream px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted/70 focus:border-terracotta focus:outline-none"
                    />

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={handleUseCurrentGps}
                        disabled={locating}
                        className="inline-flex items-center gap-1.5 rounded-full border border-sage/40 bg-sage-soft px-3.5 py-1.5 text-xs font-medium text-sage transition-colors hover:bg-sage hover:text-cream disabled:opacity-60"
                      >
                        <Crosshair className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{locating ? 'Getting GPS...' : 'Use Current GPS Pin'}</span>
                      </button>

                      <a
                        href={googleMapsSearchHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-cream px-3.5 py-1.5 text-xs font-medium text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
                      >
                        <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                        <span>Open Google Maps</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>

                    {locationError ? (
                      <p className="text-xs text-terracotta-dark">{locationError}</p>
                    ) : null}
                  </div>
                </div>

                {/* 3. Bulleted Order Preview */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Bulleted Order Preview
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1 text-xs font-medium text-terracotta hover:underline"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                          <span className="text-sage">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Bulleted Text</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap rounded-2xl border border-sand bg-linen/60 p-4 font-sans text-xs leading-relaxed text-espresso">
                    {bulletedOrderMessage}
                  </pre>
                </div>
              </div>

              {/* Sticky Footer Action */}
              <div className="space-y-3 border-t border-sand bg-cream px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3.5 sm:px-6 sm:pb-4">
                {showValidation && !isRequiredComplete ? (
                  <p className="rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-center text-[11px] font-medium text-red-700">
                    Please fill in required (*): {missingRequiredFields.join(', ')}
                  </p>
                ) : null}

                <motion.div
                  animate={
                    shakeActive && !isRequiredComplete
                      ? { x: [0, -7, 7, -5, 5, 0] }
                      : { x: 0 }
                  }
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-2 gap-2.5"
                >
                  <Button
                    type="button"
                    variant={copied ? 'secondary' : 'primary'}
                    size="md"
                    onClick={handleCopyMessage}
                    className={`w-full ${
                      copied ? 'border-sage bg-sage-soft text-sage hover:bg-sage-soft' : ''
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Copied Text!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Order</span>
                      </>
                    )}
                  </Button>

                  <Button
                    type="button"
                    variant="secondary"
                    size="md"
                    onClick={handleDownloadOrderImage}
                    className={`w-full ${
                      downloaded ? 'border-sage bg-sage-soft text-sage hover:bg-sage-soft' : ''
                    }`}
                  >
                    {downloaded ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Image Saved!</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Download Image</span>
                      </>
                    )}
                  </Button>
                </motion.div>

                <div className="space-y-2">
                  <p className="text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Send via (auto-copies text &amp; redirects)
                  </p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {smsHref ? (
                      <a
                        href={smsHref}
                        onClick={handleSendViaClick}
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-sand bg-linen/70 px-3 text-xs font-semibold text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
                      >
                        <MessageSquare className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                        <span>SMS ({primaryPhone.number})</span>
                      </a>
                    ) : null}

                    {facebookUrl ? (
                      <a
                        href={facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleSendViaClick}
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-sand bg-linen/70 px-3 text-xs font-semibold text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
                      >
                        <ExternalLink className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                        <span>Owner FB</span>
                      </a>
                    ) : null}

                    {contact.messengerUrl ? (
                      <a
                        href={messengerHref}
                        onClick={handleSendViaClick}
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-sand bg-linen/70 px-3 text-xs font-semibold text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                        <span>Messenger</span>
                      </a>
                    ) : null}

                    {mailHref ? (
                      <a
                        href={mailHref}
                        onClick={handleSendViaClick}
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-sand bg-linen/70 px-3 text-xs font-semibold text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
                      >
                        <Mail className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                        <span>Email</span>
                      </a>
                    ) : telHref ? (
                      <a
                        href={telHref}
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-sand bg-linen/70 px-3 text-xs font-semibold text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
                      >
                        <Phone className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                        <span>Call</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
