import { AdminApp } from '@/components/admin/AdminApp'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Quản trị cửa hàng',
  description: 'Quản trị',
  path: '/quan-tri',
  noindex: true
})

export default function AdminPage() {
  return (
    <div className='container section admin'>
      <AdminApp />
    </div>
  )
}
