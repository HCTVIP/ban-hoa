import Link from 'next/link'
import { formatPrice, type Site, fullAddress } from '@/config/site'
import { getAreas, getContent, getSite } from '@/lib/content'
import { areaPath, type Area } from '@/data/areas'
import { categories, getCategory } from '@/data/categories'
import type { Product } from '@/data/products'
import { Breadcrumbs } from './Breadcrumbs'
import { Icon, type IconName } from './Icon'
import { ProductCard } from './ProductCard'
import { JsonLd } from './JsonLd'
import { Reviews } from './reviews/Reviews'
import { faqJsonLd, floristId } from '@/lib/seo'
import { absoluteUrl } from '@/config/site'
import type { ReviewRecord } from '@/lib/db'

/** Biểu tượng cho 6 ô "Lời hứa của tiệm" (nội dung chỉnh trong trang quản trị) */
const USP_ICONS: IconName[] = ['truck', 'wallet', 'gift', 'camera', 'leaf', 'card']

export async function ContactBox({ areaName }: { areaName?: string }) {
  const [site, content] = await Promise.all([getSite(), getContent()])
  const mapQuery = encodeURIComponent(`${fullAddress(site.address)}`)
  const boxTitle = content.sections.boxTitle.split('{area}').join(areaName ? `giao ${areaName}` : '').replace(/\s+/g, ' ').trim()
  return (
    <aside className='contact-box' aria-label='Thông tin liên hệ' data-edit='contactbox'>
      <div>
        {content.sections.boxEyebrow && <p className='eyebrow'>{content.sections.boxEyebrow}</p>}
        <p className='contact-title'>{boxTitle}</p>
        {fullAddress(site.address) && <p><Icon name='pin' size={16} /> {fullAddress(site.address)}</p>}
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

export async function UspGrid({ title, dark = false }: { title: string; dark?: boolean }) {
  const c = await getContent()
  return (
    <section className={dark ? 'usp-band' : 'section'} aria-labelledby='usp-h'>
      <div className={dark ? 'container' : undefined}>
        {c.sections.uspEyebrow && <p className='eyebrow'>{c.sections.uspEyebrow}</p>}
        <h2 id='usp-h'>{title}</h2>
        <ul className='usp-grid'>
          {c.usps.map((u, i) => (
            <li key={i}>
              <Icon name={USP_ICONS[i] ?? 'leaf'} size={26} />
              <strong>{u.title}</strong>
              <span>{u.desc}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function areaFaqs(a: Area, site: Site) {
  return [
    { q: `Shop có giao hoa tận nơi tại ${a.name} không?`, a: `Có. ${site.name} giao hoa tận nơi tại ${a.name}, ${a.eta ? `thời gian giao dự kiến ${a.eta} kể từ khi xác nhận đơn` : 'thời gian giao shop xác nhận theo địa chỉ khi nhận đơn'}.` },
    { q: `Phí giao hoa đến ${a.name} là bao nhiêu?`, a: `Miễn phí với đơn từ ${formatPrice(site.shipping.freeFrom)}; đơn nhỏ hơn phí ${formatPrice(site.shipping.fee)}.` },
    { q: `Có giao hoa khai trương, hoa chia buồn gấp tại ${a.name} không?`, a: 'Có. Shop ưu tiên đơn gấp, gọi xác nhận ngay và giao trong khung giờ sớm nhất có thể.' },
    { q: `Cần lưu ý gì khi gửi hoa đến ${a.name}?`, a: a.tip },
    { q: 'Đặt hoa bằng cách nào?', a: `Chọn mẫu trên website và đặt hàng, hoặc gọi ${site.phone}, nhắn Zalo ${site.zaloPhone}. Shop gọi xác nhận trước khi cắm hoa.` }
  ]
}

export async function AreaPage({ area, reviews, products }: { area: Area; reviews: ReviewRecord[]; products: Product[] }) {
  const [site, content, areas] = await Promise.all([getSite(), getContent(), getAreas()])
  const path = areaPath(area)
  const faqs = areaFaqs(area, site)
  const popularCats = area.popular.slice(0, 3).map((slug) => getCategory(slug)!).filter(Boolean)
  const otherCats = categories.filter((c) => !popularCats.includes(c))
  const catBlocks = popularCats
    .map((c) => ({ c, items: products.filter((p) => p.category === c.slug).slice(0, 4) }))
    .filter((b) => b.items.length > 0)
  const nearby = area.nearby.map((slug) => areas.find((a) => a.slug === slug)).filter((a): a is Area => !!a)
  return (
    <div className='container'>
      <Breadcrumbs items={[{ name: 'Khu vực giao hoa', path: '/khu-vuc-giao-hoa' }, { name: `Shop hoa tươi ${area.name}`, path }]} />
      <header className='page-head'>
        <p className='eyebrow'>Giao hoa tận nơi{area.eta ? ` · ${area.eta}` : ''}</p>
        <h1>Shop hoa tươi {area.name}</h1>
        <p className='lead'>{area.intro}</p>
      </header>
      <ContactBox areaName={area.name} />
      <UspGrid title={content.sections.uspTitle} />

      {catBlocks.map(({ c, items }, idx) => (
        <section key={c.slug} className='section' aria-labelledby={`c-${c.slug}`}>
          <h2 id={`c-${c.slug}`}>{c.name} {area.name} bán chạy</h2>
          <div className='grid'>{items.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
          <p className='see-more'><Link href={`/${c.slug}`} className='link-arrow'>Xem thêm {c.name.toLowerCase()} <Icon name='arrow' size={16} /></Link></p>
          {idx === catBlocks.length - 1 && (
            <p className='see-more muted'>
              Danh mục khác:{' '}
              {otherCats.map((o, i) => (
                <span key={o.slug}>{i > 0 && ' · '}<Link href={`/${o.slug}`}>{o.name}</Link></span>
              ))}
            </p>
          )}
        </section>
      ))}

      <article className='section prose'>
        <h2>Nơi khách hay gửi hoa tại {area.name}</h2>
        <p>Shop thường giao hoa đến {area.highlight}. Một số địa điểm quen thuộc:</p>
        <ul>
          {area.places.map((p) => <li key={p}>{p}</li>)}
        </ul>
        <h2>Lưu ý khi giao hoa {area.name}</h2>
        <p>{area.tip}</p>
        <p>
          {area.eta ? `Thời gian giao dự kiến đến ${area.name} là ${area.eta} kể từ khi xác nhận đơn.` : `Thời gian giao đến ${area.name} phụ thuộc địa chỉ và thời điểm đặt, shop xác nhận khi nhận đơn.`} Hoa được cắm trong ngày, chụp ảnh gửi bạn duyệt
          trước khi giao.
        </p>
        <h2>Cách đặt hoa giao {area.name}</h2>
        <ol>
          <li>Chọn mẫu hoa trên website và bấm <strong>Đặt hoa ngay</strong>, hoặc gọi {site.phone}, nhắn Zalo {site.zaloPhone}.</li>
          <li>Điền thông tin người nhận tại {area.name}, ngày giờ giao và lời nhắn trên thiệp.</li>
          <li>Shop gọi xác nhận, gửi ảnh hoa thực tế và giao tận nơi.</li>
        </ol>
        <p className='muted'>
          Từ 01/07/2025 các xã được sắp xếp theo đơn vị hành chính mới; shop vẫn giao toàn bộ khu vực {area.name} theo địa danh quen thuộc.
        </p>
      </article>

      <section className='section prose faq' aria-labelledby='faq-h'>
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
          {nearby.map((a) => (
            <li key={a.slug}><Link href={areaPath(a)}>Shop hoa tươi {a.name}</Link></li>
          ))}
        </ul>
        <p className='see-more'><Link href='/khu-vuc-giao-hoa' className='link-arrow'>Tất cả khu vực giao hoa <Icon name='arrow' size={16} /></Link></p>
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
