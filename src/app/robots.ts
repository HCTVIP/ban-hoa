import type { MetadataRoute } from 'next'
import { absoluteUrl, site } from '@/config/site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/gio-hang', '/dat-hang-thanh-cong', '/quan-tri'] }],
    sitemap: absoluteUrl('/sitemap.xml'),
    host: site.url
  }
}
