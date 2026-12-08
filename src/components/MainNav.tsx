'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'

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
 * - Máy tính: "Sản phẩm ▾" mở danh sách danh mục + các trang chính.
 * - Điện thoại, máy tính bảng (≤960px): nút ☰ mở bảng menu đầy đủ.
 */
export function MainNav({ categories, phone, phoneE164, zalo }: { categories: NavCategory[]; phone: string; phoneE164: string; zalo: string }) {
  const pathname = usePathname()
  const [productsOpen, setProductsOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const productsRef = useRef<HTMLLIElement>(null)
  const productsBtn = useRef<HTMLButtonElement>(null)
  const mobileBtn = useRef<HTMLButtonElement>(null)

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)
  const productActive = pathname === '/san-pham' || categories.some((c) => isActive(`/${c.slug}`))

  // Đổi trang thì đóng menu
  useEffect(() => {
    setProductsOpen(false)
    setMobileOpen(false)
  }, [pathname])

  // Esc đóng menu và trả focus về nút mở; bấm ra ngoài đóng dropdown
  useEffect(() => {
    if (!productsOpen && !mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (productsOpen) { setProductsOpen(false); productsBtn.current?.focus() }
      if (mobileOpen) { setMobileOpen(false); mobileBtn.current?.focus() }
    }
    const onClick = (e: MouseEvent) => {
      if (productsOpen && productsRef.current && !productsRef.current.contains(e.target as Node)) setProductsOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  }, [productsOpen, mobileOpen])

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

  // Rê chuột mở/đóng; cú bấm ngay sau khi rê chuột mở thì giữ menu mở (không đảo ngược)
  const openedByHover = useRef(false)
  const hoverOpen = useCallback((open: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    openedByHover.current = open
    setProductsOpen(open)
  }, [])
  const toggleProducts = () => {
    if (openedByHover.current) {
      openedByHover.current = false
      setProductsOpen(true)
      return
    }
    setProductsOpen((v) => !v)
  }

  const current = (href: string) => (isActive(href) ? ('page' as const) : undefined)

  return (
    <>
      <nav aria-label='Menu chính' className='nav'>
        <ul>
          <li ref={productsRef} className='nav-dd' onPointerEnter={hoverOpen(true)} onPointerLeave={hoverOpen(false)}>
            <button
              ref={productsBtn}
              type='button'
              className={`nav-dd-btn${productActive ? ' is-active' : ''}`}
              aria-expanded={productsOpen}
              aria-controls='nav-products'
              onClick={toggleProducts}
            >
              Sản phẩm <span className='caret' aria-hidden='true' />
            </button>
            <div id='nav-products' className='nav-dd-panel' hidden={!productsOpen}>
              <ul>
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/${c.slug}`} aria-current={current(`/${c.slug}`)}>{c.name}</Link>
                  </li>
                ))}
              </ul>
              <Link href='/san-pham' className='nav-dd-all' aria-current={current('/san-pham')}>Xem tất cả sản phẩm →</Link>
            </div>
          </li>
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
