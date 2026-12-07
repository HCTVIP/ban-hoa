/**
 * Khu vực giao hoa – mỗi khu vực có 1 trang SEO local: /shop-hoa-tuoi-<slug>
 * DỮ LIỆU MẪU (TP.HCM). Sửa theo khu vực shop thật sự giao.
 * Lưu ý: từ 01/07/2025 TP.HCM không còn cấp quận; tên quận cũ vẫn được dùng vì khách vẫn tìm theo tên này.
 */
export interface Area {
  slug: string
  name: string
  /** Mô tả ngắn, riêng cho khu vực (địa danh quen thuộc) – giúp nội dung mỗi trang không trùng lặp */
  highlight: string
  /** Thời gian giao dự kiến (phút) – dữ liệu mẫu */
  eta: string
}

export const areas: Area[] = [
  { slug: 'quan-1', name: 'Quận 1', highlight: 'khu trung tâm với chợ Bến Thành, phố đi bộ Nguyễn Huệ và nhiều cao ốc văn phòng', eta: '60–90 phút' },
  { slug: 'quan-3', name: 'Quận 3', highlight: 'khu vực Hồ Con Rùa, chùa Vĩnh Nghiêm và các tuyến đường Nam Kỳ Khởi Nghĩa, Võ Văn Tần', eta: '60–90 phút' },
  { slug: 'quan-4', name: 'Quận 4', highlight: 'khu Khánh Hội ven sông Sài Gòn, gần cầu Ông Lãnh', eta: '60–90 phút' },
  { slug: 'quan-5', name: 'Quận 5', highlight: 'khu Chợ Lớn và các bệnh viện lớn như Chợ Rẫy, Đại học Y Dược', eta: '90–120 phút' },
  { slug: 'quan-7', name: 'Quận 7', highlight: 'khu đô thị Phú Mỹ Hưng, Crescent Mall và các khu căn hộ ven sông', eta: '90–120 phút' },
  { slug: 'quan-10', name: 'Quận 10', highlight: 'khu Vạn Hạnh Mall, đường Ba Tháng Hai và Bệnh viện Nhân dân 115', eta: '90–120 phút' },
  { slug: 'binh-thanh', name: 'Bình Thạnh', highlight: 'khu Landmark 81, Vinhomes Central Park và các tuyến Điện Biên Phủ, Xô Viết Nghệ Tĩnh', eta: '60–90 phút' },
  { slug: 'phu-nhuan', name: 'Phú Nhuận', highlight: 'khu Phan Xích Long, Phan Đăng Lưu và nhiều quán cà phê, văn phòng nhỏ', eta: '60–90 phút' },
  { slug: 'tan-binh', name: 'Tân Bình', highlight: 'khu vực sân bay Tân Sơn Nhất, đường Cộng Hòa và Trường Chinh', eta: '90–120 phút' },
  { slug: 'go-vap', name: 'Gò Vấp', highlight: 'khu Công viên Văn hóa Gia Định, đường Quang Trung và Phan Văn Trị', eta: '90–120 phút' },
  { slug: 'thu-duc', name: 'TP. Thủ Đức', highlight: 'khu Thảo Điền, Khu Công nghệ cao và Làng Đại học', eta: '120–150 phút' }
]

export const AREA_PREFIX = 'shop-hoa-tuoi-'
export const areaPath = (a: Area) => `/${AREA_PREFIX}${a.slug}`
export const getAreaByParam = (param: string) =>
  param.startsWith(AREA_PREFIX) ? areas.find((a) => a.slug === param.slice(AREA_PREFIX.length)) : undefined
