import { ImageResponse } from 'next/og'
import { site } from '@/config/site'
import { featuredProducts } from '@/lib/catalog'
import { ogFonts, ogProductImage, ogSize } from '@/lib/og'

export const size = ogSize
export const contentType = 'image/png'
export const revalidate = 3600
export const alt = `${site.name} – ${site.tagline}`

export default async function Image() {
  const [a, b] = await featuredProducts()
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: 'linear-gradient(135deg,#fff0f4,#fff8ec)', fontFamily: 'Be Vietnam Pro' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 64, flex: 1 }}>
          <div style={{ fontSize: 64, fontWeight: 700, color: '#c23b66' }}>{site.name}</div>
          <div style={{ fontSize: 40, fontWeight: 700, color: '#2b2b2b', marginTop: 16, lineHeight: 1.25 }}>{site.tagline}</div>
          <div style={{ fontSize: 30, color: '#555', marginTop: 28 }}>{`Hotline ${site.phone}`}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingRight: 48 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={await ogProductImage(a, 300, 270)} width={300} height={270} alt='' style={{ borderRadius: 24, objectFit: 'cover' }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={await ogProductImage(b, 300, 270)} width={300} height={270} alt='' style={{ borderRadius: 24, marginTop: 16, objectFit: 'cover' }} />
        </div>
      </div>
    ),
    { ...ogSize, fonts: await ogFonts() }
  )
}
