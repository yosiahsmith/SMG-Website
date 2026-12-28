import type { Metadata } from 'next';

import { pageMetadata } from '../../../lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Job Application',
  description: 'Apply to join Solomon Media Group. General applications and current positions are welcome.',
  path: '/careers/apply',
});

export default function ApplicationLayout({ children }: { children: React.ReactNode }) {
  return children;
}
