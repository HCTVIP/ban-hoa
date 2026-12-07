import Link from 'next/link'
import { site } from '@/config/site'
import { categories } from '@/data/categories'
import { CartBadge } from './cart/CartBadge'

export function Header() {
  return (
    <header className='header'>
      <div className='topbar'>
        <div className='container'>
          <span>🌸 Giao hoa nhanh 2 giờ nội thành {site.city}</span>
          <a href={`tel:${site.phoneE164}`}>Hotline: {site.phone}</a>
        </div>
      </div>
      <div className='container header-main'>
        <Link href='/' className='logo' aria-label={`${site.name} – Trang chủ`}>
          <svg width='34' height='34' viewBox='0 0 64 64' aria-hidden='true'>
            <g fill='#e75480'>
              <ellipse cx='32' cy='18' rx='9' ry='14' />
              <ellipse cx='32' cy='46' rx='9' ry='14' />
              <ellipse cx='18' cy='32' rx='14' ry='9' />
              <ellipse cx='46' cy='32' rx='14' ry='9' />
            </g>
            <circle cx='32' cy='32' r='8' fill='#ffd166' />
          </svg>
          <span>{site.name}</span>
        </Link>
        <CartBadge />
      </div>
      <nav aria-label='Danh mục hoa' className='nav'>
        <div className='container'>
          <ul>
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}`}>{c.name}</Link>
              </li>
            ))}
            <li><Link href='/khu-vuc-giao-hoa'>Khu vực giao</Link></li>
            <li><Link href='/blog'>Cẩm nang</Link></li>
            <li><Link href='/lien-he'>Liên hệ</Link></li>
          </ul>
        </div>
      </nav>
    </header>
  )
}
