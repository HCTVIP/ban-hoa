import { AdminOrders } from '@/components/AdminOrders'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Quản trị đơn hàng',
  description: 'Quản trị',
  path: '/quan-tri',
  noindex: true
})

export default function AdminPage() {
  return (
    <div className='container section'>
      <h1>Đơn hàng</h1>
      <AdminOrders />
    </div>
  )
}
