import Link from 'next/link'
import type { Metadata } from 'next'
import { formatPrice, site as defaultSite } from '@/config/site'
import { uploadedImage } from '@/config/content'
import { categories } from '@/data/categories'
import { photoUrl, productImage } from '@/data/products'
import { featuredProducts, getProducts } from '@/lib/catalog'
import { getContent, getSite } from '@/lib/content'
import { ProductCard } from '@/components/ProductCard'
import { Icon } from '@/components/Icon'
import { pageMeta } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSite()
  return pageMeta({
    title: `Bán hoa tươi ${defaultSite.city}, ${defaultSite.province} – Shop hoa giao tận nơi | ${s.name}`,
    description: s.description,
    siteName: s.name,
    path: '/',
    absoluteTitle: true
  })
}

export const revalidate = 300

/** Tiêu đề hero: cụm từ `highlight` được in nghiêng, tô màu */
function HeroTitle({ title, highlight }: { title: string; highlight: string }) {
  const i = highlight ? title.indexOf(highlight) : -1
  if (i < 0) return <>{title}</>
  return (
    <>
      {title.slice(0, i)}
      <em>{highlight}</em>
      {title.slice(i + highlight.length)}
    </>
  )
}

export default async function HomePage() {
  const [featured, all, c, site] = await Promise.all([featuredProducts(), getProducts(), getContent(), getSite()])
  // Mẫu nổi bật trước, thêm mẫu khác cho chẵn hàng. Máy tính hiện 8 (lưới 4 cột), điện thoại hiện 16 (CSS .home-picks)
  const picks = [...featured, ...all.filter((p) => !featured.some((f) => f.slug === p.slug))].slice(0, 16)
  const spotlight = featured[0]
  const heroSrc = c.hero.imageId ? uploadedImage(c.hero.imageId, 900) : photoUrl(site.heroPhoto, 760, 950)
  const s = c.sections
  return (
    <>
      <section className='hero'>
        <div className='container hero-grid'>
          <div className='hero-copy'>
            <h1>
              <span className='h1-kicker'>{c.hero.kicker}</span>
              <HeroTitle title={c.hero.title} highlight={c.hero.highlight} />
            </h1>
            <p className='lead'>{c.hero.lead}</p>
            <div className='buy-actions'>
              <Link href='/san-pham' className='btn btn-primary btn-lg'>{c.hero.ctaLabel} <Icon name='arrow' size={18} /></Link>
              <a href={`tel:${site.phoneE164}`} className='btn btn-outline btn-lg'><Icon name='phone' size={18} /> {site.phone}</a>
            </div>
            <dl className='hero-facts'>
              {c.hero.facts.map((f, i) => (
                <div key={i}><dt>{f.value}</dt><dd>{f.label}</dd></div>
              ))}
            </dl>
          </div>
          <div className='hero-visual'>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={heroSrc} alt={`Hoa tươi cắm tại ${site.name}, ${site.city}`} width={760} height={950} fetchPriority='high' />
            {spotlight && (
              <Link href={`/san-pham/${spotlight.slug}`} className='hero-note'>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={productImage(spotlight, 160)} alt='' width={64} height={64} />
                <span>
                  <small>Mẫu của tuần</small>
                  <strong>{spotlight.name}</strong>
                  <span className='price'>{formatPrice(spotlight.price)}</span>
                </span>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Dải chữ chạy ngang trang trí (ẩn với trình đọc màn hình; danh mục đã có ở lưới bên dưới) */}
      <div className='ticker' aria-hidden='true'>
        <div className='ticker-track'>
          {[0, 1].map((k) => (
            <ul key={k}>
              {categories.map((cat) => <li key={cat.slug}>{cat.name}</li>)}
            </ul>
          ))}
        </div>
      </div>

      <section className='section container' aria-labelledby='cats'>
        <div className='section-head'>
          <div>
            {s.catsEyebrow && <p className='eyebrow'>{s.catsEyebrow}</p>}
            <h2 id='cats'>{s.catsTitle}</h2>
          </div>
          <Link href='/san-pham' className='link-arrow'>Tất cả mẫu hoa <Icon name='arrow' size={16} /></Link>
        </div>
        <ol className='cat-grid'>
          {categories.map((cat, i) => {
            const first = all.find((p) => p.category === cat.slug)
            const count = all.filter((p) => p.category === cat.slug).length
            return (
              <li key={cat.slug}>
                <Link href={`/${cat.slug}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {first && <img src={productImage(first, 600)} alt='' width={600} height={600} loading='lazy' />}
                  <span className='cat-num'>{String(i + 1).padStart(2, '0')}</span>
                  <span className='cat-name'>{cat.name}</span>
                  <span className='cat-count'>{count} mẫu <Icon name='arrow' size={14} /></span>
                </Link>
              </li>
            )
          })}
        </ol>
      </section>

      <section className='section container' aria-labelledby='featured'>
        <div className='section-head'>
          <div>
            {s.featuredEyebrow && <p className='eyebrow'>{s.featuredEyebrow}</p>}
            <h2 id='featured'>{s.featuredTitle}</h2>
          </div>
          <Link href='/san-pham' className='link-arrow'>Xem tất cả <Icon name='arrow' size={16} /></Link>
        </div>
        <div className='grid home-picks'>
          {picks.map((p) => <ProductCard key={p.slug} p={p} eager />)}
        </div>
        <div className='m-more'>
          <Link href='/san-pham' className='btn btn-outline btn-block'>Xem tất cả {all.length} mẫu hoa <Icon name='arrow' size={16} /></Link>
        </div>
      </section>
    </>
  )
}
