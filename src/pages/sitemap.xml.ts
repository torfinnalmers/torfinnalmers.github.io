import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { isPublishableCase } from '../lib/content-schema';

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const GET: APIRoute = async ({ site }) => {
  const origin = (site?.toString() || 'https://torfinn.work').replace(/\/$/, '');
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const rootUrl = `${origin}${base}`;

  const publishedCases = (await getCollection('cases'))
    .filter((entry) => isPublishableCase(entry.data))
    .sort((a, b) => a.data.order - b.data.order);

  const paths = [
    '/',
    '/how-i-build-with-ai/',
    '/about/',
    '/system/',
    ...publishedCases.map((entry) => `/cases/${entry.id}/`),
  ];

  const urls = paths
    .map((routePath) => `  <url>\n    <loc>${escapeXml(`${rootUrl}${routePath}`)}</loc>\n  </url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
