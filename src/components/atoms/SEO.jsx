import React from 'react';
import { Head } from 'vite-react-ssg';
import { seoDefaults, siteInfo } from '../../data/dummyData.js';
import { getFullUrl } from '../../utils/index.js';

/**
 * Per-route SEO meta tags powered by vite-react-ssg <Head> and dummyData.
 */
export default function SEO({
  title,
  description,
  path = '/',
  image,
  keywords,
  type = 'website',
  rawTitle = false,
  noindex = false,
  site = siteInfo,
  defaults = seoDefaults,
}) {
  const routeMeta = defaults.routes?.[path] || {};
  const resolvedBaseTitle = title || routeMeta.title || defaults.defaultTitle;
  const formattedTitle =
    rawTitle || path === '/' || resolvedBaseTitle.includes(site.name)
      ? resolvedBaseTitle
      : defaults.titleTemplate.replace('%s', resolvedBaseTitle);

  const resolvedDescription =
    description || routeMeta.description || defaults.defaultDescription || site.description;
  const resolvedUrl = getFullUrl(path, site.siteUrl);
  const resolvedImage = image?.src || site.defaultOgImage?.src || '';
  const resolvedKeywords = (keywords || defaults.keywords || []).join(', ');

  return (
    <Head>
      <html lang={site.language || 'en-PH'} />
      <title>{formattedTitle}</title>
      <meta name="description" content={resolvedDescription} />
      {resolvedKeywords ? <meta name="keywords" content={resolvedKeywords} /> : null}
      <link rel="canonical" href={resolvedUrl} />
      {noindex ? <meta name="robots" content="noindex,nofollow" /> : null}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:locale" content={site.language?.replace('-', '_') || 'en_PH'} />
      <meta property="og:title" content={formattedTitle} />
      <meta property="og:description" content={resolvedDescription} />
      <meta property="og:url" content={resolvedUrl} />
      {resolvedImage ? <meta property="og:image" content={resolvedImage} /> : null}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={formattedTitle} />
      <meta name="twitter:description" content={resolvedDescription} />
      {resolvedImage ? <meta name="twitter:image" content={resolvedImage} /> : null}
    </Head>
  );
}
