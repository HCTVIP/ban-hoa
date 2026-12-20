import Link from 'next/link'
import { fullAddress, type Site } from '@/config/site'
import { Logo } from './Header'
import { Icon } from './Icon'

export function Footer({ site, quote, ctaTitle, ctaText, title, size, weight }: { site: Site; quote: string; ctaTitle: string; ctaText: string; title: string; size: string; weight: string }) {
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
          <p className='footer-quote'>{quote}</p>
        </div>
        <address className='footer-contact'>
          {title && <p className='footer-title'>{title}</p>}
          {fullAddress(site.address) && <p><Icon name='pin' size={16} /> {fullAddress(site.address)}</p>}
          {site.branches.map((b, i) => (
            <p key={i}><Icon name='pin' size={16} /> {b.name && <strong>{b.name}: </strong>}{[b.street, b.district, b.city].filter(Boolean).join(', ')}</p>
          ))}
        </address>
      </div>
      <p className='copyright container'>
        <span>© {new Date().getFullYear()} {site.name}. Hoa tươi giao tận nơi tại {site.city}.</span>
      </p>
    </footer>
    </>
  )
}
