import { ImageResponse } from 'next/og'
import { formatPrice, site } from '@/config/site'
import { getProduct, products } from '@/data/products'
import { flowerSvgDataUri } from '@/lib/flower-art'
import { ogFonts, ogSize } from '@/lib/og'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Ảnh sản phẩm hoa tươi'
export const dynamicParams = false

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug)!
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: p.art.bg, fontFamily: 'Be Vietnam Pro' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={flowerSvgDataUri(p)} width={630} height={630} alt='' />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 48, flex: 1 }}>
          <div style={{ fontSize: 28, color: '#c23b66', fontWeight: 700 }}>{site.name}</div>
          <div style={{ fontSize: 52, fontWeight: 700, color: '#2b2b2b', lineHeight: 1.2, marginTop: 16 }}>{p.name}</div>
          <div style={{ fontSize: 44, fontWeight: 700, color: '#c23b66', marginTop: 24 }}>{formatPrice(p.price).replace('₫', ' VNĐ')}</div>
          <div style={{ fontSize: 26, color: '#555', marginTop: 24 }}>{`Giao nhanh 2 giờ · ${site.phone}`}</div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await ogFonts() }
  )
}
