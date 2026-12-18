import { siteInfo } from '../data/dummyData.js';

/**
 * Build a sanitized tel: URI from an international or local phone string.
 */
export function getTelHref(intlOrNumber = '') {
  const cleaned = String(intlOrNumber).replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : '#';
}

/**
 * Build an sms: URI with optional pre-filled body text.
 */
export function getSmsHref(intlOrNumber = '', message = '') {
  const cleaned = String(intlOrNumber).replace(/[^\d+]/g, '');
  if (!cleaned) return '#';
  return message ? `sms:${cleaned}?body=${encodeURIComponent(message)}` : `sms:${cleaned}`;
}

/**
 * Build a mailto: URI with optional subject and body parameters.
 */
export function getMailtoHref(address = '', subject = '', body = '') {
  if (!address) return '#';
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return query ? `mailto:${address}?${query}` : `mailto:${address}`;
}

/**
 * Build a WhatsApp wa.me URI from an international phone number and optional message.
 */
export function getWhatsAppHref(intl = '', message = '') {
  const digits = String(intl).replace(/\D/g, '');
  if (!digits) return '#';
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * Build a Viber URI from an international phone number.
 */
export function getViberHref(intl = '') {
  const cleaned = String(intl).replace(/[^\d+]/g, '');
  return cleaned ? `viber://chat?number=${encodeURIComponent(cleaned)}` : '#';
}

/**
 * Build a Messenger URI. Only appends ?text= when supportsPrefill is true (official Facebook Pages),
 * because Meta redirects personal profile m.me/?text= links back to the user profile.
 */
export function getMessengerHref(baseUrl = '', message = '', supportsPrefill = false) {
  if (!baseUrl) return '#';
  if (!message || !supportsPrefill) return baseUrl;
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}text=${encodeURIComponent(message)}`;
}

/**
 * Format numeric PHP price cleanly (e.g. ₱1,350).
 */
export function formatPeso(amount = 0) {
  const num = Number(amount);
  if (!Number.isFinite(num)) return '';
  return `₱${num.toLocaleString('en-PH')}`;
}

/**
 * Build an absolute canonical URL from a route path and optional siteUrl override.
 */
export function getFullUrl(path = '/', baseUrl = siteInfo.siteUrl) {
  const normalizedBase = String(baseUrl || '').replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  if (normalizedPath === '/') return `${normalizedBase}/`;
  return `${normalizedBase}${normalizedPath.replace(/\/+$/, '')}`;
}

/**
 * Format locationInfo into a single readable address line.
 */
export function formatAddress(locationInfo = {}) {
  const parts = [
    locationInfo.streetAddress,
    locationInfo.barangay,
    locationInfo.city,
    locationInfo.province,
    locationInfo.postalCode,
    locationInfo.country,
  ].filter(Boolean);
  return parts.join(', ');
}

/**
 * Format a phone entry from contactInfo.phones showing carrier or label alongside the number.
 */
export function formatPhone(phone = {}) {
  if (!phone || !phone.number) return '';
  const prefix = phone.carrier || phone.label;
  return prefix ? `${prefix}: ${phone.number}` : phone.number;
}
