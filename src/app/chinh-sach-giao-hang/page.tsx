import { formatPrice, site } from '@/config/site'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Chính sách giao hàng và đổi trả',
  description: `Chính sách giao hoa của ${site.name}: giao nhanh 2 giờ nội thành ${site.city}, miễn phí từ ${formatPrice(site.shipping.freeFrom)}, hỗ trợ khi hoa có vấn đề.`,
  path: '/chinh-sach-giao-hang'
})

export default function ShippingPolicyPage() {
  return (
    <div className='container'>
      <Breadcrumbs items={[{ name: 'Chính sách giao hàng', path: '/chinh-sach-giao-hang' }]} />
      <div className='section prose'>
        <h1>Chính sách giao hàng và đổi trả</h1>
        <h2>Khu vực và thời gian giao</h2>
        <p>
          Giao tại {site.areaServed.join(', ')} ({site.address.city}) từ {site.openingHours.opens} đến {site.openingHours.closes} hằng ngày.
          Đơn nội thành được giao trong khoảng 2 giờ sau khi xác nhận; bạn cũng có thể chọn khung giờ giao cụ thể khi đặt hàng.
        </p>
        <h2>Phí giao hàng</h2>
        <p>
          Miễn phí giao cho đơn từ {formatPrice(site.shipping.freeFrom)}. Đơn dưới mức này phí {formatPrice(site.shipping.fee)} trong nội thành.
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
