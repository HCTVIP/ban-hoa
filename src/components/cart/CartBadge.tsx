'use client'

import Link from 'next/link'
import { Icon } from '../Icon'
import { useCart } from './CartProvider'

export function CartBadge() {
  const { count, ready } = useCart()
  return (
    <Link href='/gio-hang' className='cart-link' aria-label={`Giỏ hàng (${ready ? count : 0} sản phẩm)`}>
      <Icon name='bag' size={20} />
      <span className='cart-label'>Giỏ hàng</span>
      {ready && count > 0 && <b className='cart-count'>{count}</b>}
    </Link>
  )
}
