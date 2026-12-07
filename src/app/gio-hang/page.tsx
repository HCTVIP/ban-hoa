import { CartView } from '@/components/cart/CartView'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Giỏ hàng và đặt hoa',
  description: 'Giỏ hàng và thông tin đặt hoa.',
  path: '/gio-hang',
  noindex: true
})

export default function CartPage() {
  return (
    <div className='container'>
      <header className='page-head'>
        <p className='eyebrow'>Thanh toán</p>
        <h1>Giỏ hàng</h1>
      </header>
      <CartView />
    </div>
  )
}
