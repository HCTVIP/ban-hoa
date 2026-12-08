import { formatPrice, site } from '@/config/site'
import type { Metadata } from 'next'
import { getSite } from '@/lib/content'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { pageMeta } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  return pageMeta({
    siteName: site.name,
    title: 'Chính sách giao hàng và đổi trả',
    description: `Chính sách giao hoa của ${site.name}: giao tận nơi Hà Lam, ${site.city} và lân cận, miễn phí từ ${formatPrice(site.shipping.freeFrom)}, hỗ trợ khi hoa có vấn đề.`,
    path: '/chinh-sach-giao-hang'
  })
}

export default async function ShippingPolicyPage() {
  // Thông tin shop đã áp dụng bản chỉnh trong trang quản trị
  const site = await getSite()
  return (
    <div className='container'>
      <Breadcrumbs items={[{ name: 'Chính sách giao hàng', path: '/chinh-sach-giao-hang' }]} />
      <div className='section prose'>
        <p className='eyebrow'>Chính sách</p>
        <h1>Chính sách giao hàng và đổi trả</h1>
        <h2>Khu vực và thời gian giao</h2>
        <p>
          Giao tại {site.areaServed.join(', ')} ({site.address.city}) từ {site.openingHours.opens} đến {site.openingHours.closes} hằng ngày.
          Đơn ở Hà Lam và các xã gần được giao trong khoảng 1–2 giờ sau khi xác nhận, nơi xa hơn giao trong ngày; bạn cũng có thể chọn khung giờ giao cụ thể khi đặt hàng.
        </p>
        <h2>Phí giao hàng</h2>
        <p>
          Miễn phí giao cho đơn từ {formatPrice(site.shipping.freeFrom)}. Đơn dưới mức này phí {formatPrice(site.shipping.fee)} quanh Hà Lam; nơi xa shop báo phí khi xác nhận đơn.
          Khu vực ngoài danh sách trên, shop sẽ gọi báo phí trước khi giao.
        </p>
        <h2>Đổi trả</h2>
        <p>
          Hoa tươi là sản phẩm đặc thù nên không áp dụng trả hàng. Nếu hoa bị dập, héo hoặc sai mẫu khi nhận, vui lòng chụp ảnh và báo shop
          qua {site.phone} trong vòng 2 giờ, shop sẽ cắm lại hoặc hoàn tiền tương ứng.
        </p>
      </div>
    </div>
  )
}
