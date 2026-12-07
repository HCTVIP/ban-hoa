import Link from 'next/link'
import { formatPrice, site } from '@/config/site'
import { categories } from '@/data/categories'
import { CartBadge } from './cart/CartBadge'
import { Icon } from './Icon'

export function Logo() {
  return (
    <svg width='30' height='30' viewBox='0 0 32 32' aria-hidden='true' className='logo-mark'>
      <path d='M16 30V12' stroke='currentColor' strokeWidth='1.6' strokeLinecap='round' />
      <path d='M16 20c-5 0-8-3-8-7 5 0 8 3 8 7zM16 16c4 0 7-2.5 7-6-4 0-7 2.5-7 6z' fill='currentColor' opacity='.85' />
      <circle cx='16' cy='7' r='4.2' fill='var(--clay)' />
    </svg>
  )
}

export function Header() {
  return (
    <header className='header'>
      <div className='topbar'>
        <div className='container'>
          <span>Giao hoa 2 giờ nội thành {site.city}</span>
          <span className='topbar-mid'>Miễn phí giao cho đơn từ {formatPrice(site.shipping.freeFrom)}</span>
          <a href={`tel:${site.phoneE164}`}>Hotline {site.phone}</a>
        </div>
      </div>
      <div className='header-bar'>
        <div className='container header-main'>
          <Link href='/' className='logo' aria-label={`${site.name} – Trang chủ`}>
            <Logo />
            <span className='logo-text'>
              <span className='logo-name'>{site.name}</span>
              <span className='logo-sub'>Atelier hoa tươi · từ {site.foundingYear}</span>
            </span>
          </Link>
          <nav aria-label='Danh mục hoa' className='nav'>
            <ul>
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}`}>{c.name}</Link>
                </li>
              ))}
              <li><Link href='/khu-vuc-giao-hoa'>Khu vực giao</Link></li>
              <li><Link href='/blog'>Cẩm nang</Link></li>
            </ul>
          </nav>
          <div className='header-actions'>
            <a href={`tel:${site.phoneE164}`} className='header-phone' aria-label={`Gọi ${site.phone}`}>
              <Icon name='phone' size={18} />
              <span>{site.phone}</span>
            </a>
            <CartBadge />
          </div>
        </div>
      </div>
    </header>
  )
}
