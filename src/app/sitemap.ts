import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/config/site'
import { categories } from '@/data/categories'
import { productImage, products } from '@/data/products'
import { posts } from '@/data/posts'

export default function sitemap(): MetadataRoute.Sitemap {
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
    ...products.map((p) => ({
      url: absoluteUrl(`/san-pham/${p.slug}`),
      lastModified: p.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
      images: [absoluteUrl(productImage(p.slug))]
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
