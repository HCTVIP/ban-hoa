import Link from 'next/link'
import { formatPrice } from '@/config/site'
import { productImage, type Product } from '@/data/products'
import { getContent } from '@/lib/content'
import { AddToCart } from './cart/AddToCart'

/** priority: ảnh đầu trang (ưu tiên cao). eager: tải ngay không chờ cuộn tới (dùng cho lưới đã giới hạn số thẻ) */
export type CardProduct = Pick<Product, 'slug' | 'name' | 'category' | 'price' | 'oldPrice' | 'photo' | 'imageId'>

export async function ProductCard({ p, priority = false, eager = false }: { p: CardProduct; priority?: boolean; eager?: boolean }) {
  const list = (await getContent()).keywords[p.category] ?? []
  const hash = [...p.slug].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7)
  const kw = list.length ? list[hash % list.length] : ''
  const raw = kw || p.name
  const title = raw.charAt(0).toLocaleUpperCase('vi-VN') + raw.slice(1)
  return (
    <article className='card'>
      <div className='card-media'>
        <Link href={`/san-pham/${p.slug}`} className='card-img' tabIndex={-1} aria-hidden='true'>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={productImage(p, 600)}
            srcSet={`${productImage(p, 300)} 300w, ${productImage(p, 600)} 600w`}
            sizes='(max-width: 560px) 50vw, (max-width: 1000px) 33vw, 280px'
            alt={kw ? `${p.name} – ${kw}` : p.name}
            width={600}
            height={750}
            loading={priority || eager ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding='async'
          />
        </Link>
        {p.oldPrice && <span className='badge'>Giảm {Math.round((1 - p.price / p.oldPrice) * 100)}%</span>}
        <AddToCart slug={p.slug} compact />
      </div>
      <div className='card-body'>
        <h3>
          <Link href={`/san-pham/${p.slug}`} title={p.name}>{title}</Link>
        </h3>
        <p className='price'>
          {formatPrice(p.price)} {p.oldPrice && <del>{formatPrice(p.oldPrice)}</del>}
        </p>
      </div>
    </article>
  )
}
