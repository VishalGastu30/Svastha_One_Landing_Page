import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Analytics } from '@vercel/analytics/react';
import { FAQ_ITEMS } from '@/lib/faq';
import './globals.css';

// Same self-hosted families as the Svastha One app, so the site and the product read as one.
const display = localFont({
  src: [
    { path: './fonts/FamiljenGrotesk-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/FamiljenGrotesk-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/FamiljenGrotesk-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-serif',
  display: 'swap',
});

const body = localFont({
  src: [
    { path: './fonts/AtkinsonHyperlegible-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/AtkinsonHyperlegible-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-sans',
  display: 'swap',
});

const mono = localFont({
  src: [
    { path: './fonts/IBMPlexMono-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/IBMPlexMono-500.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://svasthaone.in';

const TITLE = 'Svastha One | The front desk for dental clinics in India';
const DESCRIPTION =
  'Booking, patient records, billing and WhatsApp follow-ups for dental clinics in India. Flat monthly fee, no commission per patient, free setup and data move. Try it free for 14 days.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: TITLE, template: '%s | Svastha One' },
  description: DESCRIPTION,
  applicationName: 'Svastha One',
  keywords: [
    'dental clinic software India',
    'dental practice management',
    'dental clinic billing software',
    'WhatsApp appointment reminders',
    'patient recall software',
    'dental EMR India',
  ],
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: siteUrl,
    siteName: 'Svastha One',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
  icons: { icon: '/favicon.svg' },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: '#EBF0F1',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Svastha One',
        url: siteUrl,
        logo: `${siteUrl}/favicon.svg`,
        contactPoint: {
          '@type': 'ContactPoint',
          email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@svasthaone.in',
          contactType: 'sales',
          areaServed: 'IN',
          availableLanguage: ['en'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Svastha One',
        inLanguage: 'en-IN',
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'SoftwareApplication',
        name: 'Svastha One',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        description: DESCRIPTION,
        publisher: { '@id': `${siteUrl}/#organization` },
        audience: { '@type': 'BusinessAudience', name: 'Dental clinics in India' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        <Analytics />
      </body>
    </html>
  );
}
