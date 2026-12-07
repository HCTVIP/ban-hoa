'use client'

import Link from 'next/link'
import { useCart } from './CartProvider'

export function CartBadge() {
  const { count, ready } = useCart()
  return (
    <Link href='/gio-hang' className='cart-link' aria-label={`Giỏ hàng (${ready ? count : 0} sản phẩm)`}>
      <svg width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' aria-hidden='true'>
        <path d='M6 6h15l-1.5 9h-12z' />
        <path d='M6 6 5 3H2' />
        <circle cx='9' cy='20' r='1.5' />
        <circle cx='18' cy='20' r='1.5' />
      </svg>
      <span>Giỏ hàng</span>
      {ready && count > 0 && <b className='cart-count'>{count}</b>}
    </Link>
  )
}
