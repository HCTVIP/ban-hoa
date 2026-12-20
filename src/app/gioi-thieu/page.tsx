import Link from 'next/link'
import type { Metadata } from 'next'
import { getContent, getSite } from '@/lib/content'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { RichText } from '@/components/RichText'
import { pageMeta } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  return pageMeta({
    siteName: site.name,
    title: `Về ${site.name} – tiệm hoa tươi ${site.city}`,
    description: `${site.name} – tiệm hoa tươi tại ${site.address.district}, ${site.address.city}. Cắm hoa thủ công, hoa nhập mới mỗi ngày, giao tận nơi.`,
    path: '/gioi-thieu'
  })
}

export default async function AboutPage() {
  // Nội dung trang đã áp dụng bản chỉnh trong trang quản trị
  const c = await getContent()
  return (
    <div className='container'>
      <Breadcrumbs items={[{ name: 'Giới thiệu', path: '/gioi-thieu' }]} />
      <div className='section prose'>
        {c.about.eyebrow && <p className='eyebrow'>{c.about.eyebrow}</p>}
        <h1>{c.about.title}</h1>
        <RichText text={c.about.body} />
        <p>
          Xem <Link href='/san-pham'>tất cả mẫu hoa</Link> hoặc <Link href='/lien-he'>liên hệ</Link> để được tư vấn mẫu theo yêu cầu.
        </p>
      </div>
    </div>
  )
}
