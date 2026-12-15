import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { eventTypes, packages, siteInfo } from '../src/data/dummyData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const publicDir = resolve(__dirname, '../public');

mkdirSync(publicDir, { recursive: true });

const baseUrl = String(siteInfo.siteUrl || '').replace(/\/+$/, '');
const today = new Date().toISOString().split('T')[0];

const staticRoutes = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/menu', changefreq: 'weekly', priority: '0.9' },
  { path: '/packages', changefreq: 'weekly', priority: '0.9' },
  { path: '/availability', changefreq: 'weekly', priority: '0.9' },
  { path: '/events', changefreq: 'weekly', priority: '0.9' },
  { path: '/gallery', changefreq: 'monthly', priority: '0.8' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/contact', changefreq: 'monthly', priority: '0.9' },
];

const packageRoutes = packages.map((pkg) => ({
  path: `/packages/${pkg.slug}`,
  changefreq: 'monthly',
  priority: '0.8',
}));

const eventRoutes = eventTypes.map((ev) => ({
  path: `/events/${ev.slug}`,
  changefreq: 'monthly',
  priority: '0.8',
}));

const allRoutes = [...staticRoutes, ...packageRoutes, ...eventRoutes];

const xmlEntries = allRoutes
  .map((route) => {
    const loc = route.path === '/' ? `${baseUrl}/` : `${baseUrl}${route.path}`;
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      `    <changefreq>${route.changefreq}</changefreq>`,
      `    <priority>${route.priority}</priority>`,
      '  </url>',
    ].join('\n');
  })
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlEntries}
</urlset>
`;

const robotsTxt = `# Generated from src/data/dummyData.js for ${siteInfo.name}
User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;

writeFileSync(resolve(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
writeFileSync(resolve(publicDir, 'robots.txt'), robotsTxt, 'utf8');

console.log(
  `Generated public/sitemap.xml (${allRoutes.length} URLs) and public/robots.txt for ${baseUrl}`
);
