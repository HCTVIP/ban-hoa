import Link from 'next/link'
import { formatPrice } from '@/config/site'
import { getCategory } from '@/data/categories'
import { productImage, type Product } from '@/data/products'
import { AddToCart } from './cart/AddToCart'

export function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  return (
    <article className='card'>
      <Link href={`/san-pham/${p.slug}`} className='card-img' tabIndex={-1} aria-hidden='true'>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={productImage(p, 600)}
          srcSet={`${productImage(p, 300)} 300w, ${productImage(p, 600)} 600w`}
          sizes='(max-width: 560px) 50vw, (max-width: 1000px) 33vw, 280px'
          alt={p.name}
          width={600}
          height={600}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding='async'
        />
        {p.oldPrice && <span className='badge'>Giảm {Math.round((1 - p.price / p.oldPrice) * 100)}%</span>}
      </Link>
      <div className='card-body'>
        <p className='card-cat'>{getCategory(p.category)?.name}</p>
        <h3>
          <Link href={`/san-pham/${p.slug}`}>{p.name}</Link>
        </h3>
        <div className='card-foot'>
          <p className='price'>
            {formatPrice(p.price)} {p.oldPrice && <del>{formatPrice(p.oldPrice)}</del>}
          </p>
          <AddToCart slug={p.slug} compact />
        </div>
      </div>
    </article>
  )
}
