import Link from 'next/link'
import type { Metadata } from 'next'
import { formatPrice, site as defaultSite } from '@/config/site'
import { uploadedImage } from '@/config/content'
import { categories } from '@/data/categories'
import { photoUrl, productImage } from '@/data/products'
import { featuredProducts, getProducts } from '@/lib/catalog'
import { getContent, getSite } from '@/lib/content'
import { posts } from '@/data/posts'
import { ProductCard } from '@/components/ProductCard'
import { JsonLd } from '@/components/JsonLd'
import { Icon } from '@/components/Icon'
import { faqJsonLd, pageMeta } from '@/lib/seo'
import { ContactBox, UspGrid } from '@/components/AreaPage'
import { areaPath, areas } from '@/data/areas'

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSite()
  return pageMeta({
    title: `Shop hoa tươi ${defaultSite.city}, ${defaultSite.province} – Đặt hoa giao tận nơi | ${s.name}`,
    description: s.description,
    siteName: s.name,
    path: '/',
    absoluteTitle: true
  })
}

export const revalidate = 300

const fmtDate = (d: string) => new Date(d).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })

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

/** Số câu hỏi hiện sẵn ở trang chủ; còn lại gập trong "Xem thêm" */
const FAQ_SHOWN = 4

export default async function HomePage() {
  const [featured, all, c, site] = await Promise.all([featuredProducts(), getProducts(), getContent(), getSite()])
  // Mẫu nổi bật trước, thêm mẫu khác cho chẵn hàng. Máy tính hiện 8 (lưới 4 cột), điện thoại hiện 16 (CSS .home-picks)
  const picks = [...featured, ...all.filter((p) => !featured.some((f) => f.slug === p.slug))].slice(0, 16)
  const spotlight = featured[0]
  const storyProduct = all[5] || featured[1]
  const heroSrc = c.hero.imageId ? uploadedImage(c.hero.imageId, 900) : photoUrl(site.heroPhoto, 760, 950)
  const storySrc = c.story.imageId ? uploadedImage(c.story.imageId, 900) : storyProduct ? productImage(storyProduct, 900) : null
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

      {/* Phần giới thiệu tiệm: trên điện thoại thu gọn (CSS .home-extras) để ảnh hoa là trung tâm */}
      <div className='home-extras'>

      <UspGrid title={s.uspTitle} dark />

      <section className='section container story' aria-labelledby='about'>
        {storySrc && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={storySrc} alt={`Hoa cắm thủ công tại ${site.name}`} width={900} height={900} loading='lazy' />
        )}
        <div className='prose'>
          {c.story.eyebrow && <p className='eyebrow'>{c.story.eyebrow}</p>}
          <h2 id='about'>{c.story.title}</h2>
          {c.story.quote && <blockquote>{c.story.quote}</blockquote>}
          {c.story.body1 && <p>{c.story.body1}</p>}
          {c.story.body2 && <p className='story-areas'>{c.story.body2}</p>}
          <Link href='/gioi-thieu' className='link-arrow'>Câu chuyện của tiệm <Icon name='arrow' size={16} /></Link>
        </div>
      </section>

      <section className='section container' aria-labelledby='areas'>
        <div className='section-head'>
          <div>
            {s.areasEyebrow && <p className='eyebrow'>{s.areasEyebrow}</p>}
            <h2 id='areas'>{s.areasTitle}</h2>
          </div>
          <Link href='/khu-vuc-giao-hoa' className='link-arrow'>Xem thời gian giao <Icon name='arrow' size={16} /></Link>
        </div>
        <ul className='chip-list'>
          {areas.map((a) => (
            <li key={a.slug}><Link href={areaPath(a)}>Shop hoa tươi {a.name}</Link></li>
          ))}
        </ul>
        <div className='spaced'><ContactBox /></div>
      </section>

      <section className='section container' aria-labelledby='blog'>
        <div className='section-head'>
          <div>
            {s.blogEyebrow && <p className='eyebrow'>{s.blogEyebrow}</p>}
            <h2 id='blog'>{s.blogTitle}</h2>
          </div>
          <Link href='/blog' className='link-arrow'>Tất cả bài viết <Icon name='arrow' size={16} /></Link>
        </div>
        <div className='post-grid'>
          {posts.slice(0, 4).map((p, i) => (
            <article key={p.slug} className='post-card'>
              <p className='post-meta'>{String(i + 1).padStart(2, '0')} · {fmtDate(p.updatedAt)}</p>
              <h3><Link href={`/blog/${p.slug}`}>{p.title}</Link></h3>
              <p className='muted'>{p.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className='section container faq-wrap' aria-labelledby='faq'>
        <div>
          {s.faqEyebrow && <p className='eyebrow'>{s.faqEyebrow}</p>}
          <h2 id='faq'>{s.faqTitle}</h2>
          {s.faqNote && (
            <p className='muted'>
              {s.faqNote} <a href={`tel:${site.phoneE164}`}>{site.phone}</a>
            </p>
          )}
        </div>
        {c.faqs.length > 0 && (
          <div className='faq'>
            {c.faqs.slice(0, FAQ_SHOWN).map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
            {c.faqs.length > FAQ_SHOWN && (
              <details className='faq-more'>
                <summary>Xem thêm {c.faqs.length - FAQ_SHOWN} câu hỏi</summary>
                {c.faqs.slice(FAQ_SHOWN).map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </details>
            )}
          </div>
        )}
        {c.faqs.length > 0 && <JsonLd data={faqJsonLd(c.faqs)} />}
      </section>
      </div>
    </>
  )
}
