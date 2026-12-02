import type { Metadata, Viewport } from 'next';
import { DM_Sans, JetBrains_Mono, Newsreader } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import './globals.css';

const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://svasthaone.in';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Svastha One | The front desk for dental clinics in India',
  description:
    'Booking, records, billing and WhatsApp follow-ups for dental clinics. Flat monthly fee, no commission per patient. Build your plan online.',
  openGraph: {
    title: 'Svastha One | The front desk for dental clinics in India',
    description:
      'Booking, records, billing and WhatsApp follow-ups for dental clinics. Flat monthly fee, no commission per patient.',
    url: siteUrl,
    siteName: 'Svastha One',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Svastha One — The front desk for dental clinics in India',
      },
    ],
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#FAF9F6',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Svastha One',
    url: siteUrl,
    logo: `${siteUrl}/favicon.svg`,
    contactPoint: {
      '@type': 'ContactPoint',
      email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@svasthaone.in',
      contactType: 'sales',
      areaServed: 'IN',
    },
  };

  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[var(--bg)] text-[var(--ink)] antialiased">
        <a
          href="#main-content"
          className="visually-hidden focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-[var(--primary)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Analytics />
      </body>
    </html>
  );
}
