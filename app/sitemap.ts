import type { MetadataRoute } from 'next'
import site from '@/data/site.json'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://Furniture.elixflare.com'
  const routes = ['/', site.routes.productsRoot, '/about']
  const now = new Date()
  return routes.map((r) => ({
    url: `${base}${r}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: r === '/' ? 1 : 0.6
  }))
}