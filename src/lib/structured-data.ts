import { SITE } from './site-data';

export function personJsonLd(origin: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE.name,
    jobTitle: SITE.role,
    description: SITE.metaDescription,
    url: `${origin}/`,
    sameAs: [SITE.links.linkedin, SITE.links.github],
    homeLocation: {
      '@type': 'Place',
      name: SITE.location,
    },
    knowsLanguage: [...SITE.languages],
  };
}

export function websiteJsonLd(origin: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `${SITE.name} — ${SITE.role}`,
    url: `${origin}/`,
    description: SITE.metaDescription,
    inLanguage: 'en',
    author: {
      '@type': 'Person',
      name: SITE.name,
      url: `${origin}/`,
    },
  };
}

export function articleJsonLd(
  origin: string,
  params: { headline: string; description: string; path: string }
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: params.headline,
    description: params.description,
    url: `${origin}${params.path}`,
    inLanguage: 'en',
    image: `${origin}/og-image.png`,
    author: {
      '@type': 'Person',
      name: SITE.name,
      url: `${origin}/`,
    },
  };
}
