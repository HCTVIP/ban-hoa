'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

export interface NavCategory {
  slug: string
  name: string
  navName: string
}

const pages = [
  { href: '/khu-vuc-giao-hoa', label: 'Khu vực giao' },
  { href: '/blog', label: 'Cẩm nang' },
  { href: '/gioi-thieu', label: 'Giới thiệu' },
  { href: '/lien-he', label: 'Liên hệ' }
]

/**
 * Menu chính.
 * - Máy tính: các danh mục sản phẩm và các trang chính nằm thẳng trên thanh menu (không dropdown).
 * - Điện thoại, máy tính bảng (≤960px): nút ☰ mở bảng menu đầy đủ.
 */
export function MainNav({ categories, phone, phoneE164, zalo }: { categories: NavCategory[]; phone: string; phoneE164: string; zalo: string }) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const mobileBtn = useRef<HTMLButtonElement>(null)

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  // Đổi trang thì đóng menu
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  // Esc đóng menu điện thoại và trả focus về nút mở
  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        mobileBtn.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  // Menu điện thoại mở: khoá cuộn trang phía sau
  useEffect(() => {
    if (!mobileOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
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
          {categories.map((c) => (
            <li key={c.slug}>
              <Link href={`/${c.slug}`} aria-current={current(`/${c.slug}`)}>{c.navName}</Link>
            </li>
          ))}
          {pages.map((p) => (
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

      <div id='mobile-menu' className='mobile-menu' hidden={!mobileOpen}>
        <nav aria-label='Menu điện thoại' className='container'>
          <p className='mobile-menu-title'>Sản phẩm</p>
          <ul className='mobile-menu-cats'>
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}`} aria-current={current(`/${c.slug}`)}>{c.navName}</Link>
              </li>
            ))}
            <li><Link href='/san-pham' aria-current={current('/san-pham')}>Tất cả sản phẩm</Link></li>
          </ul>
          <ul className='mobile-menu-pages'>
            {pages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} aria-current={current(p.href)}>{p.label}</Link>
              </li>
            ))}
          </ul>
          <div className='mobile-menu-contact'>
            <a href={`tel:${phoneE164}`} className='btn btn-primary' aria-label={`Gọi ${phone}`}>Gọi ngay</a>
            <a href={zalo} target='_blank' rel='noopener noreferrer' className='btn btn-zalo'>Nhắn Zalo</a>
          </div>
        </nav>
      </div>
    </>
  )
}
