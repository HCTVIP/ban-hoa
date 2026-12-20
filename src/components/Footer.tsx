import Link from 'next/link'
import { fullAddress, type Site } from '@/config/site'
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
    <footer className='footer' data-edit='footer' style={{ '--footer-fs': `${size}rem`, '--footer-fw': weight } as React.CSSProperties}>
      <div className='container footer-top'>
        <div className='footer-brand'>
          <Link href='/' className='logo logo-light' aria-label={`${site.name} – Trang chủ`}>
            <Logo />
            <span className='logo-name'>{site.name}</span>
          </Link>
          <QuoteItems text={quote} />
        </div>
        <address className='footer-contact'>
          {title && <p className='footer-title'>{title}</p>}
          {fullAddress(site.address) && <p className='fi'><Icon name='pin' size={16} /><span className='fi-body'><span>{fullAddress(site.address)}</span></span></p>}
          {site.branches.map((b, i) => (
            <p key={i} className='fi'><Icon name='pin' size={16} /><span className='fi-body'>{b.name && <strong>{b.name}:</strong>}<span>{[b.street, b.district, b.city].filter(Boolean).join(', ')}</span></span></p>
          ))}
        </address>
      </div>
      <p className='copyright container'>
        <span>{copyright.split('{year}').join(String(new Date().getFullYear())).split('{name}').join(site.name).split('{city}').join(site.address.city || site.city)}</span>
      </p>
    </footer>
    </>
  )
}
