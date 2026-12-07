import type { MetadataRoute } from 'next'
import { services, site } from '@/lib/content'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: site.url, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${site.url}/platform`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    ...services.map((s) => ({ url: `${site.url}/platform/${s.slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${site.url}/demo`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
  ]
}
