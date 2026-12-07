import Link from 'next/link'
import { site } from '@/config/site'
import { categories } from '@/data/categories'
import { areaPath, areas } from '@/data/areas'

export function Footer() {
  return (
    <footer className='footer'>
      <div className='container footer-grid'>
        <div>
          <p className='footer-title'>{site.name}</p>
          <address>
            {site.address.street}, {site.address.district}, {site.address.city}
            <br />
            Điện thoại: <a href={`tel:${site.phoneE164}`}>{site.phone}</a>
            <br />
            Email: <a href={`mailto:${site.email}`}>{site.email}</a>
            <br />
            Mở cửa: {site.openingHours.days}, {site.openingHours.opens} – {site.openingHours.closes}
          </address>
        </div>
        <div>
          <p className='footer-title'>Danh mục hoa</p>
          <ul>
            {categories.map((c) => (
              <li key={c.slug}><Link href={`/${c.slug}`}>{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className='footer-title'>Thông tin</p>
          <ul>
            <li><Link href='/gioi-thieu'>Giới thiệu</Link></li>
            <li><Link href='/chinh-sach-giao-hang'>Chính sách giao hàng</Link></li>
            <li><Link href='/blog'>Cẩm nang hoa</Link></li>
            <li><Link href='/lien-he'>Liên hệ</Link></li>
          </ul>
        </div>
        <div>
          <p className='footer-title'>Khu vực giao hoa</p>
          <ul>
            {areas.map((a) => (
              <li key={a.slug}><Link href={areaPath(a)}>Shop hoa tươi {a.name}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <p className='copyright'>© {new Date().getFullYear()} {site.name}. Hoa tươi giao tận nơi tại {site.city}. Ảnh minh hoạ từ <a href='https://unsplash.com' target='_blank' rel='noopener noreferrer'>Unsplash</a>.</p>
    </footer>
  )
}
