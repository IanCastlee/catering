import React from 'react';
import { Check, Copy, Download } from 'lucide-react';

/**
 * Dual inquiry action buttons shared across Menu, Package, and Contact flows:
 * 1) Download inquiry (send via fb messenger)
 * 2) Copy Inquiry details (send via text message)
 */
export default function OrderActionButtons({
  downloaded = false,
  copied = false,
  onDownload,
  onCopy,
}) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-2.5">
      <button
        type="button"
        onClick={onDownload}
        className={`flex w-full items-center justify-center gap-2.5 rounded-2xl border px-4 py-2.5 text-left transition-all active:scale-[0.99] ${
          downloaded
            ? 'border-sage bg-sage-soft text-sage'
            : 'border-terracotta bg-terracotta text-cream shadow-card hover:bg-terracotta-dark'
        }`}
      >
        {downloaded ? (
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}
        <span className="flex flex-col leading-tight">
          <span className="text-xs font-semibold sm:text-[13px]">
            {downloaded ? 'Inquiry Downloaded!' : 'Download inquiry'}
          </span>
          <span className={`text-[10px] ${downloaded ? 'text-sage/90' : 'text-cream/85'}`}>
            (send via fb messenger)
          </span>
        </span>
      </button>

      <button
        type="button"
        onClick={onCopy}
        className={`flex w-full items-center justify-center gap-2.5 rounded-2xl border px-4 py-2.5 text-left transition-all active:scale-[0.99] ${
          copied
            ? 'border-sage bg-sage-soft text-sage'
            : 'border-sand bg-linen/80 text-espresso hover:border-terracotta'
        }`}
      >
        {copied ? (
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
        )}
        <span className="flex flex-col leading-tight">
          <span className="text-xs font-semibold sm:text-[13px]">
            {copied ? 'Inquiry Copied!' : 'Copy Inquiry details'}
          </span>
          <span className={`text-[10px] ${copied ? 'text-sage/90' : 'text-muted'}`}>
            (send via text message)
          </span>
        </span>
      </button>
    </div>
  );
}
