import Link from 'next/link'
import type { Site } from '@/config/site'
import { categories } from '@/data/categories'
import { areaPath, areas } from '@/data/areas'
import { Logo } from './Header'
import { Icon } from './Icon'

export function Footer({ site, quote }: { site: Site; quote: string }) {
  return (
    <>
    <div className='container cta-wrap'>
      <section className='cta-band' aria-labelledby='cta-h'>
        <div>
          <h2 id='cta-h'>Đặt hoa hôm nay, giao tận nơi trong ngày</h2>
          <p>Gọi hoặc nhắn Zalo cho {site.name}, tiệm tư vấn mẫu hoa và báo giá ngay, giao {site.city} và các xã lân cận.</p>
        </div>
        <div className='cta-actions'>
          <a className='btn btn-navy btn-lg' href={`tel:${site.phoneE164}`}><Icon name='phone' size={18} /> Gọi {site.phone}</a>
          <a className='btn btn-white btn-lg' href={site.zalo} target='_blank' rel='noopener noreferrer'><Icon name='chat' size={18} /> Nhắn Zalo</a>
        </div>
      </section>
    </div>
    <footer className='footer'>
      <div className='container footer-top'>
        <div className='footer-brand'>
          <Link href='/' className='logo logo-light' aria-label={`${site.name} – Trang chủ`}>
            <Logo />
            <span className='logo-name'>{site.name}</span>
          </Link>
          <p className='footer-quote'>{quote}</p>
          <div className='buy-actions'>
            <a className='btn btn-accent' href={`tel:${site.phoneE164}`}><Icon name='phone' size={18} /> Gọi {site.phone}</a>
            <a className='btn btn-ghost-light' href={site.zalo} target='_blank' rel='noopener noreferrer'><Icon name='chat' size={18} /> Nhắn Zalo</a>
          </div>
        </div>
        <address className='footer-contact'>
          <p className='footer-title'>Ghé tiệm</p>
          <p><Icon name='pin' size={16} /> {site.address.street}, {site.address.district}, {site.address.city}</p>
          <p><Icon name='clock' size={16} /> {site.openingHours.days}, {site.openingHours.opens} – {site.openingHours.closes}</p>
          <p><Icon name='card' size={16} /> <a href={`mailto:${site.email}`}>{site.email}</a></p>
        </address>
      </div>
      <div className='container footer-grid'>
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
            <li><Link href='/san-pham'>Tất cả mẫu hoa</Link></li>
            <li><Link href='/gioi-thieu'>Giới thiệu</Link></li>
            <li><Link href='/chinh-sach-giao-hang'>Chính sách giao hàng</Link></li>
            <li><Link href='/blog'>Cẩm nang hoa</Link></li>
            <li><Link href='/lien-he'>Liên hệ</Link></li>
          </ul>
        </div>
        <div className='footer-areas'>
          <p className='footer-title'>Khu vực giao hoa</p>
          <ul>
            {areas.map((a) => (
              <li key={a.slug}><Link href={areaPath(a)}>Shop hoa tươi {a.name}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <p className='copyright container'>
        <span>© {new Date().getFullYear()} {site.name}. Hoa tươi giao tận nơi tại {site.city}.</span>
        <span>
          Ảnh minh hoạ từ <a href='https://unsplash.com' target='_blank' rel='noopener noreferrer'>Unsplash</a>
          {' · '}
          <Link href='/quan-tri' rel='nofollow'>Quản trị</Link>
        </span>
      </p>
    </footer>
    </>
  )
}
