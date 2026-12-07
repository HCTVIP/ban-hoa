import Link from 'next/link'
import { site } from '@/config/site'
import { areaPath, areas } from '@/data/areas'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ContactBox } from '@/components/AreaPage'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: `Khu vực giao hoa tận nơi tại ${site.city}`,
  description: `${site.name} giao hoa tận nơi ${areas.length} khu vực ${site.city}: Quận 1, Quận 3, Quận 7, Bình Thạnh, Thủ Đức… Xem thời gian giao từng khu, miễn phí từ 500K.`,
  path: '/khu-vuc-giao-hoa'
})

export default function AreasPage() {
  return (
    <div className='container'>
      <Breadcrumbs items={[{ name: 'Khu vực giao hoa', path: '/khu-vuc-giao-hoa' }]} />
      <div className='section prose'>
        <h1>Khu vực giao hoa tận nơi tại {site.city}</h1>
        <p>Chọn khu vực của người nhận để xem mẫu hoa bán chạy, thời gian giao dự kiến và cách đặt hoa nhanh nhất.</p>
      </div>
      <ul className='area-grid'>
        {areas.map((a) => (
          <li key={a.slug}>
            <Link href={areaPath(a)}>
              <strong>Shop hoa tươi {a.name}</strong>
              <span className='muted'>Giao dự kiến {a.eta}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className='section'><ContactBox /></div>
    </div>
  )
}
