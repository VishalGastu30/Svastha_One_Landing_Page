import type { Metadata, Viewport } from 'next';
import { DM_Sans, JetBrains_Mono, Newsreader } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import { FAQ_ITEMS } from '@/lib/faq';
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        <Analytics />
      </body>
    </html>
  );
}
