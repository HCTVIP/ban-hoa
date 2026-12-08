import type { MetadataRoute } from 'next'
import { site as defaultSite } from '@/config/site'
import { getSite } from '@/lib/content'

export const revalidate = 300

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const site = await getSite()
  return {
    name: site.name,
    short_name: site.name === defaultSite.name ? site.shortName : site.name,
    description: site.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#fdf6f8',
    theme_color: '#5a1634',
    lang: 'vi',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }]
  }
}
