import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Crosshair,
  ExternalLink,
  MapPin,
  Package,
  Users,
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
import { getMessengerHref, getSmsHref } from '../../utils/index.js';
import { downloadOrderCardImage } from '../../utils/orderCardImage.js';
import OrderActionButtons from '../molecules/OrderActionButtons.jsx';
import OrderChannelsRow from '../molecules/OrderChannelsRow.jsx';

export default function PackageOrderSheet({
  selectedPackage = null,
  open = false,
  onClose,
  site = siteInfo,
  contact = contactInfo,
  events = eventTypes,
  socials = socialLinks,
  orderConfig = menuOrderConfig,
}) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [occasion, setOccasion] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [venueAddress, setVenueAddress] = useState('');
  const [googleMapLink, setGoogleMapLink] = useState('');
  const [dishNotes, setDishNotes] = useState('');
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [hasDownloadedOrder, setHasDownloadedOrder] = useState(false);
  const [hasCopiedOrder, setHasCopiedOrder] = useState(false);
  const [showValidation, setShowValidation] = useState(false);
  const [shakeActive, setShakeActive] = useState(false);

  const occasionRef = useRef(null);
  const nameRef = useRef(null);
  const phoneRef = useRef(null);
  const venueRef = useRef(null);
  const shakeTimerRef = useRef(null);

  useEffect(() => {
    setHasDownloadedOrder(false);
    setHasCopiedOrder(false);
    setShowValidation(false);
    setShakeActive(false);
  }, [selectedPackage?.slug]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(
    () => () => {
      if (shakeTimerRef.current) {
        window.clearTimeout(shakeTimerRef.current);
      }
    },
    []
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

  const bulletedPackageMessage = useMemo(() => {
    if (!selectedPackage) return '';
    const lines = [
      `Hello ${site.name} Catering! Here is my catering package inquiry:`,
      '',
      'SELECTED PACKAGE:',
      `• Package: ${selectedPackage.name}`,
      `• Guide Capacity: ${selectedPackage.guestRange}`,
      `• Coverage: ${selectedPackage.dishCount}`,
      guestCount.trim() ? `• Estimated Guests: ${guestCount.trim()}` : null,
      '',
      'EVENT & VENUE DETAILS:',
      customerName.trim() ? `• Name: ${customerName.trim()}` : null,
      customerPhone.trim() ? `• Mobile: ${customerPhone.trim()}` : null,
      occasion ? `• Occasion: ${occasion}` : '• Occasion: Not selected',
      `• Target Date: ${eventDate || 'To be confirmed'}`,
      `• Exact Venue Address: ${venueAddress.trim() || 'To be provided'}`,
      googleMapLink.trim() ? `• Google Maps Pin: ${googleMapLink.trim()}` : null,
      dishNotes.trim() ? `• Preferred Dishes / Notes: ${dishNotes.trim()}` : null,
    ].filter((line) => line !== null);

    return lines.join('\n');
  }, [
    selectedPackage,
    site.name,
    guestCount,
    customerName,
    customerPhone,
    occasion,
    eventDate,
    venueAddress,
    googleMapLink,
    dishNotes,
  ]);

  const messengerHref = getMessengerHref(
    contact.messengerUrl,
    bulletedPackageMessage,
    Boolean(contact.messengerSupportsPrefill)
  );

  const primaryPhone = contact.phones?.[0];
  const facebookUrl =
    socials.find((s) => s.platform === 'Facebook')?.url || contact.messengerUrl;
  const smsHref = primaryPhone
    ? getSmsHref(primaryPhone.intl || primaryPhone.number, bulletedPackageMessage)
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
      await navigator.clipboard.writeText(bulletedPackageMessage);
      setHasCopiedOrder(true);
      setCopied(true);
      setTimeout(() => setCopied(false), 3500);
    } catch {
      setHasCopiedOrder(true);
      setCopied(false);
    }
  };

  const handleSendViaClick = async (e) => {
    if (!validateBeforeAction()) {
      e.preventDefault();
      return;
    }
    try {
      await navigator.clipboard.writeText(bulletedPackageMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 4000);
    } catch {
      // Clipboard may be blocked on non-HTTPS; target link still opens
    }
  };

  const handleDownloadOrderImage = async () => {
    if (!selectedPackage || !validateBeforeAction()) return;
    try {
      const brandSlug = String(site.shortName || site.name || 'catering')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-');
      const refSlug = String(customerName.trim() || selectedPackage.slug || 'package')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-');

      await downloadOrderCardImage({
        site,
        contact,
        eyebrow: 'Package Order Slip',
        title: selectedPackage.name,
        details: [
          customerName.trim() ? { label: 'Customer Name', value: customerName.trim() } : null,
          customerPhone.trim() ? { label: 'Mobile Number', value: customerPhone.trim() } : null,
          { label: 'Occasion', value: occasion || 'Not specified' },
          { label: 'Target Date', value: eventDate || 'To be confirmed' },
          guestCount.trim() ? { label: 'Estimated Guests', value: guestCount.trim() } : null,
          { label: 'Exact Venue', value: venueAddress.trim() || 'To be provided' },
          googleMapLink.trim() ? { label: 'Google Maps Pin', value: googleMapLink.trim() } : null,
          dishNotes.trim() ? { label: 'Dish Notes', value: dishNotes.trim() } : null,
        ].filter(Boolean),
        items: [
          {
            qty: '1x',
            name: selectedPackage.name,
            meta: `${selectedPackage.guestRange} • ${selectedPackage.dishCount}`,
            subtotal: selectedPackage.price,
          },
        ],
        totalLabel: 'Package Rate',
        totalText: selectedPackage.price,
        footerNote: selectedPackage.notes || orderConfig.priceDisclaimer,
        filename: `${brandSlug}-package-${refSlug}.png`,
      });

      setHasDownloadedOrder(true);
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 3500);
    } catch {
      setDownloaded(false);
    }
  };

  if (!selectedPackage) return null;

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[65] bg-espresso/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Order package ${selectedPackage.name}`}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            className="fixed inset-x-0 bottom-0 z-[70] mx-auto flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-sand bg-cream shadow-2xl sm:bottom-6 sm:rounded-3xl"
          >
            {/* Header */}
            <div className="border-b border-sand bg-cream px-5 pb-3.5 pt-3 sm:px-6">
              <div className="mx-auto mb-3 h-1 w-12 rounded-full bg-sand sm:hidden" aria-hidden="true" />
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                    <Package className="h-3 w-3" aria-hidden="true" />
                    Selected Catering Package
                  </span>
                  <h2 className="truncate font-serif text-2xl font-medium text-espresso sm:text-3xl">
                    {selectedPackage.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close package inquiry"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-linen text-espresso hover:bg-sand/70"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
              {/* 1. Selected Package Overview */}
              <div className="rounded-2xl border border-sand bg-linen/50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sage">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    {selectedPackage.guestRange}
                  </span>
                  <span className="font-serif text-base font-semibold text-terracotta-dark">
                    {selectedPackage.price}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-espresso">
                  {selectedPackage.dishCount}
                </p>
              </div>

              {/* 2. Event & Venue Details */}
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
                      htmlFor="pkg-occasion"
                      className="mb-1 block text-xs font-semibold uppercase tracking-wider text-espresso"
                    >
                      Occasion *
                    </label>
                    <select
                      ref={occasionRef}
                      id="pkg-occasion"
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
                      htmlFor="pkg-date"
                      className="mb-1 block text-xs font-semibold uppercase tracking-wider text-espresso"
                    >
                      Target Date
                    </label>
                    <input
                      id="pkg-date"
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
                      htmlFor="pkg-name"
                      className="mb-1 block text-xs font-semibold uppercase tracking-wider text-espresso"
                    >
                      Your Name *
                    </label>
                    <input
                      ref={nameRef}
                      id="pkg-name"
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
                      htmlFor="pkg-phone"
                      className="mb-1 block text-xs font-semibold uppercase tracking-wider text-espresso"
                    >
                      Mobile Number *
                    </label>
                    <input
                      ref={phoneRef}
                      id="pkg-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="09XX XXX XXXX"
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted/70 focus:outline-none ${getInputBorderClass('phone')}`}
                    />
                  </motion.div>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="pkg-guests"
                      className="mb-1 block text-xs font-semibold uppercase tracking-wider text-espresso"
                    >
                      Estimated Guests (Optional)
                    </label>
                    <input
                      id="pkg-guests"
                      type="text"
                      value={guestCount}
                      onChange={(e) => setGuestCount(e.target.value)}
                      placeholder={selectedPackage.guestRange}
                      className="w-full rounded-xl border border-sand bg-cream px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted/70 focus:border-terracotta focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pkg-notes"
                      className="mb-1 block text-xs font-semibold uppercase tracking-wider text-espresso"
                    >
                      Preferred Dishes / Requests
                    </label>
                    <input
                      id="pkg-notes"
                      type="text"
                      value={dishNotes}
                      onChange={(e) => setDishNotes(e.target.value)}
                      placeholder="e.g. Mild Laing, with tables & chairs"
                      className="w-full rounded-xl border border-sand bg-cream px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted/70 focus:border-terracotta focus:outline-none"
                    />
                  </div>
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
                    htmlFor="pkg-venue"
                    className="mb-1 block text-xs font-semibold uppercase tracking-wider text-espresso"
                  >
                    Exact Venue Address *
                  </label>
                  <textarea
                    ref={venueRef}
                    id="pkg-venue"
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
                    htmlFor="pkg-gmaps"
                    className="block text-xs font-semibold uppercase tracking-wider text-espresso"
                  >
                    Google Maps Link / Pin (Optional)
                  </label>
                  <input
                    id="pkg-gmaps"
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

              {/* 3. Bulleted Preview */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Package Inquiry Preview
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
                        <span>Copy Text</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap rounded-2xl border border-sand bg-linen/60 p-4 font-sans text-xs leading-relaxed text-espresso">
                  {bulletedPackageMessage}
                </pre>
              </div>
            </div>

            {/* Sticky Footer */}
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
              >
                <OrderActionButtons
                  downloaded={downloaded}
                  copied={copied}
                  onDownload={handleDownloadOrderImage}
                  onCopy={handleCopyMessage}
                />
              </motion.div>

              {(hasDownloadedOrder || hasCopiedOrder) && isRequiredComplete ? (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
                  <OrderChannelsRow
                    mode={
                      hasDownloadedOrder && hasCopiedOrder
                        ? 'all'
                        : hasDownloadedOrder
                          ? 'fb'
                          : 'sms'
                    }
                    smsHref={smsHref}
                    primaryPhoneNumber={primaryPhone?.number || ''}
                    facebookUrl={facebookUrl}
                    messengerUrl={contact.messengerUrl}
                    messengerHref={messengerHref}
                    brandName={site.name}
                    onChannelClick={handleSendViaClick}
                  />
                </motion.div>
              ) : null}
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
