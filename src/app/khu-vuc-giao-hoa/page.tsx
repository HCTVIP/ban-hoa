import Link from 'next/link'
import type { Metadata } from 'next'
import { getContent, getSite } from '@/lib/content'
import { getProducts } from '@/lib/catalog'
import { productImage } from '@/data/products'
import { uploadedImage } from '@/config/content'
import { Icon } from '@/components/Icon'
import { RichText } from '@/components/RichText'
import { AREA_PREFIX } from '@/data/areas'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ContactBox } from '@/components/AreaPage'
import { pageMeta } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  return pageMeta({
    siteName: site.name,
    title: 'Shop Hoa Tươi Đà Nẵng - Điện Hoa Đẹp, Giao Tận Nơi',
    description: 'Shop hoa tươi Đà Nẵng Ngọc Bích nhận đặt hoa sinh nhật, khai trương, hoa tang lễ. Điện hoa online, giao tận nơi Hải Châu, Sơn Trà, Thanh Khê.',
    path: '/khu-vuc-giao-hoa'
  })
}

export default async function AreasPage() {
  const [content, products] = await Promise.all([getContent(), getProducts()])
  const p = content.areasPage
  const cards = content.areas
  const others = content.otherAreas
  // Ảnh dự phòng khi chưa tải ảnh riêng: ưu tiên ảnh thật của shop, chỉ lấy hoa sinh nhật/khai trương (tươi vui, hợp trang giao hoa),
  // mẫu giá cao (cắm cầu kỳ hơn) lên trước, xen kẽ hai danh mục, mỗi vị trí một ảnh khác nhau
  const cheer = products.filter((x) => x.category === 'hoa-sinh-nhat' || x.category === 'hoa-khai-truong')
  const rank = (x: (typeof products)[number]) => (x.imageId ? 1e9 : 0) + x.price
  const byCat = (c: string) => cheer.filter((x) => x.category === c).sort((a, b) => rank(b) - rank(a))
  const [bd, op] = [byCat('hoa-sinh-nhat'), byCat('hoa-khai-truong')]
  const pool = Array.from({ length: Math.max(bd.length, op.length) }, (_, i) => [bd[i], op[i]]).flat().filter(Boolean)
  const fallback = (k: number, w: number) => {
    const list = pool.length ? pool : products
    return list.length ? productImage(list[k % list.length], w) : null
  }
  const heroImg = p.image ? uploadedImage(p.image, 900) : fallback(0, 900)
  const heroImg2 = fallback(1, 600)
  return (
    <div className='container'>
      <Breadcrumbs items={[{ name: 'Khu vực giao hoa', path: '/khu-vuc-giao-hoa' }]} />
      <header className='areas-hero' data-edit='areas-head'>
        <div className='areas-hero-copy prose'>
          <p className='eyebrow'><Icon name='truck' size={16} /> Giao hoa tận nơi</p>
          <h1>{p.title}</h1>
          <RichText text={p.intro} />
          <p className='areas-hero-cta'>
            <a href='#khu-vuc' className='btn btn-primary'>Chọn khu vực giao <Icon name='arrow' size={18} /></a>
          </p>
        </div>
        <div className='areas-hero-media' aria-hidden='true'>
          {heroImg && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className='areas-hero-main' src={heroImg} alt='' width={520} height={650} fetchPriority='high' />
          )}
          {heroImg2 && !p.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className='areas-hero-sub' src={heroImg2} alt='' width={260} height={325} loading='lazy' />
          )}
        </div>
      </header>

      <section id='khu-vuc' className='section' data-edit='areas-list'>
        <div className='section-head'>
          <div>
            <h2>{p.listTitle}</h2>
            <p className='lead'>{p.listLead}</p>
          </div>
        </div>
        <ul className='area-cards'>
          {cards.map((a, i) => {
            const img = a.imageId ? uploadedImage(a.imageId, 700) : fallback(i + 2, 700)
            return (
              <li key={a.slug} data-edit={`area:${a.slug}`}>
                <Link href={`/${AREA_PREFIX}${a.slug}`} className='area-card'>
                  <span className='area-card-img'>
                    {img ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={img} alt={`Hoa giao tận nơi ${a.name}`} width={700} height={525} loading={i < 3 ? 'eager' : 'lazy'} />
                    ) : null}
                    <span className='area-card-tag'><Icon name='pin' size={14} /> {a.name}</span>
                  </span>
                  <span className='area-card-body'>
                    <strong>{a.cardTitle || `Shop hoa tươi ${a.name}`}</strong>
                    {a.cardDesc && <span className='area-card-desc'>{a.cardDesc}</span>}
                    {a.eta && <span className='muted'>Thời gian giao dự kiến: {a.eta}.</span>}
                    <span className='area-card-more'>Xem mẫu hoa <Icon name='arrow' size={16} /></span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <section className='section areas-other' data-edit='otherareas'>
        <h2>{p.otherTitle}</h2>
        <p>{p.otherLead}</p>
        <ul className='chip-list areas-chips'>
          {others.map((o) => <li key={o}>{o}</li>)}
        </ul>
        <p className='muted'>{p.otherNote}</p>
      </section>

      <section className='section prose areas-bottom' data-edit='areas-bottom'>
        <RichText text={p.bottom} />
      </section>
      <div className='section'><ContactBox /></div>
    </div>
  )
}
