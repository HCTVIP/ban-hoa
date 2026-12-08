import Link from 'next/link'
import type { Metadata } from 'next'
import { getSite } from '@/lib/content'
import { site } from '@/config/site'
import { pageMeta } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  return pageMeta({
    siteName: site.name,
    title: 'Đặt hàng thành công',
    description: 'Cảm ơn bạn đã đặt hoa.',
    path: '/dat-hang-thanh-cong',
    noindex: true
  })
}

export default async function SuccessPage({ searchParams }: { searchParams: Promise<{ ma?: string }> }) {
  // Thông tin shop đã áp dụng bản chỉnh trong trang quản trị
  const site = await getSite()
  const { ma } = await searchParams
  const code = (ma || '').replace(/[^A-Z0-9]/gi, '').slice(0, 20)
  return (
    <div className='container section prose' style={{ textAlign: 'center', margin: '0 auto' }}>
      <p className='eyebrow' style={{ justifyContent: 'center' }}>Cảm ơn bạn</p>
      <h1>Đặt hàng thành công!</h1>
      {code && <p>Mã đơn hàng của bạn: <strong>{code}</strong></p>}
      <p>
        {site.name} sẽ gọi xác nhận trong ít phút. Cần hỗ trợ gấp, vui lòng gọi{' '}
        <a href={`tel:${site.phoneE164}`}>{site.phone}</a>.
      </p>
      <Link href='/' className='btn btn-primary'>Về trang chủ</Link>
    </div>
  )
}
