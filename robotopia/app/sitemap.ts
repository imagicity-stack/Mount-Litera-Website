import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${site.url}/sponsors`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${site.url}/contact`, changeFrequency: 'monthly', priority: 0.7 }
  ];
}
