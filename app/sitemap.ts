import type { MetadataRoute } from 'next';
import { SITE_URL } from '../lib/site';

const paths = [
  '',
  '/services',
  '/services/sarah',
  '/services/lead-generation',
  '/how-it-works',
  '/about',
  '/team',
  '/careers',
  '/careers/apply',
  '/contact',
  '/get-started',
  '/privacy',
  '/terms',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
  }));
}
