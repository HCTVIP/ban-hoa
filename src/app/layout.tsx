import type { Metadata, Viewport } from 'next'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/600.css'
import '@fontsource/be-vietnam-pro/700.css'
import '@fontsource/fraunces/400.css'
import '@fontsource/fraunces/400-italic.css'
import './globals.css'
import { site } from '@/config/site'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { JsonLd } from '@/components/JsonLd'
import { CartProvider } from '@/components/cart/CartProvider'
import { Icon } from '@/components/Icon'
import { floristJsonLd, websiteJsonLd } from '@/lib/seo'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} – ${site.tagline}`, template: `%s | Ban Mai` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  category: 'shopping',
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 }
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  other: {
    'geo.placename': `${site.address.street}, ${site.address.district}, ${site.address.city}`,
    ...(site.geo ? { 'geo.position': `${site.geo.lat};${site.geo.lng}`, ICBM: `${site.geo.lat}, ${site.geo.lng}` } : {})
  }
}

export const viewport: Viewport = {
  themeColor: '#5a1634',
  width: 'device-width',
  initialScale: 1
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='vi'>
      <head>
        <link rel='preconnect' href='https://images.unsplash.com' crossOrigin='' />
        <link rel='dns-prefetch' href='https://images.unsplash.com' />
      </head>
      <body>
        <a href='#main' className='skip'>Bỏ qua tới nội dung</a>
        <CartProvider>
          <Header />
          <main id='main'>{children}</main>
          <Footer />
        </CartProvider>
        <a className='float-call' href={`tel:${site.phoneE164}`} aria-label={`Gọi ${site.phone}`}><Icon name='phone' size={24} /></a>
        <JsonLd data={[floristJsonLd(), websiteJsonLd()]} />
      </body>
    </html>
  )
}
