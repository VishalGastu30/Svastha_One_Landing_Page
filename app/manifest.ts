import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Svastha One',
    short_name: 'Svastha One',
    description: 'The front desk for dental clinics in India.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F6F8FB',
    theme_color: '#0A7F72',
    icons: [{ src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }],
  };
}
