import Link from 'next/link'
import { formatPrice, type Site } from '@/config/site'
import { categories } from '@/data/categories'
import { CartBadge } from './cart/CartBadge'
import { Icon } from './Icon'
import { MainNav } from './MainNav'

export function Logo() {
  return (
    <svg width='30' height='30' viewBox='0 0 32 32' aria-hidden='true' className='logo-mark'>
      <path d='M16 30V12' stroke='currentColor' strokeWidth='1.6' strokeLinecap='round' />
      <path d='M16 20c-5 0-8-3-8-7 5 0 8 3 8 7zM16 16c4 0 7-2.5 7-6-4 0-7 2.5-7 6z' fill='currentColor' opacity='.85' />
      <circle cx='16' cy='7' r='4.2' fill='var(--yellow)' />
    </svg>
  )
}

export function Header({ site, logoSub, topbarLeft, topbarMid }: { site: Site; logoSub: string; topbarLeft: string; topbarMid: string }) {
  return (
    <header className='header'>
      <div className='topbar' data-edit='topbar'>
        <div className='container'>
          <span>{topbarLeft}</span>
          <span className='topbar-mid'>{topbarMid.split('{freeFrom}').join(formatPrice(site.shipping.freeFrom))}</span>
          <span className='topbar-links'>
            <a href={`tel:${site.phoneE164}`}>Hotline {site.phone}</a>
          </span>
        </div>
      </div>
      <div className='header-bar' data-edit='header'>
        <div className='container header-main'>
          <Link href='/' className='logo' aria-label={`${site.name} – Trang chủ`}>
            <Logo />
            <span className='logo-text'>
              <span className='logo-name'>{site.name}</span>
              <span className='logo-sub'>{logoSub}</span>
            </span>
          </Link>
          <MainNav
            categories={categories.map(({ slug, name, navName }) => ({ slug, name, navName }))}
            phone={site.phone}
            phoneE164={site.phoneE164}
            zalo={site.zalo}
          />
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
