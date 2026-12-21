import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getContent, getSite } from '@/lib/content'
import { keywordFor } from '@/lib/keywords'
import Link from 'next/link'
import { formatPrice, site } from '@/config/site'
import { getCategory } from '@/data/categories'
import { productImage, seedProducts } from '@/data/products'
import { getProduct, productsByCategory } from '@/lib/catalog'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ProductCard } from '@/components/ProductCard'
import { JsonLd } from '@/components/JsonLd'
import { AddToCart } from '@/components/cart/AddToCart'
import { pageMeta, productJsonLd } from '@/lib/seo'
import { approvedReviews, reviewStats } from '@/lib/db'
import { Reviews, Stars } from '@/components/reviews/Reviews'
import { Icon } from '@/components/Icon'

// dynamicParams mặc định (true): slug lạ -> notFound(). Không dùng false vì lỗi NoFallbackError khi revalidatePath (Next 15)
// Trang tĩnh, tự làm mới mỗi 5 phút để cập nhật đánh giá mới được duyệt
export const revalidate = 300

export function generateStaticParams() {
  return seedProducts.map((p) => ({ slug: p.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const p = await getProduct((await params).slug)
  if (!p) return {}
  const kw = keywordFor(p.slug, (await getContent()).keywords[p.category])
  const meta = pageMeta({ siteName: (await getSite()).name,
    title: `${p.name} – ${formatPrice(p.price)}`,
    description: `${p.short} ${kw ? `${kw[0].toLocaleUpperCase('vi-VN')}${kw.slice(1)}` : 'Giao tận nơi'}, giá ${formatPrice(p.price)}, giao tận nơi ${site.city}.`.slice(0, 160),
    path: `/san-pham/${p.slug}`
  })
  return { ...meta, ...(kw ? { keywords: [kw] } : {}), other: { 'product:price:amount': String(p.price), 'product:price:currency': 'VND' } }
}

export default async function ProductPage({ params }: Props) {
  // Thông tin shop đã áp dụng bản chỉnh trong trang quản trị
  const site = await getSite()
  const p = await getProduct((await params).slug)
  if (!p) notFound()
  const c = getCategory(p.category)!
  const kw = keywordFor(p.slug, (await getContent()).keywords[p.category])
  const related = (await productsByCategory(p.category)).filter((x) => x.slug !== p.slug).slice(0, 8)
  const [reviews, stats] = await Promise.all([approvedReviews(p.slug), reviewStats(p.slug)])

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
        <img src={productImage(p, 900)} srcSet={`${productImage(p, 600)} 600w, ${productImage(p, 900)} 900w`} sizes='(max-width: 860px) 100vw, 560px' alt={kw ? `${p.name} – ${kw}` : `${p.name} – ${c.name} ${site.city}`} width={600} height={600} fetchPriority='high' />
        <div>
          <p className='eyebrow'>{c.name}</p>
          <h1>{p.name}</h1>
          {stats.count > 0 && (
            <p className='rating-summary'>
              <a href='#reviews-h'><Stars value={stats.avg} /> {stats.avg.toFixed(1)}/5 ({stats.count} đánh giá)</a>
            </p>
          )}
          <p className='price'>
            {formatPrice(p.price)} {p.oldPrice && <del>{formatPrice(p.oldPrice)}</del>}
          </p>
          <p>{p.short}</p>
          <AddToCart slug={p.slug} priceLabel={formatPrice(p.price)} />
          <ul className='perks'>
            <li><Icon name='truck' size={18} /> Giao tận nơi {site.city} và lân cận</li>
            <li><Icon name='gift' size={18} /> Tặng thiệp viết tay miễn phí</li>
            <li><Icon name='camera' size={18} /> Gửi ảnh thực tế trước khi giao</li>
            <li><Icon name='phone' size={18} /> <span>Hỗ trợ: <a href={`tel:${site.phoneE164}`}>{site.phone}</a></span></li>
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

      <section className='section prose' aria-labelledby='desc'>
        <h2 id='desc'>Mô tả {p.name.toLowerCase()}</h2>
        <p>{p.details}</p>
        <p>
          Hoa được cắm trong ngày và có thể thay thế bằng loại hoa tương đương cùng tông màu khi hết mùa; shop sẽ báo trước cho bạn.
          Xem thêm <Link href='/blog/cach-giu-hoa-tuoi-lau'>cách giữ hoa tươi lâu</Link>.
        </p>
      </section>

      <Reviews reviews={reviews} stats={stats} productSlug={p.slug} title={`Đánh giá ${p.name}`} />

      {related.length > 0 && (
        <section className='section' aria-labelledby='related'>
          <h2 id='related'>Mẫu {c.name.toLowerCase()} khác</h2>
          <div className='grid'>
            {related.map((r) => <ProductCard key={r.slug} p={r} />)}
          </div>
        </section>
      )}
      <JsonLd data={productJsonLd(p, c.name, reviews, stats, site)} />
    </div>
  )
}
