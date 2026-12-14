'use client'

import { usePathname } from 'next/navigation'

/**
 * Đầu trang, chân trang và nút gọi nổi chỉ dành cho web bán hàng.
 * Trang quản trị (/quan-tri) tự có thanh riêng nên không hiện các phần này.
 */
export function SiteChrome({
  header,
  footer,
  floating,
  children
}: {
  header: React.ReactNode
  footer: React.ReactNode
  floating: React.ReactNode
  children: React.ReactNode
}) {
  const admin = (usePathname() ?? '').startsWith('/quan-tri')
  return (
    <>
      {!admin && header}
      <main id='main'>{children}</main>
      {!admin && footer}
      {!admin && floating}
    </>
  )
}
