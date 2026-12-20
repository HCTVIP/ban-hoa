import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/config/site'
import { categories } from '@/data/categories'
import { productImage } from '@/data/products'
import { getProducts } from '@/lib/catalog'
import { getPosts } from '@/lib/content'
import { areaPath, areas } from '@/data/areas'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, posts] = await Promise.all([getProducts(), getPosts()])
  const latest = products.reduce((d, p) => (p.updatedAt > d ? p.updatedAt : d), '2026-01-01')
  return [
    { url: absoluteUrl('/'), lastModified: latest, changeFrequency: 'daily', priority: 1 },
    { url: absoluteUrl('/san-pham'), lastModified: latest, changeFrequency: 'daily', priority: 0.9 },
    ...categories.map((c) => ({
      url: absoluteUrl(`/${c.slug}`),
      lastModified: latest,
      changeFrequency: 'weekly' as const,
      priority: 0.9
    })),
    { url: absoluteUrl('/khu-vuc-giao-hoa'), lastModified: latest, changeFrequency: 'monthly', priority: 0.7 },
    ...areas.map((a) => ({
      url: absoluteUrl(areaPath(a)),
      lastModified: latest,
      changeFrequency: 'weekly' as const,
      priority: 0.8
    })),
    ...products.map((p) => ({
      url: absoluteUrl(`/san-pham/${p.slug}`),
      lastModified: p.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
      images: [absoluteUrl(productImage(p, 1200))]
    })),
    { url: absoluteUrl('/blog'), lastModified: latest, changeFrequency: 'weekly', priority: 0.6 },
    ...posts.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: p.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.6
    })),
    { url: absoluteUrl('/gioi-thieu'), changeFrequency: 'yearly', priority: 0.4 },
    { url: absoluteUrl('/lien-he'), changeFrequency: 'yearly', priority: 0.5 },
    { url: absoluteUrl('/chinh-sach-giao-hang'), changeFrequency: 'yearly', priority: 0.3 }
  ]
}
