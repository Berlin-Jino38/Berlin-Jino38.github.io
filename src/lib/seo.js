import { site } from './site.js';
import { profile } from '../data/profile.js';
import { skills } from '../data/skills.js';

export function productionOrigin(value = site.productionUrl) {
  if (!value) return null;
  const url = new URL(value);
  const hostname = url.hostname;
  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    /^(localhost|127\.|0\.|10\.|192\.168\.|\[::1\])/.test(hostname) ||
    /(^|\.)(example\.(com|org|net)|invalid|test|example|localhost)$/.test(hostname)
  )
    throw new Error(
      'Production SEO requires an approved public HTTPS URL, never a local or placeholder origin.',
    );
  return url.href.endsWith('/') ? url.href : `${url.href}/`;
}

export function absoluteSiteUrl(path, origin) {
  return new URL(path.replace(/^\//, ''), origin).href;
}

export function createMetadata(value = site.productionUrl) {
  const origin = productionOrigin(value);
  return {
    title: site.title,
    description: site.description,
    keywords: site.keywords,
    authors: [{ name: profile.name }],
    creator: profile.name,
    publisher: profile.name,
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/icons/bj-16.png', sizes: '16x16', type: 'image/png' },
        { url: '/icons/bj-32.png', sizes: '32x32', type: 'image/png' },
        { url: '/icons/bj-192.png', sizes: '192x192', type: 'image/png' },
      ],
      apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    openGraph: {
      title: site.title,
      description: site.description,
      siteName: profile.name,
      type: 'website',
      locale: 'en_IN',
      ...(origin && {
        url: origin,
        images: [
          {
            url: absoluteSiteUrl(site.socialImage.path, origin),
            width: site.socialImage.width,
            height: site.socialImage.height,
            type: site.socialImage.type,
            alt: site.socialImage.alt,
          },
        ],
      }),
    },
    twitter: {
      card: 'summary_large_image',
      title: site.title,
      description: site.description,
      ...(origin && {
        images: [
          { url: absoluteSiteUrl(site.socialImage.path, origin), alt: site.socialImage.alt },
        ],
      }),
    },
    ...(origin && { metadataBase: new URL(origin), alternates: { canonical: origin } }),
  };
}

export function createStructuredData(value = site.productionUrl) {
  const origin = productionOrigin(value);
  const person = {
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    knowsAbout: skills.flatMap((group) => group.items),
    sameAs: profile.socialLinks.filter((link) => link.id !== 'email').map((link) => link.href),
    ...(origin && {
      '@id': `${origin}#person`,
      url: origin,
      image: absoluteSiteUrl(profile.portrait.src, origin),
    }),
  };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        name: site.title,
        mainEntity: person,
        ...(origin && {
          '@id': `${origin}#profile`,
          url: origin,
          isPartOf: { '@id': `${origin}#website` },
        }),
      },
      {
        '@type': 'WebSite',
        name: profile.name,
        description: site.description,
        inLanguage: 'en',
        author: origin
          ? { '@id': `${origin}#person` }
          : { '@type': 'Person', name: profile.name, sameAs: person.sameAs },
        ...(origin && { '@id': `${origin}#website`, url: origin }),
      },
    ],
  };
}

export function serializeStructuredData(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

// A single canonical document; section anchors are not separate pages.
export function createSitemapEntries(value = site.productionUrl) {
  const origin = productionOrigin(value);
  return origin ? [{ url: origin, changeFrequency: 'monthly' }] : [];
}

export function createRobots(
  sitemapUrl = site.productionUrl && absoluteSiteUrl('/sitemap.xml', productionOrigin()),
) {
  return { rules: { userAgent: '*', allow: '/' }, ...(sitemapUrl && { sitemap: sitemapUrl }) };
}
