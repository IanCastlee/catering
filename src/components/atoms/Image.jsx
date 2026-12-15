import React, { useState } from 'react';
import { Head } from 'vite-react-ssg';
import { UtensilsCrossed } from 'lucide-react';

/**
 * Editorial image atom with explicit dimensions, lazy loading by default,
 * hero preloading support, soft blurred/tinted placeholder, and graceful fallback.
 */
export default function Image({
  image,
  src,
  alt,
  width,
  height,
  className = '',
  imgClassName = '',
  eager = false,
  preload = false,
  aspectClass = '',
  sizes,
}) {
  const resolvedSrc = image?.src ?? src ?? '';
  const resolvedAlt = image?.alt ?? alt ?? '';
  const resolvedWidth = image?.width ?? width;
  const resolvedHeight = image?.height ?? height;

  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <>
      {preload && resolvedSrc ? (
        <Head>
          <link rel="preload" as="image" href={resolvedSrc} />
        </Head>
      ) : null}

      <div
        className={`relative overflow-hidden bg-sand/60 ${aspectClass} ${className}`}
      >
        {!loaded && !failed ? (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-linen via-sand/70 to-linen animate-pulse"
          />
        ) : null}

        {!failed && resolvedSrc ? (
          <img
            src={resolvedSrc}
            alt={resolvedAlt}
            width={resolvedWidth}
            height={resolvedHeight}
            loading={eager ? 'eager' : 'lazy'}
            decoding={eager ? 'sync' : 'async'}
            fetchpriority={eager ? 'high' : undefined}
            sizes={sizes}
            onLoad={() => setLoaded(true)}
            onError={() => {
              setFailed(true);
              setLoaded(true);
            }}
            className={`h-full w-full object-cover transition-all duration-700 ${
              loaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-[1.02] blur-sm'
            } ${imgClassName}`}
          />
        ) : (
          <div
            role="img"
            aria-label={resolvedAlt || 'Culinary spread preview'}
            className="flex h-full min-h-[180px] w-full flex-col items-center justify-center gap-2 bg-linen px-4 py-6 text-center text-muted"
          >
            <UtensilsCrossed className="h-7 w-7 text-terracotta/70" strokeWidth={1.5} />
            <span className="max-w-[22ch] text-xs leading-relaxed">
              {resolvedAlt || 'Photo unavailable'}
            </span>
          </div>
        )}
      </div>
    </>
  );
}
