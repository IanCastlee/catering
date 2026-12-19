import React, { useEffect, useRef, useState } from 'react';
import { Head } from 'vite-react-ssg';
import { UtensilsCrossed } from 'lucide-react';

function buildUnsplashSrcSet(url) {
  if (!url || !url.includes('images.unsplash.com/')) return undefined;
  try {
    const parsed = new URL(url);
    const widths = [240, 480, 720, 1080, 1400];
    return widths
      .map((w) => {
        const clone = new URL(parsed.toString());
        clone.searchParams.set('w', String(w));
        if (!clone.searchParams.has('q')) clone.searchParams.set('q', '72');
        return `${clone.toString()} ${w}w`;
      })
      .join(', ');
  } catch {
    return undefined;
  }
}

/**
 * Editorial image atom with explicit dimensions, lazy loading by default,
 * hero preloading support, soft tinted placeholder, responsive srcSet, and graceful fallback.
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
  const responsiveSrcSet = buildUnsplashSrcSet(resolvedSrc);

  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [resolvedSrc]);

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
            ref={imgRef}
            src={resolvedSrc}
            srcSet={responsiveSrcSet}
            sizes={responsiveSrcSet ? sizes || '(max-width: 640px) 92vw, 480px' : sizes}
            alt={resolvedAlt}
            width={resolvedWidth}
            height={resolvedHeight}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            fetchpriority={eager ? 'high' : undefined}
            onLoad={() => setLoaded(true)}
            onError={() => {
              setFailed(true);
              setLoaded(true);
            }}
            className={`h-full w-full object-cover transition-opacity duration-300 ${
              loaded ? 'opacity-100' : 'opacity-0'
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
