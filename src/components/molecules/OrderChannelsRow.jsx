import React from 'react';
import { ExternalLink, MessageCircle, MessageSquare } from 'lucide-react';

/**
 * Shared Facebook / Messenger + Text (SMS) action bar displayed once the customer
 * downloads the inquiry image (FB/Messenger) or copies inquiry text (Text message).
 */
export default function OrderChannelsRow({
  mode = 'all', // 'fb' | 'sms' | 'all'
  smsHref = '',
  primaryPhoneNumber = '',
  facebookUrl = '',
  messengerUrl = '',
  messengerHref = '',
  brandName = '',
  onChannelClick,
}) {
  const showSms = (mode === 'sms' || mode === 'all') && Boolean(smsHref);
  const showFb = (mode === 'fb' || mode === 'all') && Boolean(facebookUrl);
  const showMessenger = (mode === 'fb' || mode === 'all') && Boolean(messengerUrl);
  const visibleCount = [showSms, showFb, showMessenger].filter(Boolean).length;

  if (visibleCount === 0) return null;

  const gridColsClass =
    visibleCount === 1 ? 'grid-cols-1' : visibleCount === 2 ? 'grid-cols-2' : 'grid-cols-3';

  const noteCopy =
    mode === 'sms'
      ? 'Inquiry details copied! Open Text below and paste to send.'
      : mode === 'fb'
        ? `Please send your downloaded inquiry image to ${brandName ? `${brandName}'s` : 'our'} Facebook or Messenger.`
        : `Please send your downloaded inquiry image to ${brandName ? `${brandName}'s` : 'our'} Facebook / Messenger, or paste the copied details via Text.`;

  return (
    <div className="space-y-2.5">
      <div className="rounded-xl border border-terracotta/25 bg-linen/90 px-3 py-2 text-center text-[11px] leading-snug text-espresso">
        <span className="font-semibold text-terracotta-dark">Note:</span> {noteCopy}
      </div>

      <p className="text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
        Send via:
      </p>

      <div className={`grid ${gridColsClass} gap-2`}>
        {showSms ? (
          <a
            href={smsHref}
            onClick={onChannelClick}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-sand bg-linen/70 px-2.5 text-xs font-semibold text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
          >
            <MessageSquare className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
            <span className="truncate">
              Text message{primaryPhoneNumber ? ` (${primaryPhoneNumber})` : ''}
            </span>
          </a>
        ) : null}

        {showFb ? (
          <a
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onChannelClick}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-sand bg-linen/70 px-2.5 text-xs font-semibold text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
          >
            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
            <span className="truncate">Facebook</span>
          </a>
        ) : null}

        {showMessenger ? (
          <a
            href={messengerHref}
            onClick={onChannelClick}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-sand bg-linen/70 px-2.5 text-xs font-semibold text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
            <span className="truncate">Messenger</span>
          </a>
        ) : null}
      </div>
    </div>
  );
}
