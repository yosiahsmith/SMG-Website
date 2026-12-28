import type { ReactNode } from 'react';

import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata({
  title: 'Contact',
  description: 'Book a 15-minute discovery call with Solomon Media Group, or send a message. Sarah is an AI receptionist for local businesses.',
  path: '/contact',
});

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
