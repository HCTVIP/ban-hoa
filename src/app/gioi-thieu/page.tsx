import Link from 'next/link'
import type { Metadata } from 'next'
import { getContent, getSite } from '@/lib/content'
import { getProducts } from '@/lib/catalog'
import { uploadedImage } from '@/config/content'
import { categories } from '@/data/categories'
import { productImage } from '@/data/products'
import { picker } from '@/lib/best-images'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Icon, type IconName } from '@/components/Icon'
import { RichText } from '@/components/RichText'
import { pageMeta } from '@/lib/seo'

export const revalidate = 600

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  return pageMeta({
    siteName: site.name,
    title: `Về ${site.name} – tiệm hoa tươi ${site.city}`,
    description: `${site.name} – tiệm hoa tươi tại ${site.address.district}, ${site.address.city}. Cắm hoa thủ công, hoa nhập mới mỗi ngày, giao tận nơi.`,
    path: '/gioi-thieu'
  })
}

const FEATURE_ICONS: IconName[] = ['gift', 'leaf', 'chat', 'check']

export default async function AboutPage() {
  // Nội dung trang đã áp dụng bản chỉnh trong trang quản trị
  const [c, products, site] = await Promise.all([getContent(), getProducts(), getSite()])
  const a = c.about
  // Ảnh chưa tải lên: tự lấy các mẫu đẹp nhất (ảnh thật, giá cao), hoa tươi vui trước; mỗi vị trí một ảnh khác nhau
  const next = picker(products, ['hoa-sinh-nhat', 'hoa-khai-truong'])
  const auto = (w: number) => {
    const p = next()
    return p ? productImage(p, w) : null
  }
  const img1 = a.image1 ? uploadedImage(a.image1, 900) : auto(900)
  const img2 = a.image2 ? uploadedImage(a.image2, 900) : auto(900)
  const img3 = auto(900)
  const wide = a.imageWide ? uploadedImage(a.imageWide, 1600) : auto(1600)
  const strip = [auto(500), auto(500), auto(500), auto(500)].filter((x): x is string => Boolean(x))
  const catCount = categories.filter((k) => products.some((p) => p.category === k.slug)).length
  const stats = [
    { n: `${products.length}`, t: 'mẫu hoa để chọn' },
    { n: `${catCount}`, t: 'dòng hoa theo dịp' },
    { n: `${site.openingHours.opens}–${site.openingHours.closes}`, t: 'nhận đơn mỗi ngày' },
    { n: site.city, t: 'giao hoa tận nơi' }
  ]
  return (
    <div className='about ab'>
      <div className='container'>
        <Breadcrumbs items={[{ name: 'Giới thiệu', path: '/gioi-thieu' }]} />
      </div>

      <section className='container ab-hero' data-edit='about-top'>
        <div className='ab-hero-copy'>
          <p className='eyebrow'><Icon name='leaf' size={16} /> Về chúng tôi</p>
          <h1>{a.title}</h1>
          {a.lead && <p className='lead'>{a.lead}</p>}
          <div className='ab-actions'>
            <Link href='/san-pham' className='btn btn-primary btn-lg'>{a.ctaLabel} <Icon name='arrow' size={18} /></Link>
            <a href={site.zalo} target='_blank' rel='noopener noreferrer' className='btn btn-outline btn-lg'><Icon name='chat' size={18} /> Nhắn Zalo</a>
          </div>
        </div>
        <div className='ab-collage' aria-hidden='true'>
          {img1 && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className='ab-c1' src={img1} alt='' width={600} height={750} fetchPriority='high' />
          )}
          {img2 && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className='ab-c2' src={img2} alt='' width={400} height={400} fetchPriority='high' />
          )}
          {img3 && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className='ab-c3' src={img3} alt='' width={400} height={400} loading='lazy' />
          )}
          <span className='ab-badge'>Hoa tươi<br />giao tận nơi</span>
        </div>
      </section>

      <section className='container' aria-label='Con số nổi bật'>
        <dl className='ab-stats'>
          {stats.map((s) => (
            <div key={s.t}>
              <dt>{s.n}</dt>
              <dd>{s.t}</dd>
            </div>
          ))}
        </dl>
      </section>

      {wide && (
        <div className='container' data-edit='about-wide'>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className='about-wide ab-wide' src={wide} alt='' width={1200} height={560} loading='lazy' />
        </div>
      )}

      <section className='container ab-story' data-edit='about-story'>
        <aside className='ab-story-side'>
          <p className='eyebrow'>Câu chuyện</p>
          <h2>{a.storyTitle}</h2>
          {strip.length > 0 && (
            <div className='ab-strip' aria-hidden='true'>
              {strip.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i} src={src} alt='' width={250} height={312} loading='lazy' />
              ))}
            </div>
          )}
          <Link href='/san-pham' className='btn btn-primary'>{a.ctaLabel} <Icon name='arrow' size={18} /></Link>
        </aside>
        <div className='prose ab-prose'>
          <RichText text={a.storyBody} products={products} />
        </div>
      </section>

      <section className='container about-features ab-values' data-edit='about-features' aria-label='Điểm nổi bật'>
        <h2 className='about-values-title'>Giá trị chúng tôi hướng đến</h2>
        {a.features.map((f, i) => (
          <div key={i}>
            <span className='about-ico'><Icon name={FEATURE_ICONS[i % FEATURE_ICONS.length]} size={26} /></span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </section>

      <section className='container ab-cta'>
        <div>
          <h2>Cần tư vấn chọn hoa?</h2>
          <p>Nhắn Zalo hoặc gọi hotline, shop gợi ý mẫu phù hợp dịp và ngân sách, báo giá ngay.</p>
        </div>
        <div className='ab-actions'>
          <a href={site.zalo} target='_blank' rel='noopener noreferrer' className='btn btn-lg ab-cta-btn'><Icon name='chat' size={18} /> Nhắn Zalo</a>
          <a href={`tel:${site.phoneE164}`} className='btn btn-lg ab-cta-ghost'><Icon name='phone' size={18} /> {site.phone}</a>
        </div>
      </section>
    </div>
  )
}
