import Link from 'next/link'
import type { Metadata } from 'next'
import { getAreas, getContent, getSite } from '@/lib/content'
import { site } from '@/config/site'
import { areaPath } from '@/data/areas'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ContactBox } from '@/components/AreaPage'
import { pageMeta } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  return pageMeta({
    siteName: site.name,
    title: `Khu vực giao hoa tận nơi tại ${site.city}`,
    description: `${site.name} giao hoa tận nơi Hà Lam và các xã ${site.city}, Quế Sơn, Duy Xuyên, Tam Kỳ. Xem khu vực giao, thời gian và phí giao.`,
    path: '/khu-vuc-giao-hoa'
  })
}

export default async function AreasPage() {
  const [areas, content] = await Promise.all([getAreas(), getContent()])
  const otherAreas = content.otherAreas
  return (
    <div className='container'>
      <Breadcrumbs items={[{ name: 'Khu vực giao hoa', path: '/khu-vuc-giao-hoa' }]} />
      <header className='page-head'>
        <p className='eyebrow'>Giao hoa tận nơi · {areas.length} khu vực chính</p>
        <h1>Khu vực giao hoa tận nơi tại {site.city}</h1>
        <p className='lead'>Chọn khu vực của người nhận để xem mẫu hoa bán chạy, thời gian giao dự kiến và cách đặt hoa nhanh nhất.</p>
      </header>
      <ul className='area-grid'>
        {areas.map((a) => (
          <li key={a.slug} data-edit={`area:${a.slug}`}>
            <Link href={areaPath(a)}>
              <strong>Shop hoa tươi {a.name}</strong>
              <span className='muted'>Giao dự kiến {a.eta}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className='section prose' data-edit='otherareas'>
        <h2>Các xã, khu vực khác shop vẫn giao</h2>
        <p>{otherAreas.join(' · ')}</p>
        <p className='muted'>Không thấy nơi bạn cần? Gọi hotline hoặc nhắn Zalo, shop báo thời gian và phí giao ngay.</p>
      </div>
      <div className='section'><ContactBox /></div>
    </div>
  )
}
