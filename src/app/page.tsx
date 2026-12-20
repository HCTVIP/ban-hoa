import Link from 'next/link'
import type { Metadata } from 'next'
import { site as defaultSite } from '@/config/site'
import { uploadedImage } from '@/config/content'
import { categories } from '@/data/categories'
import { photoUrl } from '@/data/products'
import { getProducts } from '@/lib/catalog'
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
function Marked({ text, highlight }: { text: string; highlight: string }) {
  const i = highlight ? text.indexOf(highlight) : -1
  if (i < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, i)}
      <em>{highlight}</em>
      {text.slice(i + highlight.length)}
    </>
  )
}

/** Tiêu đề: có dấu gạch ngang thì tách 2 dòng so le (dòng 1 canh trái, dòng 2 canh phải), bỏ dấu gạch */
function HeroTitle({ title, highlight }: { title: string; highlight: string }) {
  const parts = title.split(/\s+[-–—]\s+/).map((t) => t.trim()).filter(Boolean)
  if (parts.length < 2) return <Marked text={title} highlight={highlight} />
  return (
    <>
      <span className='ht-line ht-left'><Marked text={parts[0]} highlight={highlight} /></span>
      <span className='ht-line ht-right'><Marked text={parts.slice(1).join(' ')} highlight={highlight} /></span>
    </>
  )
}

export default async function HomePage() {
  const [all, c, site] = await Promise.all([getProducts(), getContent(), getSite()])
  const heroSrc = c.hero.imageId ? uploadedImage(c.hero.imageId, 900) : photoUrl(site.heroPhoto, 760, 950)
  return (
    <>
      <section className='hero' data-edit='hero'>
        <div className='container hero-grid'>
          <div className='hero-copy'>
            <h1>
              <HeroTitle title={c.hero.title} highlight={c.hero.highlight} />
            </h1>
            <p className='lead'>{c.hero.lead}</p>
            <div className='buy-actions'>
              <Link href='/san-pham' className='btn btn-primary btn-lg'>{c.hero.ctaLabel} <Icon name='arrow' size={18} /></Link>
              <a href={`tel:${site.phoneE164}`} className='btn btn-outline btn-lg'><Icon name='phone' size={18} /> {site.phone}</a>
            </div>
          </div>
          <div className='hero-visual'>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={heroSrc} alt={`Hoa tươi cắm tại ${site.name}, ${site.city}`} width={760} height={950} fetchPriority='high' />
            <a href={site.zalo} target='_blank' rel='noopener noreferrer' className='hero-note hero-note-zalo'>
              <span className='hero-note-ico' aria-hidden='true'><Icon name='chat' size={28} /></span>
              <span>
                <small>Zalo liên hệ</small>
                <strong>{site.zaloPhone}</strong>
                <span className='price'>Nhắn tin ngay</span>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Dải chữ chạy ngang trang trí (ẩn với trình đọc màn hình; danh mục đã có ở lưới bên dưới) */}
      <div className='ticker' aria-hidden='true' data-edit='ticker'>
        <div className='ticker-track'>
          {[0, 1].map((k) => (
            <ul key={k}>
              {categories.map((cat) => <li key={cat.slug}>{cat.name}</li>)}
            </ul>
          ))}
        </div>
      </div>

      {/* Mỗi danh mục một khối: ô tiêu đề + các thẻ sản phẩm (không cần vào menu) */}
      {categories.map((cat) => {
        const items = all.filter((p) => p.category === cat.slug)
        if (items.length === 0) return null
        return (
          <section key={cat.slug} className='section container home-cat' data-edit='products' aria-labelledby={`h-${cat.slug}`}>
            <div className='section-head sig-head'>
              <div>
                <h2 id={`h-${cat.slug}`}>{cat.name}</h2>
              </div>
              <Link href={`/${cat.slug}`} className='link-arrow'>Xem tất cả <Icon name='arrow' size={16} /></Link>
            </div>
            <div className='grid home-cat-grid'>
              <div className='sig-panel'>
                <h2 aria-hidden='true'>{cat.name}</h2>
                <Link href={`/${cat.slug}`} className='sig-link'>Xem tất cả {items.length} mẫu</Link>
              </div>
              {items.slice(0, 29).map((p, i) => <ProductCard key={p.slug} p={p} eager={i < 4} />)}
            </div>
            <div className='m-more'>
              <Link href={`/${cat.slug}`} className='btn btn-outline btn-block'>Xem tất cả {items.length} mẫu {cat.name.toLowerCase()} <Icon name='arrow' size={16} /></Link>
            </div>
          </section>
        )
      })}
    </>
  )
}
