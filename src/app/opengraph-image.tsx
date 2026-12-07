import { ImageResponse } from 'next/og'
import { site } from '@/config/site'
import { featuredProducts } from '@/data/products'
import { flowerSvgDataUri } from '@/lib/flower-art'
import { ogFonts, ogSize } from '@/lib/og'

export const size = ogSize
export const contentType = 'image/png'
export const alt = `${site.name} – ${site.tagline}`

export default async function Image() {
  const [a, b] = featuredProducts()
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
          <img src={flowerSvgDataUri(a)} width={300} height={300} alt='' style={{ borderRadius: 24 }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={flowerSvgDataUri(b)} width={300} height={300} alt='' style={{ borderRadius: 24, marginTop: 16 }} />
        </div>
      </div>
    ),
    { ...ogSize, fonts: await ogFonts() }
  )
}
