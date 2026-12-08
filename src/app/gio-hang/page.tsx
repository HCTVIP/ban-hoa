import { CartView } from '@/components/cart/CartView'
import type { Metadata } from 'next'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  return pageMeta({
    siteName: site.name,
    title: 'Giỏ hàng và đặt hoa',
    description: 'Giỏ hàng và thông tin đặt hoa.',
    path: '/gio-hang',
    noindex: true
  })
}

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
