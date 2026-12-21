import Link from 'next/link'
import { fullAddress, type Site } from '@/config/site'
import { categories } from '@/data/categories'
import { Logo } from './Header'
import { Icon } from './Icon'

/** Đoạn chữ bên trái: mỗi câu dạng "Tiêu đề: nội dung" thành 2 dòng (đậm / thường), giống cột địa chỉ */
function QuoteItems({ text }: { text: string }) {
  const items = text.split(/\n+|(?<=[.!?])\s+/).map((t) => t.trim()).filter(Boolean)
  return (
    <div className='footer-quote'>
      {items.map((t, i) => {
        const k = t.indexOf(':')
        return k > 0 && k < 70 ? (
          <p key={i} className='fi'><strong>{t.slice(0, k + 1)}</strong><span>{t.slice(k + 1).trim()}</span></p>
        ) : (
          <p key={i} className='fi'><span>{t}</span></p>
        )
      })}
    </div>
  )
}

export function Footer({ site, quote, ctaTitle, ctaText, title, copyright, size, weight }: { site: Site; quote: string; ctaTitle: string; ctaText: string; title: string; copyright: string; size: string; weight: string }) {
  return (
    <>
    <div className='container cta-wrap'>
      <section className='cta-band' aria-labelledby='cta-h' data-edit='cta'>
        <div>
          <h2 id='cta-h'>{ctaTitle}</h2>
          <p>{ctaText}</p>
        </div>
        <div className='cta-actions'>
          <a className='btn btn-navy btn-lg' href={`tel:${site.phoneE164}`}><Icon name='phone' size={18} /> Gọi {site.phone}</a>
          <a className='btn btn-white btn-lg' href={site.zalo} target='_blank' rel='noopener noreferrer'><Icon name='chat' size={18} /> Nhắn Zalo</a>
        </div>
      </section>
    </div>
    <footer className='footer ft' data-edit='footer' style={{ '--footer-fs': `${size}rem`, '--footer-fw': weight } as React.CSSProperties}>
      <div className='container ft-grid'>
        <div className='ft-brand'>
          <Link href='/' className='logo logo-light' aria-label={`${site.name} – Trang chủ`}>
            <Logo />
            <span className='logo-name'>{site.name}</span>
          </Link>
          <QuoteItems text={quote} />
          <div className='ft-social'>
            <a href={site.zalo} target='_blank' rel='noopener noreferrer' aria-label='Zalo'><Icon name='chat' size={20} /><span>Zalo</span></a>
            {site.messenger && <a href={site.messenger} target='_blank' rel='noopener noreferrer' aria-label='Messenger'><Icon name='messenger' size={20} /><span>Messenger</span></a>}
            <a href={`tel:${site.phoneE164}`} aria-label={`Gọi ${site.phone}`}><Icon name='phone' size={20} /><span>{site.phone}</span></a>
          </div>
        </div>
        <nav className='ft-col' aria-label='Mẫu hoa'>
          <p className='ft-head'>Mẫu hoa</p>
          <ul>
            {categories.map((c) => <li key={c.slug}><Link href={`/${c.slug}`}>{c.name}</Link></li>)}
            <li><Link href='/san-pham'>Tất cả mẫu hoa</Link></li>
          </ul>
        </nav>
        <nav className='ft-col' aria-label='Khám phá'>
          <p className='ft-head'>Khám phá</p>
          <ul>
            <li><Link href='/khu-vuc-giao-hoa'>Khu vực giao hoa</Link></li>
            <li><Link href='/blog'>Cẩm nang hoa tươi</Link></li>
            <li><Link href='/gioi-thieu'>Giới thiệu</Link></li>
            <li><Link href='/lien-he'>Liên hệ</Link></li>
            <li><Link href='/chinh-sach-giao-hang'>Chính sách giao hàng</Link></li>
          </ul>
        </nav>
        <address className='ft-col footer-contact'>
          <p className='ft-head'>{title || 'Liên hệ'}</p>
          {fullAddress(site.address) && <p className='fi'><Icon name='pin' size={16} /><span className='fi-body'><span>{fullAddress(site.address)}</span></span></p>}
          {site.branches.map((b, i) => (
            <p key={i} className='fi'><Icon name='pin' size={16} /><span className='fi-body'>{b.name && <strong>{b.name}:</strong>}<span>{[b.street, b.district, b.city].filter(Boolean).join(', ')}</span></span></p>
          ))}
          <p className='fi'><Icon name='phone' size={16} /><span className='fi-body'><a href={`tel:${site.phoneE164}`}>{site.phone}</a></span></p>
          <p className='fi'><Icon name='chat' size={16} /><span className='fi-body'><a href={`mailto:${site.email}`}>{site.email}</a></span></p>
          <p className='fi'><Icon name='clock' size={16} /><span className='fi-body'><span>{site.openingHours.days}, {site.openingHours.opens} – {site.openingHours.closes}</span></span></p>
        </address>
      </div>
      <p className='copyright container ft-bottom'>
        <span>{copyright.split('{year}').join(String(new Date().getFullYear())).split('{name}').join(site.name).split('{city}').join(site.address.city || site.city)}</span>
      </p>
    </footer>
    </>
  )
}
