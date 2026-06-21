import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://cyfotechy.com'
  const routes = [
    '', '/about', '/contact', '/services',
    '/services/ai', '/services/technology', '/services/research', '/services/strategy',
    '/insights',
  ]
  return routes.map(route => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }))
}
