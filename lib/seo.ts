import type { Metadata } from 'next';
import { BOOK_URL, DEFAULT_DESCRIPTION, SITE_URL } from './site';

export { BOOK_URL, DEFAULT_DESCRIPTION, SITE_URL };
export const SITE_NAME = 'Solomon Media Group';
export const BOOKING_URL = BOOK_URL;

export function absoluteUrl(path = '/') {
  if (!path || path === '/') return SITE_URL;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  const ogTitle = absoluteTitle || title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: 'en_US',
      title: ogTitle,
      description,
      url,
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
    },
  };
}

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'LocalBusiness'],
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      email: 'info@solomedia.group',
      description: DEFAULT_DESCRIPTION,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Wichita',
        addressRegion: 'KS',
        addressCountry: 'US',
      },
      areaServed: {
        '@type': 'Country',
        name: 'United States',
      },
      founder: {
        '@type': 'Person',
        name: 'Yosiah Smith',
      },
      sameAs: [
        'https://www.facebook.com/SolomonMediaGroupLLC',
        'https://x.com/solomedia_group',
        'https://www.tiktok.com/@solomedia.group',
        'https://www.youtube.com/@SolomonMediaGroup',
        'https://www.instagram.com/solomon_media_group',
      ],
    },
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/services/sarah#service`,
      name: 'Sarah AI Receptionist',
      serviceType: 'AI receptionist and answering service',
      url: `${SITE_URL}/services/sarah`,
      description:
        'Sarah is Solomon Media Group’s AI receptionist for local businesses. She answers inbound calls, handles routine questions, books appointments, and routes urgent conversations.',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: {
        '@type': 'Country',
        name: 'United States',
      },
      audience: {
        '@type': 'BusinessAudience',
        audienceType: 'Local businesses',
      },
    },
  ],
};
