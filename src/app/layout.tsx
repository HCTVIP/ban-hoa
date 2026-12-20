import type { Metadata, Viewport } from 'next'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/500.css'
import '@fontsource/be-vietnam-pro/600.css'
import '@fontsource/be-vietnam-pro/700.css'
import '@fontsource-variable/inter'
import '@fontsource-variable/montserrat'
import '@fontsource-variable/lora'
import '@fontsource-variable/playfair-display'
import '@fontsource-variable/fraunces'
import '@fontsource-variable/fraunces/wght-italic.css'
import './globals.css'
import { site, fullAddress } from '@/config/site'
import { getContent, getSite } from '@/lib/content'
import { SiteProvider } from '@/components/SiteContext'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { JsonLd } from '@/components/JsonLd'
import { CartProvider } from '@/components/cart/CartProvider'
import { Icon } from '@/components/Icon'
import { floristJsonLd, websiteJsonLd } from '@/lib/seo'
import { SiteChrome } from '@/components/SiteChrome'
import { themeStyle } from '@/config/theme'

/** Nội dung chỉnh trong trang quản trị: làm mới tối đa mỗi 5 phút (và ngay khi lưu) */
export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSite()
  return {
    ...baseMetadata,
    title: { default: `${s.name} – ${site.tagline}`, template: s.name === site.name ? '%s | Ban Mai' : `%s | ${s.name}` },
    description: s.description,
    openGraph: { siteName: s.name, locale: 'vi_VN' },
    applicationName: s.name,
    authors: [{ name: s.name }],
    creator: s.name,
    publisher: s.name,
    other: {
      'geo.placename': `${fullAddress(s.address)}`,
      ...(site.geo ? { 'geo.position': `${site.geo.lat};${site.geo.lng}`, ICBM: `${site.geo.lat}, ${site.geo.lng}` } : {})
    }
  }
}

const baseMetadata: Metadata = {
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
  // Mã xác minh Google Search Console (công khai). Biến môi trường GOOGLE_SITE_VERIFICATION, nếu có, được ưu tiên.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || '_DCf7-o9mgxGhyZFiQALh88xdGfnFPCe41rh1PRUshk' },
  other: {
    'geo.placename': `${fullAddress(site.address)}`,
    ...(site.geo ? { 'geo.position': `${site.geo.lat};${site.geo.lng}`, ICBM: `${site.geo.lat}, ${site.geo.lng}` } : {})
  }
}

export async function generateViewport(): Promise<Viewport> {
  const { theme } = await getContent()
  return { themeColor: theme.navy, width: 'device-width', initialScale: 1 }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [s, content] = await Promise.all([getSite(), getContent()])
  return (
    <html lang='vi' style={themeStyle(content.theme) as React.CSSProperties | undefined}>
      <head>
        <link rel='preconnect' href='https://images.unsplash.com' crossOrigin='' />
        <link rel='dns-prefetch' href='https://images.unsplash.com' />
      </head>
      <body>
        <a href='#main' className='skip'>Bỏ qua tới nội dung</a>
        <SiteProvider value={s}>
        <CartProvider>
          <SiteChrome
            header={<Header site={s} logoSub={content.shop.logoSub} topbarLeft={content.shop.topbarLeft} topbarMid={content.shop.topbarMid} />}
            footer={<Footer site={s} quote={content.shop.footerQuote} ctaTitle={content.sections.ctaTitle} ctaText={content.sections.ctaText} title={content.shop.footerTitle} copyright={content.shop.footerCopyright} size={content.shop.footerSize} weight={content.shop.footerWeight} />}
            floating={<>{s.zaloPhone && <a className='float-zalo' href={s.zalo} target='_blank' rel='noopener noreferrer' aria-label='Nhắn Zalo'><svg width='30' height='30' viewBox='0 0 48 48' aria-hidden='true'><text x='24' y='31' textAnchor='middle' fontSize='19' fontWeight='800' fontFamily='Arial, sans-serif' fill='#fff'>Zalo</text></svg></a>}{s.messenger && <a className='float-msg' href={s.messenger} target='_blank' rel='noopener noreferrer' aria-label='Nhắn Messenger'><Icon name='messenger' size={26} /></a>}<a className='float-call' href={`tel:${s.phoneE164}`} aria-label={`Gọi ${s.phone}`}><Icon name='phone' size={24} /></a></>}
          >
            {children}
          </SiteChrome>
        </CartProvider>
        </SiteProvider>
        <JsonLd data={[floristJsonLd(s), websiteJsonLd(s)]} />
      </body>
    </html>
  )
}
