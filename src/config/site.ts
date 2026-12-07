/**
 * THÔNG TIN SHOP — DỮ LIỆU MẪU, HÃY SỬA TRƯỚC KHI CHẠY THẬT.
 * Tên, địa chỉ, SĐT phải khớp 100% với Google Business Profile để SEO local tốt (NAP nhất quán).
 */
export const site = {
  name: 'Tiệm Hoa Ban Mai',
  shortName: 'Hoa Ban Mai',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  city: 'TP.HCM',
  tagline: 'Shop hoa tươi TP.HCM – giao hoa nhanh trong 2 giờ',
  description:
    'Tiệm Hoa Ban Mai – shop hoa tươi tại TP.HCM: hoa sinh nhật, hoa khai trương, hoa tình yêu, hoa cưới, hoa chia buồn, lan hồ điệp. Cắm theo yêu cầu, giao hoa nhanh 2 giờ nội thành, miễn phí giao từ 500.000₫.',
  phone: '0900 000 000',
  phoneE164: '+84900000000',
  zalo: 'https://zalo.me/0900000000',
  email: 'lienhe@example.com',
  address: {
    street: '123 Đường Mẫu, Phường Bến Nghé',
    district: 'Quận 1',
    city: 'TP. Hồ Chí Minh',
    region: 'Hồ Chí Minh',
    postalCode: '700000',
    country: 'VN'
  },
  geo: { lat: 10.7769, lng: 106.7009 },
  openingHours: { days: 'Thứ 2 – Chủ nhật', opens: '07:00', closes: '21:00' },
  areaServed: [
    'Quận 1', 'Quận 3', 'Quận 4', 'Quận 5', 'Quận 7', 'Quận 10', 'Bình Thạnh',
    'Phú Nhuận', 'Tân Bình', 'Gò Vấp', 'TP. Thủ Đức'
  ],
  sameAs: [] as string[], // link Facebook, Instagram, Google Maps... của shop
  shipping: { fee: 30000, freeFrom: 500000 },
  foundingYear: 2020,
  /** Ảnh hero trang chủ (Unsplash ID) – thay bằng ảnh cửa hàng thật */
  heroPhoto: '1494336956603-39a3641efa1c'
} as const

export const absoluteUrl = (path = '/') =>
  /^https?:\/\//.test(path) ? path : `${site.url}${path.startsWith('/') ? path : `/${path}`}`

export const formatPrice = (n: number) => `${new Intl.NumberFormat('vi-VN').format(n)}₫`
