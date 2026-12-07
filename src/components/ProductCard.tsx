import Link from 'next/link'
import { formatPrice } from '@/config/site'
import { productImage, type Product } from '@/data/products'
import { AddToCart } from './cart/AddToCart'

export function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  return (
    <article className='card'>
      <Link href={`/san-pham/${p.slug}`} className='card-img'>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={productImage(p.slug, 600)}
          srcSet={`${productImage(p.slug, 300)} 300w, ${productImage(p.slug, 600)} 600w`}
          sizes='(max-width: 520px) 50vw, 270px'
          alt={p.name}
          width={600}
          height={600}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding='async'
        />
        {p.oldPrice && <span className='badge'>-{Math.round((1 - p.price / p.oldPrice) * 100)}%</span>}
      </Link>
      <div className='card-body'>
        <h3>
          <Link href={`/san-pham/${p.slug}`}>{p.name}</Link>
        </h3>
        <p className='price'>
          {formatPrice(p.price)} {p.oldPrice && <del>{formatPrice(p.oldPrice)}</del>}
        </p>
        <AddToCart slug={p.slug} compact />
      </div>
    </article>
  )
}
