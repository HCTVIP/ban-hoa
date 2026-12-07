import { ImageResponse } from 'next/og'
import { formatPrice, site } from '@/config/site'
import { seedProducts } from '@/data/products'
import { getProduct } from '@/lib/catalog'
import { notFound } from 'next/navigation'
import { ogFonts, ogProductImage, ogSize } from '@/lib/og'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Ảnh sản phẩm hoa tươi'
export const revalidate = 3600

export function generateStaticParams() {
  return seedProducts.map((p) => ({ slug: p.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getProduct((await params).slug)
  if (!p) notFound()
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#fff5f8', fontFamily: 'Be Vietnam Pro' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={await ogProductImage(p, 630, 630)} width={630} height={630} alt='' style={{ objectFit: 'cover' }} />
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
