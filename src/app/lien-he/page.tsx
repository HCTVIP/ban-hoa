import { getContent, getSite } from '@/lib/content'
import { RichText } from '@/components/RichText'
import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ContactForm } from '@/components/ContactForm'
import { pageMeta } from '@/lib/seo'

export async function generateMetadata() {
  const site = await getSite()
  return pageMeta({ siteName: (await getSite()).name,
  title: `Liên hệ đặt hoa – Hotline ${site.phone}`,
  description: `Liên hệ ${site.name}: ${site.address.street}, ${site.address.district}, ${site.address.city}. Hotline ${site.phone}, mở cửa ${site.openingHours.opens}–${site.openingHours.closes} hằng ngày.`,
  path: '/lien-he'
})
}

export default async function ContactPage() {
  // Thông tin shop đã áp dụng bản chỉnh trong trang quản trị
  const [site, content] = await Promise.all([getSite(), getContent()])
  const mapQuery = encodeURIComponent(`${site.address.street}, ${site.address.district}, ${site.address.city}`)
  return (
    <div className='container'>
      <Breadcrumbs items={[{ name: 'Liên hệ', path: '/lien-he' }]} />
      <div className='section cart-layout'>
        <div className='prose'>
          <p className='eyebrow'>Hỗ trợ khách hàng</p>
          <h1>Liên hệ {site.name}</h1>
          {content.contact.intro && <RichText text={content.contact.intro} />}
          <address style={{ fontStyle: 'normal' }}>
            <p><strong>Địa chỉ:</strong> {site.address.street}, {site.address.district}, {site.address.city}</p>
            {site.branches.map((b, i) => (
              <p key={i}>
                <strong>{b.name || `Chi nhánh ${i + 1}`}:</strong> {[b.street, b.district, b.city].filter(Boolean).join(', ')}
                {b.phone && <> · <a href={`tel:${b.phone.replace(/\s/g, '')}`}>{b.phone}</a></>}
              </p>
            ))}
            <p><strong>Hotline:</strong> <a href={`tel:${site.phoneE164}`}>{site.phone}</a></p>
            <p><strong>Zalo:</strong> <a href={site.zalo} target='_blank' rel='noopener noreferrer'>{site.zaloPhone}</a></p>
            <p><strong>Email:</strong> <a href={`mailto:${site.email}`}>{site.email}</a></p>
            <p><strong>Giờ mở cửa:</strong> {site.openingHours.days}, {site.openingHours.opens} – {site.openingHours.closes}</p>
          </address>
          <p>
            <a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target='_blank' rel='noopener noreferrer'>
              Xem đường đi trên Google Maps
            </a>
          </p>
        </div>
        <div>
          <h2>Gửi yêu cầu tư vấn</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
