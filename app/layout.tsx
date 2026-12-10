import type { Metadata, Viewport } from 'next';
import { Fraunces, Outfit } from 'next/font/google';
import './globals.css';
import { Layout } from '../components/Site';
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
    default: 'Solomon Media Group',
    template: '%s | Solomon Media Group',
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: 'Solomon Media Group',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  openGraph: {
    type: 'website',
    siteName: 'Solomon Media Group',
    locale: 'en_US',
    url: SITE_URL,
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Solomon Media Group',
  url: SITE_URL,
  email: 'info@solomedia.group',
  description: DEFAULT_DESCRIPTION,
  areaServed: 'United States',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Wichita',
    addressRegion: 'KS',
    addressCountry: 'US',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <a className="skip" href="#content">Skip to content</a>
        <Layout>{children}</Layout>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
