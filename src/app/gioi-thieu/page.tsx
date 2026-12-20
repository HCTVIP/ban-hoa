import Link from 'next/link'
import type { Metadata } from 'next'
import { getContent, getSite } from '@/lib/content'
import { getProducts } from '@/lib/catalog'
import { uploadedImage } from '@/config/content'
import { productImage } from '@/data/products'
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
  const [c, products] = await Promise.all([getContent(), getProducts()])
  const a = c.about
  const photo = (id: number | null, k: number, w: number) => (id ? uploadedImage(id, w) : products[k] ? productImage(products[k], w) : null)
  const img1 = photo(a.image1, 0, 900)
  const img2 = photo(a.image2, 1, 900)
  const wide = photo(a.imageWide, 2, 1600)
  return (
    <div className='about'>
      <div className='container'>
        <Breadcrumbs items={[{ name: 'Giới thiệu', path: '/gioi-thieu' }]} />
      </div>
      <section className='container about-hero' data-edit='about-top'>
        <div className='about-pair'>
          {img1 && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={img1} alt='' width={600} height={750} fetchPriority='high' />
          )}
          {img2 && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={img2} alt='' width={600} height={750} fetchPriority='high' />
          )}
        </div>
        <h1>{a.title}</h1>
        {a.lead && <p className='lead'>{a.lead}</p>}
      </section>
      {wide && (
        <div className='container' data-edit='about-wide'>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className='about-wide' src={wide} alt='' width={1200} height={560} loading='lazy' />
        </div>
      )}
      <section className='container about-story' data-edit='about-story'>
        <h2>{a.storyTitle}</h2>
        <div className='prose'>
          <RichText text={a.storyBody} products={products} />
        </div>
        <Link href='/san-pham' className='btn btn-primary btn-lg'>{a.ctaLabel} <Icon name='arrow' size={18} /></Link>
      </section>
      <section className='container about-features' data-edit='about-features' aria-label='Điểm nổi bật'>
        <h2 className='about-values-title'>Giá trị chúng tôi hướng đến</h2>
        {a.features.map((f, i) => (
          <div key={i}>
            <span className='about-ico'><Icon name={FEATURE_ICONS[i]} size={26} /></span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
