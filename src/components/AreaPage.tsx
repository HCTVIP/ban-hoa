import Link from 'next/link'
import { formatPrice, site } from '@/config/site'
import { areaPath, areas, type Area } from '@/data/areas'
import { categories } from '@/data/categories'
import type { Product } from '@/data/products'
import { Breadcrumbs } from './Breadcrumbs'
import { Icon, type IconName } from './Icon'
import { ProductCard } from './ProductCard'
import { JsonLd } from './JsonLd'
import { Reviews } from './reviews/Reviews'
import { faqJsonLd, floristId } from '@/lib/seo'
import { absoluteUrl } from '@/config/site'
import type { ReviewRecord } from '@/lib/db'

export const usps = [
  ['truck', 'Giao nhanh, đúng giờ', 'Nội thành giao trong khoảng 2 giờ, hẹn giờ chính xác theo yêu cầu.'],
  ['wallet', `Miễn phí giao từ ${formatPrice(site.shipping.freeFrom)}`, `Đơn nhỏ hơn phí ${formatPrice(site.shipping.fee)} nội thành.`],
  ['gift', 'Tặng thiệp & băng rôn', 'Viết thiệp tay, in băng rôn kệ hoa miễn phí.'],
  ['camera', 'Gửi ảnh thực tế', 'Chụp ảnh hoa trước khi giao để bạn duyệt.'],
  ['leaf', 'Hoa tươi mỗi ngày', 'Hoa nhập mới mỗi sáng, cắm thủ công.'],
  ['card', 'Thanh toán linh hoạt', 'Tiền mặt khi nhận hoặc chuyển khoản.']
] as const satisfies readonly (readonly [IconName, string, string])[]

export function ContactBox({ areaName }: { areaName?: string }) {
  const mapQuery = encodeURIComponent(`${site.address.street}, ${site.address.district}, ${site.address.city}`)
  return (
    <aside className='contact-box' aria-label='Thông tin liên hệ'>
      <div>
        <p className='eyebrow'>Đặt hoa nhanh</p>
        <p className='contact-title'>Đặt hoa {areaName ? `giao ${areaName}` : ''} – liên hệ ngay</p>
        <p><Icon name='pin' size={16} /> {site.address.street}, {site.address.district}, {site.address.city}</p>
        <p><Icon name='clock' size={16} /> {site.openingHours.days}: {site.openingHours.opens} – {site.openingHours.closes}</p>
      </div>
      <div className='buy-actions'>
        <a className='btn btn-primary' href={`tel:${site.phoneE164}`}><Icon name='phone' size={18} /> Gọi {site.phone}</a>
        <a className='btn btn-zalo' href={site.zalo} target='_blank' rel='noopener noreferrer'><Icon name='chat' size={18} /> Nhắn Zalo</a>
        <a className='btn btn-outline' href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target='_blank' rel='noopener noreferrer'><Icon name='pin' size={18} /> Chỉ đường</a>
      </div>
    </aside>
  )
}

export function UspGrid({ title, dark = false }: { title: string; dark?: boolean }) {
  return (
    <section className={dark ? 'usp-band' : 'section'} aria-labelledby='usp-h'>
      <div className={dark ? 'container' : undefined}>
        <p className='eyebrow'>Lời hứa của tiệm</p>
        <h2 id='usp-h'>{title}</h2>
        <ul className='usp-grid'>
          {usps.map(([icon, t, d]) => (
            <li key={t}>
              <Icon name={icon} size={26} />
              <strong>{t}</strong>
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function areaFaqs(a: Area) {
  return [
    { q: `Shop có giao hoa tận nơi tại ${a.name} không?`, a: `Có. ${site.name} giao hoa tận nơi tại ${a.name}, thời gian giao dự kiến ${a.eta} kể từ khi xác nhận đơn.` },
    { q: `Phí giao hoa đến ${a.name} là bao nhiêu?`, a: `Miễn phí với đơn từ ${formatPrice(site.shipping.freeFrom)}; đơn nhỏ hơn phí ${formatPrice(site.shipping.fee)}.` },
    { q: `Có giao hoa khai trương, hoa chia buồn gấp tại ${a.name} không?`, a: 'Có. Shop ưu tiên đơn gấp, gọi xác nhận ngay và giao trong khung giờ sớm nhất có thể.' },
    { q: 'Đặt hoa bằng cách nào?', a: `Chọn mẫu trên website và đặt hàng, hoặc gọi/nhắn Zalo ${site.phone}. Shop gọi xác nhận trước khi cắm hoa.` }
  ]
}

export function AreaPage({ area, reviews, products }: { area: Area; reviews: ReviewRecord[]; products: Product[] }) {
  const path = areaPath(area)
  const faqs = areaFaqs(area)
  return (
    <div className='container'>
      <Breadcrumbs items={[{ name: 'Khu vực giao hoa', path: '/khu-vuc-giao-hoa' }, { name: `Shop hoa tươi ${area.name}`, path }]} />
      <header className='page-head'>
        <p className='eyebrow'>Giao hoa tận nơi · {area.eta}</p>
        <h1>Shop hoa tươi {area.name} – Giao hoa nhanh {area.eta}</h1>
        <p className='lead'>
          {site.name} nhận cắm và giao hoa tươi tận nơi tại {area.name} ({area.highlight}). Hoa sinh nhật, hoa khai trương, hoa tình yêu,
          hoa chia buồn, lan hồ điệp – đặt online hoặc gọi {site.phone}.
        </p>
      </header>
      <ContactBox areaName={area.name} />
      <UspGrid title={`Vì sao nên đặt hoa tại ${site.name}?`} />

      {categories.map((c) => {
        const items = products.filter((p) => p.category === c.slug).slice(0, 4)
        if (!items.length) return null
        return (
          <section key={c.slug} className='section' aria-labelledby={`c-${c.slug}`}>
            <h2 id={`c-${c.slug}`}>{c.name} {area.name} bán chạy</h2>
            <div className='grid'>{items.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
            <p className='see-more'><Link href={`/${c.slug}`} className='link-arrow'>Xem thêm {c.name.toLowerCase()} <Icon name='arrow' size={16} /></Link></p>
          </section>
        )
      })}

      <article className='section prose'>
        <h2>Shop hoa tươi {area.name} – hoa đẹp, giao nhanh</h2>
        <p>
          Bạn cần một bó hoa tặng sinh nhật, kệ hoa chúc mừng khai trương hay vòng hoa chia buồn tại {area.name}? {site.name} nhận đặt hoa
          online và giao tận nơi trong khu vực {area.highlight}. Hoa được cắm trong ngày, chụp ảnh gửi bạn duyệt trước khi giao.
        </p>
        <h2>Giao hoa {area.name} – đúng hẹn, tận tay người nhận</h2>
        <p>
          Thời gian giao dự kiến đến {area.name} là {area.eta} kể từ khi xác nhận đơn. Bạn có thể chọn khung giờ giao cụ thể khi đặt hàng;
          với kệ hoa khai trương, shop giao trước giờ khai trương để kịp dựng kệ và chỉnh băng rôn.
        </p>
        <h2>Mẫu hoa đa dạng cho mọi dịp</h2>
        <p>
          Shop có đủ mẫu {categories.map((c) => c.name.toLowerCase()).join(', ')}. Ngoài mẫu có sẵn, bạn có thể gửi ảnh mẫu tham khảo hoặc
          ngân sách mong muốn, florist sẽ tư vấn và cắm theo yêu cầu.
        </p>
        <h2>Cách đặt hoa giao {area.name}</h2>
        <ol>
          <li>Chọn mẫu hoa trên website và bấm <strong>Đặt hoa ngay</strong>.</li>
          <li>Điền thông tin người nhận tại {area.name}, ngày giờ giao và lời nhắn trên thiệp.</li>
          <li>Shop gọi xác nhận, gửi ảnh hoa thực tế và giao tận nơi.</li>
        </ol>
        <p className='muted'>
          Từ 01/07/2025 TP.HCM không còn cấp quận; shop vẫn giao toàn bộ các phường thuộc khu vực {area.name} cũ.
        </p>
      </article>

      <section className='prose faq' aria-labelledby='faq-h'>
        <h2 id='faq-h'>Câu hỏi thường gặp khi đặt hoa tại {area.name}</h2>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <Reviews reviews={reviews} title={`Khách hàng nói gì về ${site.name}`} />

      <nav className='section' aria-labelledby='other-areas'>
        <h2 id='other-areas'>Khu vực giao hoa khác</h2>
        <ul className='chip-list'>
          {areas.filter((a) => a.slug !== area.slug).map((a) => (
            <li key={a.slug}><Link href={areaPath(a)}>Shop hoa tươi {a.name}</Link></li>
          ))}
        </ul>
      </nav>

      <JsonLd
        data={[
          faqJsonLd(faqs),
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': absoluteUrl(path),
            url: absoluteUrl(path),
            name: `Shop hoa tươi ${area.name}`,
            inLanguage: 'vi-VN',
            about: { '@id': floristId() },
            spatialCoverage: { '@type': 'Place', name: `${area.name}, ${site.address.city}` }
          }
        ]}
      />
    </div>
  )
}
