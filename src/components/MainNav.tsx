'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Icon, type IconName } from './Icon'

export interface NavCategory {
  slug: string
  name: string
  navName: string
}

const CAT_ICONS: IconName[] = ['gift', 'leaf', 'bag', 'check']
const PAGE_ICONS: Record<string, IconName> = { '/khu-vuc-giao-hoa': 'truck', '/blog': 'leaf', '/gioi-thieu': 'gift', '/lien-he': 'chat' }

const pages = [
  { href: '/khu-vuc-giao-hoa', label: 'Khu vực giao' },
  { href: '/blog', label: 'Cẩm nang' },
  { href: '/gioi-thieu', label: 'Giới thiệu' },
  { href: '/lien-he', label: 'Liên hệ' }
]

/**
 * Menu chính.
 * - Máy tính: hiện thẳng từng danh mục sản phẩm và các trang chính trên thanh menu.
 * - Điện thoại, máy tính bảng (≤960px): nút ☰ mở bảng menu đầy đủ.
 */
export function MainNav({ categories, phone, phoneE164, zalo }: { categories: NavCategory[]; phone: string; phoneE164: string; zalo: string }) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const mobileBtn = useRef<HTMLButtonElement>(null)

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  const desktopItems = [...categories.map((c) => ({ href: `/${c.slug}`, label: c.navName })), ...pages]

  // Đổi trang thì đóng menu
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  // Esc đóng menu điện thoại
  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setMobileOpen(false)
      mobileBtn.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  // Menu điện thoại mở: khoá cuộn trang phía sau
  useEffect(() => {
    if (!mobileOpen) return
    const root = document.documentElement
    const prev = root.style.overflow
    root.style.overflow = 'hidden'
    return () => { root.style.overflow = prev }
  }, [mobileOpen])

  // Rộng ra máy tính thì đóng menu điện thoại
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 961px)')
    const onChange = () => { if (mq.matches) setMobileOpen(false) }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const current = (href: string) => (isActive(href) ? ('page' as const) : undefined)

  return (
    <>
      <nav aria-label='Menu chính' className='nav'>
        <ul>
          {desktopItems.map((p) => (
            <li key={p.href}>
              <Link href={p.href} aria-current={current(p.href)}>{p.label}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <button
        ref={mobileBtn}
        type='button'
        className='menu-toggle'
        aria-expanded={mobileOpen}
        aria-controls='mobile-menu'
        aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
        onClick={() => setMobileOpen((v) => !v)}
      >
        <span className='burger' aria-hidden='true'><i /><i /><i /></span>
      </button>

      {mobileOpen && <div className='mobile-backdrop' onClick={() => setMobileOpen(false)} aria-hidden='true' />}
      <div id='mobile-menu' className='mobile-menu' hidden={!mobileOpen}>
        <nav aria-label='Menu điện thoại' className='container'>
          <p className='mobile-menu-title'>Mẫu hoa theo dịp</p>
          <ul className='mobile-menu-cats'>
            {categories.map((c, i) => (
              <li key={c.slug} style={{ ['--i' as string]: i }}>
                <Link href={`/${c.slug}`} aria-current={current(`/${c.slug}`)} className={`mm-tile mm-t${i % 4}`}>
                  <span className='mm-ico'><Icon name={CAT_ICONS[i % CAT_ICONS.length]} size={22} /></span>
                  <span>{c.navName}</span>
                </Link>
              </li>
            ))}
            <li style={{ ['--i' as string]: categories.length }}>
              <Link href='/san-pham' aria-current={current('/san-pham')} className='mm-all'>Xem tất cả mẫu hoa <Icon name='arrow' size={16} /></Link>
            </li>
          </ul>
          <p className='mobile-menu-title'>Khám phá</p>
          <ul className='mobile-menu-pages'>
            {pages.map((p, i) => (
              <li key={p.href} style={{ ['--i' as string]: categories.length + 1 + i }}>
                <Link href={p.href} aria-current={current(p.href)}>
                  <span className='mm-ico mm-ico-sm'><Icon name={PAGE_ICONS[p.href] ?? 'check'} size={18} /></span>
                  <span>{p.label}</span>
                  <Icon name='arrow' size={16} />
                </Link>
              </li>
            ))}
          </ul>
          <div className='mobile-menu-contact'>
            <p>Cần tư vấn chọn hoa? <strong>{phone}</strong></p>
            <a href={`tel:${phoneE164}`} className='btn btn-primary' aria-label={`Gọi ${phone}`}><Icon name='phone' size={18} /> Gọi ngay</a>
            <a href={zalo} target='_blank' rel='noopener noreferrer' className='btn btn-zalo'><Icon name='chat' size={18} /> Nhắn Zalo</a>
          </div>
        </nav>
      </div>
    </>
  )
}
