import Link from 'next/link'
import { parseBlocks } from '@/lib/richtext'
import { uploadedImage } from '@/config/content'
import { productImage, type Product } from '@/data/products'
import { rankProducts } from '@/lib/best-images'

/** products: để chèn ảnh sản phẩm bằng dòng [[hinh:slug-danh-muc]] (bỏ qua nếu không truyền) */
export function RichText({ text, products }: { text: string; products?: Product[] }) {
  return (
    <>
      {parseBlocks(text).map((b, i) => {
        if (b.type === 'h2') return <h2 key={i}>{b.text}</h2>
        if (b.type === 'h3') return <h3 key={i}>{b.text}</h3>
        if (b.type === 'ul') return <ul key={i}>{b.items.map((t, k) => <li key={k}>{t}</li>)}</ul>
        if (b.type === 'img') {
          return (
            <figure key={i} className='post-figure'>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={uploadedImage(b.id, 900)} alt={b.alt} width={900} height={600} loading='lazy' />
              {b.alt && <figcaption>{b.alt}</figcaption>}
            </figure>
          )
        }
        if (b.type === 'gallery') {
          const items = rankProducts(products ?? [], [b.category]).slice(b.offset, b.offset + 3)
          if (!items.length) return null
          return (
            <div key={i} className='post-gallery'>
              {items.map((p) => (
                <Link key={p.slug} href={`/san-pham/${p.slug}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={productImage(p, 500)} alt={p.name} width={500} height={625} loading='lazy' />
                  <span>{p.name}</span>
                </Link>
              ))}
            </div>
          )
        }
        return <p key={i}>{b.text}</p>
      })}
    </>
  )
}
