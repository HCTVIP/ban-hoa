/**
 * THÔNG TIN SHOP — DỮ LIỆU MẪU, HÃY SỬA TRƯỚC KHI CHẠY THẬT.
 * Tên, địa chỉ, SĐT phải khớp 100% với Google Business Profile để SEO local tốt (NAP nhất quán).
 */
export interface Branch {
  name: string
  street: string
  district: string
  city: string
  /** Để trống = dùng hotline chung */
  phone: string
}

export const site = {
  name: 'Tiệm Hoa Ban Mai',
  shortName: 'Hoa Ban Mai',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  /** Địa danh chính dùng trong tiêu đề, nội dung SEO */
  city: 'Thăng Bình',
  province: 'Quảng Nam',
  tagline: 'Shop hoa tươi Hà Lam, Thăng Bình – giao hoa tận nơi',
  description:
    'Tiệm Hoa Ban Mai – shop hoa tươi Hà Lam, Thăng Bình, Quảng Nam: hoa khai trương, hoa tang, hoa sinh nhật, giỏ trái cây. Ảnh thật, giao tận nơi.',
  phone: '0919 518 298',
  phoneE164: '+84919518298',
  /** Zalo nhận đơn của shop */
  zalo: 'https://zalo.me/0919518298',
  zaloPhone: '0919 518 298',
  /** Liên kết Messenger (m.me/tên-trang); để trống = ẩn nút */
  messenger: 'https://m.me/shophoatuoihalamthangbinhquangnam',
  email: 'hoangchitai08c1a@gmail.com',
  address: {
    street: 'Hà Lam',
    district: 'Thăng Bình',
    city: 'Quảng Nam',
    region: 'Quảng Nam',
    country: 'VN'
  },
  /** Chi nhánh khác (chỉnh trong trang quản trị) */
  branches: [] as Branch[],
  /** Toạ độ cửa hàng – chưa có số chính xác nên để null (không đưa vào dữ liệu Google). Lấy từ Google Maps rồi điền { lat, lng } */
  geo: null as { lat: number; lng: number } | null,
  openingHours: { days: 'Thứ 2 – Chủ nhật', opens: '07:00', closes: '21:00' },
  /** Nơi shop giao hoa (theo web cũ của shop) – dùng cho ô chọn khu vực khi đặt hàng và dữ liệu Google */
  areaServed: [
    'Hà Lam', 'Bình An', 'Bình Chánh', 'Bình Dương', 'Bình Đào', 'Bình Định Bắc', 'Bình Giang', 'Bình Hải',
    'Bình Lãnh', 'Bình Minh', 'Bình Nam', 'Bình Nguyên', 'Bình Phú', 'Bình Phục', 'Bình Quế', 'Bình Quý',
    'Bình Sa', 'Bình Tịnh', 'Bình Triều', 'Bình Trung', 'Bình Tú', 'Quế Sơn', 'Duy Xuyên', 'Tam Kỳ'
  ],
  sameAs: [] as string[], // link Facebook, Instagram, Google Maps... của shop
  shipping: { fee: 30000, freeFrom: 500000 },
  foundingYear: 2020,
  /** Ảnh hero trang chủ (Unsplash ID) – thay bằng ảnh cửa hàng thật */
  heroPhoto: '1494336956603-39a3641efa1c'
}

export type Site = typeof site

export const absoluteUrl = (path = '/') =>
  /^https?:\/\//.test(path) ? path : `${site.url}${path.startsWith('/') ? path : `/${path}`}`

export const formatPrice = (n: number) => `${new Intl.NumberFormat('vi-VN').format(n)}₫`

/** Ghép địa chỉ, bỏ phần để trống */
export const fullAddress = (a: { street: string; district: string; city: string }) => [a.street, a.district, a.city].filter(Boolean).join(', ')
