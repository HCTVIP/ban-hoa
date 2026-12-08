import Link from 'next/link'
import { site } from '@/config/site'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: `Về ${site.name} – tiệm hoa tươi ${site.city}`,
  description: `${site.name} – tiệm hoa tươi tại ${site.address.district}, ${site.address.city}. Cắm hoa thủ công, hoa nhập mới mỗi ngày, giao tận nơi.`,
  path: '/gioi-thieu'
})

export default function AboutPage() {
  return (
    <div className='container'>
      <Breadcrumbs items={[{ name: 'Giới thiệu', path: '/gioi-thieu' }]} />
      <div className='section prose'>
        <p className='eyebrow'>Về tiệm</p>
        <h1>Giới thiệu {site.name}</h1>
        <p>
          {site.name} là tiệm hoa tươi tại {site.address.street}, {site.address.district}, {site.address.city}, hoạt động từ năm {site.foundingYear}.
          Chúng tôi tin rằng mỗi bó hoa là một lời nhắn gửi, vì vậy từng sản phẩm đều được chọn hoa và cắm thủ công.
        </p>
        <h2>Cam kết của chúng tôi</h2>
        <ul>
          <li>Hoa nhập mới mỗi sáng, không dùng hoa tồn.</li>
          <li>Gửi ảnh thực tế trước khi giao.</li>
          <li>Giao đúng hẹn, hỗ trợ giao gấp trong khu vực Thăng Bình.</li>
          <li>Giá niêm yết rõ ràng trên website.</li>
        </ul>
        <p>
          Xem <Link href='/san-pham'>tất cả mẫu hoa</Link> hoặc <Link href='/lien-he'>liên hệ</Link> để được tư vấn mẫu theo yêu cầu.
        </p>
      </div>
    </div>
  )
}
