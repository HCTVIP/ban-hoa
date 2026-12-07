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
      <h1 className='section' style={{ paddingBottom: 0 }}>Giỏ hàng</h1>
      <CartView />
    </div>
  )
}
