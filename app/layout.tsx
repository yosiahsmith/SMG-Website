import type { Metadata, Viewport } from 'next';
import { Fraunces, Outfit } from 'next/font/google';
import './globals.css';
import { Layout } from '../components/Site';
import { JsonLd } from '../components/JsonLd';
import { DEFAULT_DESCRIPTION, SITE_URL } from '../lib/site';

const sans = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-outfit',
});

const serif = Fraunces({
  subsets: ['latin'],
  weight: ['500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-fraunces',
});

export const viewport: Viewport = {
  themeColor: '#f3efe6',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'AI receptionist for local businesses | Solomon Media Group',
    template: '%s | Solomon Media Group',
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: 'Solomon Media Group',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: 'website',
    siteName: 'Solomon Media Group',
    locale: 'en_US',
    title: 'AI receptionist for local businesses | Solomon Media Group',
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI receptionist for local businesses | Solomon Media Group',
    description: DEFAULT_DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <a className="skip" href="#content">Skip to content</a>
        <JsonLd />
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
