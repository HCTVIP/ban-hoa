import { notFound } from 'next/navigation'
import Link from 'next/link'
import { formatPrice, site } from '@/config/site'
import { getCategory } from '@/data/categories'
import { getProduct, productImage, products, productsByCategory } from '@/data/products'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ProductCard } from '@/components/ProductCard'
import { JsonLd } from '@/components/JsonLd'
import { AddToCart } from '@/components/cart/AddToCart'
import { pageMeta, productJsonLd } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const p = getProduct((await params).slug)
  if (!p) return {}
  const meta = pageMeta({
    title: `${p.name} – ${formatPrice(p.price)}`,
    description: `${p.short} Giá ${formatPrice(p.price)}, giao nhanh 2 giờ tại ${site.city}.`.slice(0, 160),
    path: `/san-pham/${p.slug}`
  })
  return { ...meta, other: { 'product:price:amount': String(p.price), 'product:price:currency': 'VND' } }
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug)
  if (!p) notFound()
  const c = getCategory(p.category)!
  const related = productsByCategory(p.category).filter((x) => x.slug !== p.slug)

  return (
    <div className='container'>
      <Breadcrumbs
        items={[
          { name: c.name, path: `/${c.slug}` },
          { name: p.name, path: `/san-pham/${p.slug}` }
        ]}
      />
      <article className='pdp'>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={productImage(p.slug)} alt={`${p.name} – ${c.name} ${site.city}`} width={600} height={600} fetchPriority='high' />
        <div>
          <h1>{p.name}</h1>
          <p className='price'>
            {formatPrice(p.price)} {p.oldPrice && <del>{formatPrice(p.oldPrice)}</del>}
          </p>
          <p>{p.short}</p>
          <AddToCart slug={p.slug} />
          <ul className='perks'>
            <li>🚚 Giao nhanh 2 giờ nội thành {site.city}</li>
            <li>💌 Tặng thiệp viết tay miễn phí</li>
            <li>📸 Gửi ảnh thực tế trước khi giao</li>
            <li>📞 Hỗ trợ: <a href={`tel:${site.phoneE164}`}>{site.phone}</a></li>
          </ul>
          <dl className='specs'>
            <dt>Thành phần</dt>
            <dd>{p.flowers.join(', ')}</dd>
            <dt>Kích thước</dt>
            <dd>{p.size}</dd>
            <dt>Danh mục</dt>
            <dd><Link href={`/${c.slug}`}>{c.name}</Link></dd>
          </dl>
        </div>
      </article>

      <section className='prose' aria-labelledby='desc'>
        <h2 id='desc'>Mô tả {p.name.toLowerCase()}</h2>
        <p>{p.details}</p>
        <p>
          Hoa được cắm trong ngày và có thể thay thế bằng loại hoa tương đương cùng tông màu khi hết mùa; shop sẽ báo trước cho bạn.
          Xem thêm <Link href='/blog/cach-giu-hoa-tuoi-lau'>cách giữ hoa tươi lâu</Link>.
        </p>
      </section>

      {related.length > 0 && (
        <section className='section' aria-labelledby='related'>
          <h2 id='related'>Mẫu {c.name.toLowerCase()} khác</h2>
          <div className='grid'>
            {related.map((r) => <ProductCard key={r.slug} p={r} />)}
          </div>
        </section>
      )}
      <JsonLd data={productJsonLd(p, c.name)} />
    </div>
  )
}
