import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name}, ${site.subLabel}`,
    short_name: 'Robotopia',
    description: site.tagline,
    start_url: '/',
    display: 'standalone',
    background_color: '#F7F5FC',
    theme_color: '#6D28D9',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
    ]
  };
}
