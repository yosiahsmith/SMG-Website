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
  const lastModified = new Date();
  return paths.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: path === '' || path === '/services/sarah' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path === '/services/sarah' ? 0.9 : 0.7,
  }));
}
