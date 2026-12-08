import Link from 'next/link'
import { formatPrice, site } from '@/config/site'
import { categories } from '@/data/categories'
import { photoUrl, productImage } from '@/data/products'
import { featuredProducts, getProducts } from '@/lib/catalog'
import { posts } from '@/data/posts'
import { ProductCard } from '@/components/ProductCard'
import { JsonLd } from '@/components/JsonLd'
import { Icon } from '@/components/Icon'
import { faqJsonLd, pageMeta } from '@/lib/seo'
import { ContactBox, UspGrid } from '@/components/AreaPage'
import { areaPath, areas } from '@/data/areas'

export const metadata = pageMeta({
  title: `Shop hoa tươi ${site.city}, ${site.province} – Đặt hoa giao tận nơi | Ban Mai`,
  description: site.description,
  path: '/',
  absoluteTitle: true
})

const homeFaqs = [
  { q: 'Shop giao hoa trong bao lâu?', a: `Khu vực Hà Lam giao trong khoảng 1–2 giờ, các xã xa hơn giao trong ngày kể từ khi xác nhận đơn, từ ${site.openingHours.opens} đến ${site.openingHours.closes} hằng ngày.` },
  { q: 'Phí giao hoa là bao nhiêu?', a: `Miễn phí giao cho đơn từ ${formatPrice(site.shipping.freeFrom)}; đơn nhỏ hơn phí ${formatPrice(site.shipping.fee)} quanh Hà Lam; nơi xa shop báo phí khi xác nhận.` },
  { q: 'Thanh toán bằng cách nào?', a: 'Bạn có thể thanh toán khi nhận hàng (COD) hoặc chuyển khoản. Shop gọi xác nhận đơn trước khi cắm hoa.' },
  { q: 'Hoa giao có giống ảnh không?', a: 'Shop cắm theo mẫu, hoa có thể thay thế loại tương đương cùng tông màu khi hết mùa và sẽ báo trước cho bạn.' },
  { q: 'Có gửi ảnh hoa trước khi giao không?', a: 'Có. Shop gửi ảnh thực tế qua Zalo trước khi giao để bạn kiểm tra.' }
]

export const revalidate = 600

const fmtDate = (d: string) => new Date(d).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })

export default async function HomePage() {
  const [featured, all] = await Promise.all([featuredProducts(), getProducts()])
  // Lưới 4 cột: lấy đủ 8 mẫu (mẫu nổi bật trước, thêm mẫu khác cho chẵn hàng)
  const picks = [...featured, ...all.filter((p) => !featured.some((f) => f.slug === p.slug))].slice(0, 8)
  const spotlight = featured[0]
  const story = all[5] || featured[1]
  return (
    <>
      <section className='hero'>
        <div className='container hero-grid'>
          <div className='hero-copy'>
            <h1>
              <span className='h1-kicker'>Shop hoa tươi {site.address.street} · {site.city}</span>
              Hoa cắm <em>mỗi sáng</em>, giao tận tay trong ngày.
            </h1>
            <p className='lead'>
              {site.name} cắm hoa mới mỗi ngày cho sinh nhật, khai trương, kỷ niệm, cưới hỏi và chia buồn. Đặt online trong 1 phút, shop gọi xác nhận
              và gửi ảnh thật trước khi giao.
            </p>
            <div className='buy-actions'>
              <Link href='/san-pham' className='btn btn-primary btn-lg'>Chọn mẫu hoa <Icon name='arrow' size={18} /></Link>
              <a href={`tel:${site.phoneE164}`} className='btn btn-outline btn-lg'><Icon name='phone' size={18} /> {site.phone}</a>
            </div>
            <dl className='hero-facts'>
              <div><dt>Trong ngày</dt><dd>giao tận nơi</dd></div>
              <div><dt>{formatPrice(site.shipping.freeFrom).replace(/\.000₫$/, 'k')}</dt><dd>miễn phí giao từ</dd></div>
              <div><dt>Ảnh thật</dt><dd>gửi trước khi giao</dd></div>
            </dl>
          </div>
          <div className='hero-visual'>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photoUrl(site.heroPhoto, 760, 950)} alt={`Hoa tươi cắm tại ${site.name}, ${site.city}`} width={760} height={950} fetchPriority='high' />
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

      <div className='ticker' aria-hidden='true'>
        <div className='ticker-track'>
          {[0, 1].map((k) => (
            <span key={k}>
              {categories.map((c) => <span key={c.slug}>{c.name} <i>✦</i> </span>)}
            </span>
          ))}
        </div>
      </div>

      <section className='section container' aria-labelledby='cats'>
        <div className='section-head'>
          <div>
            <p className='eyebrow'>Chọn theo dịp</p>
            <h2 id='cats'>Hoa tươi &amp; quà tặng</h2>
          </div>
          <Link href='/san-pham' className='link-arrow'>Tất cả mẫu hoa <Icon name='arrow' size={16} /></Link>
        </div>
        <ol className='cat-grid'>
          {categories.map((c, i) => {
            const first = all.find((p) => p.category === c.slug)
            const count = all.filter((p) => p.category === c.slug).length
            return (
              <li key={c.slug}>
                <Link href={`/${c.slug}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {first && <img src={productImage(first, 600)} alt='' width={600} height={600} loading='lazy' />}
                  <span className='cat-num'>{String(i + 1).padStart(2, '0')}</span>
                  <span className='cat-name'>{c.name}</span>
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
            <p className='eyebrow'>Bộ sưu tập</p>
            <h2 id='featured'>Mẫu hoa nổi bật</h2>
          </div>
          <Link href='/san-pham' className='link-arrow'>Xem tất cả <Icon name='arrow' size={16} /></Link>
        </div>
        <div className='grid'>
          {picks.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </section>

      <UspGrid title={`Vì sao nên đặt hoa tại ${site.name}?`} dark />

      <section className='section container story' aria-labelledby='about'>
        {story && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={productImage(story, 900)} alt={`Hoa cắm thủ công tại ${site.name}`} width={900} height={900} loading='lazy' />
        )}
        <div className='prose'>
          <p className='eyebrow'>Về tiệm</p>
          <h2 id='about'>Vì sao chọn {site.name}?</h2>
          <blockquote>Hoa được nhập mới mỗi sáng và cắm thủ công theo từng đơn — không cắm sẵn, không để qua đêm.</blockquote>
          <p>
            Chúng tôi là tiệm hoa tươi tại {site.address.district}, {site.address.city}, chuyên cắm hoa theo yêu cầu cho mọi dịp: sinh nhật, kỷ niệm,
            khai trương, đám cưới, chia buồn.
          </p>
          <p className='story-areas'>
            Shop giao hoa tận nơi tại {site.areaServed.join(', ')}. Mỗi đơn hàng đều được chụp ảnh gửi bạn trước khi giao và kèm thiệp viết tay miễn phí.
          </p>
          <Link href='/gioi-thieu' className='link-arrow'>Câu chuyện của tiệm <Icon name='arrow' size={16} /></Link>
        </div>
      </section>

      <section className='section container' aria-labelledby='areas'>
        <div className='section-head'>
          <div>
            <p className='eyebrow'>Khu vực giao</p>
            <h2 id='areas'>Giao hoa tận nơi tại {site.city}</h2>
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
            <p className='eyebrow'>Cẩm nang</p>
            <h2 id='blog'>Mẹo chọn &amp; giữ hoa tươi</h2>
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
          <p className='eyebrow'>Hỏi đáp</p>
          <h2 id='faq'>Câu hỏi thường gặp</h2>
          <p className='muted'>Chưa thấy câu trả lời? Gọi <a href={`tel:${site.phoneE164}`}>{site.phone}</a> — tiệm trả lời ngay trong giờ mở cửa.</p>
        </div>
        <div className='faq'>
          {homeFaqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
        <JsonLd data={faqJsonLd(homeFaqs)} />
      </section>
    </>
  )
}
