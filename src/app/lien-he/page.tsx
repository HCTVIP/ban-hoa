import { fullAddress } from '@/config/site'
import { getContent, getSite } from '@/lib/content'
import { getProducts } from '@/lib/catalog'
import { productImage } from '@/data/products'
import { picker } from '@/lib/best-images'
import { Icon, type IconName } from '@/components/Icon'
import { RichText } from '@/components/RichText'
import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ContactForm } from '@/components/ContactForm'
import { pageMeta } from '@/lib/seo'

export async function generateMetadata() {
  const site = await getSite()
  return pageMeta({ siteName: (await getSite()).name,
  title: `Liên hệ đặt hoa – Hotline ${site.phone}`,
  description: `Liên hệ ${site.name}: ${fullAddress(site.address)}. Hotline ${site.phone}, mở cửa ${site.openingHours.opens}–${site.openingHours.closes} hằng ngày.`,
  path: '/lien-he'
})
}

export default async function ContactPage() {
  // Thông tin shop đã áp dụng bản chỉnh trong trang quản trị
  const [site, content, products] = await Promise.all([getSite(), getContent(), getProducts()])
  const mapQuery = encodeURIComponent(`${fullAddress(site.address)}`)
  const next = picker(products, ['hoa-sinh-nhat', 'hoa-khai-truong'])
  const pick = (w: number) => {
    const p = next()
    return p ? productImage(p, w) : null
  }
  const img1 = pick(800)
  const img2 = pick(500)
  const cards: { icon: IconName; label: string; value: string; href: string; note: string; ext?: boolean }[] = [
    { icon: 'phone', label: 'Hotline', value: site.phone, href: `tel:${site.phoneE164}`, note: 'Gọi để đặt hoa nhanh nhất' },
    { icon: 'chat', label: 'Zalo', value: site.zaloPhone, href: site.zalo, note: 'Nhắn tin, gửi mẫu hoa, nhận ảnh thật', ext: true },
    ...(site.messenger ? [{ icon: 'messenger' as IconName, label: 'Messenger', value: 'Nhắn qua Facebook', href: site.messenger, note: 'Trả lời trong giờ mở cửa', ext: true }] : []),
    { icon: 'clock', label: 'Giờ mở cửa', value: `${site.openingHours.opens} – ${site.openingHours.closes}`, href: '', note: site.openingHours.days }
  ]
  const address = fullAddress(site.address)
  return (
    <div className='container ct'>
      <Breadcrumbs items={[{ name: 'Liên hệ', path: '/lien-he' }]} />
      <header className='ct-hero' data-edit='contact'>
        <div className='ct-hero-copy prose'>
          <p className='eyebrow'><Icon name='chat' size={16} /> Hỗ trợ khách hàng</p>
          <h1>Liên hệ {site.name}</h1>
          {content.contact.intro ? (
            <RichText text={content.contact.intro} />
          ) : (
            <p className='lead'>Nhắn Zalo hoặc gọi hotline để được tư vấn mẫu hoa phù hợp dịp và ngân sách, báo giá ngay và giao tận nơi.</p>
          )}
          <div className='ct-actions'>
            <a href={site.zalo} target='_blank' rel='noopener noreferrer' className='btn btn-primary btn-lg'><Icon name='chat' size={18} /> Nhắn Zalo</a>
            <a href={`tel:${site.phoneE164}`} className='btn btn-outline btn-lg'><Icon name='phone' size={18} /> {site.phone}</a>
          </div>
        </div>
        <div className='ct-hero-media' aria-hidden='true'>
          {img1 && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className='ct-img-main' src={img1} alt='' width={440} height={550} fetchPriority='high' />
          )}
          {img2 && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className='ct-img-sub' src={img2} alt='' width={220} height={275} loading='lazy' />
          )}
        </div>
      </header>

      <ul className='ct-cards'>
        {cards.map((c) => {
          const body = (
            <>
              <span className='ct-ico'><Icon name={c.icon} size={24} /></span>
              <small>{c.label}</small>
              <strong>{c.value}</strong>
              <span className='ct-note'>{c.note}</span>
            </>
          )
          return (
            <li key={c.label}>
              {c.href ? (
                <a className='ct-card' href={c.href} {...(c.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{body}</a>
              ) : (
                <div className='ct-card'>{body}</div>
              )}
            </li>
          )
        })}
      </ul>

      <section className='ct-main'>
        <div className='ct-info'>
          <h2>Ghé tiệm</h2>
          <address>
            {address && (
              <p><Icon name='pin' size={20} /> <span><strong>Địa chỉ</strong>{address}</span></p>
            )}
            {site.branches.map((b, i) => (
              <p key={i}>
                <Icon name='pin' size={20} />
                <span>
                  <strong>{b.name || `Chi nhánh ${i + 1}`}</strong>
                  {[b.street, b.district, b.city].filter(Boolean).join(', ')}
                  {b.phone && <> · <a href={`tel:${b.phone.replace(/\s/g, '')}`}>{b.phone}</a></>}
                </span>
              </p>
            ))}
            <p><Icon name='chat' size={20} /> <span><strong>Email</strong><a href={`mailto:${site.email}`}>{site.email}</a></span></p>
            <p><Icon name='clock' size={20} /> <span><strong>Giờ mở cửa</strong>{site.openingHours.days}, {site.openingHours.opens} – {site.openingHours.closes}</span></p>
          </address>
          {address && (
            <a className='btn btn-outline' href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target='_blank' rel='noopener noreferrer'>
              <Icon name='pin' size={18} /> Xem đường đi trên Google Maps
            </a>
          )}
        </div>
        <div className='ct-form'>
          <h2>Gửi yêu cầu tư vấn</h2>
          <p className='muted'>Để lại thông tin, shop gọi lại xác nhận mẫu hoa, giá và giờ giao.</p>
          <ContactForm />
        </div>
      </section>
    </div>
  )
}
