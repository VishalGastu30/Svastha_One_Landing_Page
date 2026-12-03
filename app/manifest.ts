import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Svastha One',
    short_name: 'Svastha One',
    description: 'The front desk for dental clinics in India.',
    start_url: '/',
    display: 'standalone',
    background_color: '#EBF0F1',
    theme_color: '#1C46C8',
    icons: [{ src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }],
  };
}
