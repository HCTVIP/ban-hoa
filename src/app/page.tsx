import Link from 'next/link'
import { formatPrice, site } from '@/config/site'
import { categories } from '@/data/categories'
import { photoUrl, productImage } from '@/data/products'
import { featuredProducts, getProducts } from '@/lib/catalog'
import { posts } from '@/data/posts'
import { ProductCard } from '@/components/ProductCard'
import { JsonLd } from '@/components/JsonLd'
import { faqJsonLd, pageMeta } from '@/lib/seo'
import { ContactBox, UspGrid } from '@/components/AreaPage'
import { areaPath, areas } from '@/data/areas'

export const metadata = pageMeta({
  title: `Shop hoa tươi ${site.city} – Đặt hoa online, giao nhanh 2h | ${site.name}`,
  description: site.description,
  path: '/',
  absoluteTitle: true
})

const homeFaqs = [
  { q: 'Shop giao hoa trong bao lâu?', a: `Nội thành ${site.city} giao trong khoảng 2 giờ kể từ khi xác nhận đơn, từ ${site.openingHours.opens} đến ${site.openingHours.closes} hằng ngày.` },
  { q: 'Phí giao hoa là bao nhiêu?', a: `Miễn phí giao cho đơn từ ${formatPrice(site.shipping.freeFrom)}; đơn nhỏ hơn phí ${formatPrice(site.shipping.fee)} trong nội thành.` },
  { q: 'Thanh toán bằng cách nào?', a: 'Bạn có thể thanh toán khi nhận hàng (COD) hoặc chuyển khoản. Shop gọi xác nhận đơn trước khi cắm hoa.' },
  { q: 'Hoa giao có giống ảnh không?', a: 'Shop cắm theo mẫu, hoa có thể thay thế loại tương đương cùng tông màu khi hết mùa và sẽ báo trước cho bạn.' },
  { q: 'Có gửi ảnh hoa trước khi giao không?', a: 'Có. Shop gửi ảnh thực tế qua Zalo trước khi giao để bạn kiểm tra.' }
]

export const revalidate = 600

export default async function HomePage() {
  const [featured, all] = await Promise.all([featuredProducts(), getProducts()])
  return (
    <>
      <section className='hero'>
        <div className='container'>
          <div>
            <h1>Shop hoa tươi {site.city} – giao hoa nhanh 2 giờ</h1>
            <p className='lead'>
              {site.name} cắm hoa mới mỗi ngày: hoa sinh nhật, kệ hoa khai trương, hoa tình yêu, hoa cưới, hoa chia buồn và lan hồ điệp.
              Đặt online trong 1 phút, giao tận tay người nhận.
            </p>
            <div className='buy-actions'>
              <Link href='/san-pham' className='btn btn-primary'>Xem tất cả mẫu hoa</Link>
              <a href={`tel:${site.phoneE164}`} className='btn btn-outline'>Gọi {site.phone}</a>
            </div>
            <ul className='usp'>
              <li>Hoa tươi mới mỗi ngày</li>
              <li>Giao nhanh 2 giờ</li>
              <li>Tặng thiệp viết tay</li>
              <li>Gửi ảnh trước khi giao</li>
            </ul>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photoUrl(site.heroPhoto, 900, 700)} alt={`Tiệm hoa tươi ${site.name} tại ${site.city}`} width={900} height={700} fetchPriority='high' />
        </div>
      </section>

      <div className='container'>
        <UspGrid title={`Vì sao nên đặt hoa tại ${site.name}?`} />
      </div>

      <section className='section container' aria-labelledby='cats'>
        <h2 id='cats'>Danh mục hoa tươi</h2>
        <div className='cat-grid'>
          {categories.map((c) => {
            const first = all.find((p) => p.category === c.slug)
            return (
              <Link key={c.slug} href={`/${c.slug}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {first && <img src={productImage(first, 300)} alt={c.name} width={300} height={300} loading='lazy' />}
                {c.name}
              </Link>
            )
          })}
        </div>
      </section>

      <section className='section container' aria-labelledby='featured'>
        <h2 id='featured'>Mẫu hoa bán chạy</h2>
        <div className='grid'>
          {featured.map((p, i) => <ProductCard key={p.slug} p={p} priority={i < 2} />)}
        </div>
      </section>

      <section className='section container prose' aria-labelledby='about'>
        <h2 id='about'>Vì sao chọn {site.name}?</h2>
        <p>
          Chúng tôi là tiệm hoa tươi tại {site.address.district}, {site.address.city}, chuyên cắm hoa theo yêu cầu cho mọi dịp: sinh nhật, kỷ niệm,
          khai trương, đám cưới, chia buồn. Hoa được nhập mới mỗi sáng, cắm thủ công bởi florist nhiều năm kinh nghiệm.
        </p>
        <p>
          Shop giao hoa tận nơi tại {site.areaServed.join(', ')}. Mỗi đơn hàng đều được chụp ảnh gửi bạn trước khi giao và kèm thiệp viết tay miễn phí.
        </p>
      </section>

      <section className='section container' aria-labelledby='areas'>
        <h2 id='areas'>Giao hoa tận nơi tại {site.city}</h2>
        <ul className='chip-list'>
          {areas.map((a) => (
            <li key={a.slug}><Link href={areaPath(a)}>Shop hoa tươi {a.name}</Link></li>
          ))}
        </ul>
        <div style={{ marginTop: 20 }}><ContactBox /></div>
      </section>

      <section className='section container' aria-labelledby='blog'>
        <h2 id='blog'>Cẩm nang hoa tươi</h2>
        <div className='grid'>
          {posts.slice(0, 4).map((p) => (
            <article key={p.slug} className='card'>
              <div className='card-body'>
                <h3><Link href={`/blog/${p.slug}`}>{p.title}</Link></h3>
                <p className='muted'>{p.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className='section container prose faq' aria-labelledby='faq'>
        <h2 id='faq'>Câu hỏi thường gặp</h2>
        {homeFaqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
        <JsonLd data={faqJsonLd(homeFaqs)} />
      </section>
    </>
  )
}
