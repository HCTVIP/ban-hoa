import type { CategorySlug } from './categories'

/**
 * Khu vực giao hoa – mỗi khu vực có 1 trang SEO local: /shop-hoa-tuoi-<slug>
 * DỮ LIỆU MẪU (TP.HCM). Sửa theo khu vực shop thật sự giao, kiểm tra lại địa danh/thời gian giao trước khi chạy thật.
 * Mỗi khu vực có nội dung riêng (intro, nơi hay gửi hoa, lưu ý giao) để trang không trùng lặp, tránh bị coi là doorway page.
 * Lưu ý: từ 01/07/2025 TP.HCM không còn cấp quận; tên quận cũ vẫn được dùng vì khách vẫn tìm theo tên này.
 */
export interface Area {
  slug: string
  name: string
  /** Mô tả ngắn, riêng cho khu vực (địa danh quen thuộc) */
  highlight: string
  /** Thời gian giao dự kiến – dữ liệu mẫu */
  eta: string
  /** Đoạn mở đầu riêng của trang khu vực */
  intro: string
  /** Những nơi khách hay gửi hoa đến trong khu vực */
  places: string[]
  /** Lưu ý giao hoa riêng cho khu vực */
  tip: string
  /** Danh mục khách khu vực này hay đặt – quyết định thứ tự hiển thị */
  popular: CategorySlug[]
  /** Khu vực lân cận (slug) */
  nearby: string[]
}

export const areas: Area[] = [
  {
    slug: 'quan-1',
    name: 'Quận 1',
    highlight: 'khu trung tâm với chợ Bến Thành, phố đi bộ Nguyễn Huệ và nhiều cao ốc văn phòng',
    eta: '60–90 phút',
    intro:
      'Quận 1 là nơi tập trung văn phòng, khách sạn và cửa hàng mới mở, nên đơn hoa ở đây phần lớn là kệ hoa khai trương, hoa chúc mừng đối tác và bó hoa sinh nhật gửi lên công ty.',
    places: ['Cao ốc văn phòng quanh Nguyễn Huệ, Lê Duẩn, Tôn Đức Thắng', 'Khách sạn và nhà hàng khu Đồng Khởi', 'Bệnh viện Từ Dũ, Bệnh viện Nhi Đồng 2', 'Cửa hàng mới khai trương quanh chợ Bến Thành'],
    tip: 'Nhiều tòa nhà văn phòng chỉ nhận hoa tại quầy lễ tân. Bạn ghi rõ tên người nhận, tầng, tên công ty; shop sẽ gọi người nhận xuống sảnh hoặc gửi lễ tân và chụp ảnh lúc bàn giao.',
    popular: ['hoa-khai-truong', 'hoa-sinh-nhat', 'lan-ho-diep', 'hoa-tinh-yeu', 'hoa-chia-buon', 'hoa-cuoi'],
    nearby: ['quan-3', 'quan-4', 'binh-thanh', 'quan-5']
  },
  {
    slug: 'quan-3',
    name: 'Quận 3',
    highlight: 'khu vực Hồ Con Rùa, chùa Vĩnh Nghiêm và các tuyến đường Nam Kỳ Khởi Nghĩa, Võ Văn Tần',
    eta: '60–90 phút',
    intro:
      'Quận 3 có nhiều biệt thự cũ, quán cà phê, văn phòng nhỏ và cơ sở y tế. Khách ở đây hay đặt hoa sinh nhật, hoa tình yêu, và cả kệ hoa chia buồn gửi đến nhà tang lễ.',
    places: ['Nhà tang lễ Thành phố (đường Lê Quý Đôn)', 'Bệnh viện Bình Dân, Bệnh viện Mắt', 'Văn phòng, quán cà phê quanh Hồ Con Rùa, Võ Văn Tần', 'Nhà riêng trong các hẻm Trần Quốc Thảo, Kỳ Đồng'],
    tip: 'Nhiều tuyến đường Quận 3 là đường một chiều và có hẻm sâu. Bạn ghi số hẻm và mốc dễ thấy (quán, tiệm thuốc) để shipper tìm nhanh, giao đúng giờ hơn.',
    popular: ['hoa-sinh-nhat', 'hoa-tinh-yeu', 'hoa-chia-buon', 'hoa-khai-truong', 'lan-ho-diep', 'hoa-cuoi'],
    nearby: ['quan-1', 'quan-10', 'phu-nhuan', 'binh-thanh']
  },
  {
    slug: 'quan-4',
    name: 'Quận 4',
    highlight: 'khu Khánh Hội ven sông Sài Gòn, gần cầu Ông Lãnh',
    eta: '60–90 phút',
    intro:
      'Quận 4 nằm sát trung tâm, có nhiều chung cư ven sông dọc Bến Vân Đồn và Hoàng Diệu. Đơn hoa ở đây chủ yếu là bó hoa sinh nhật, hoa tình yêu giao tận căn hộ.',
    places: ['Chung cư ven sông dọc Bến Vân Đồn, Hoàng Diệu', 'Khu Khánh Hội, Tôn Đản', 'Trường học và văn phòng nhỏ gần cầu Ông Lãnh'],
    tip: 'Chung cư thường không cho shipper lên tầng. Bạn ghi tên tòa, số căn hộ và số điện thoại người nhận; shop gọi trước để người nhận xuống sảnh.',
    popular: ['hoa-sinh-nhat', 'hoa-tinh-yeu', 'lan-ho-diep', 'hoa-khai-truong', 'hoa-chia-buon', 'hoa-cuoi'],
    nearby: ['quan-1', 'quan-7', 'quan-5']
  },
  {
    slug: 'quan-5',
    name: 'Quận 5',
    highlight: 'khu Chợ Lớn và các bệnh viện lớn như Chợ Rẫy, Đại học Y Dược',
    eta: '90–120 phút',
    intro:
      'Quận 5 có khu Chợ Lớn buôn bán sầm uất và nhiều bệnh viện lớn. Khách hay đặt kệ hoa khai trương cửa hàng, lan hồ điệp biếu tặng và giỏ hoa thăm người bệnh.',
    places: ['Bệnh viện Chợ Rẫy, Bệnh viện Đại học Y Dược, Bệnh viện Hùng Vương', 'Cửa hàng, cửa hiệu quanh Chợ Lớn, Hải Thượng Lãn Ông', 'Hội quán, nhà riêng khu Trần Hưng Đạo, Nguyễn Trãi'],
    tip: 'Một số khoa trong bệnh viện không cho mang hoa vào phòng bệnh. Nên chọn bó nhỏ, ít phấn, và hỏi trước quy định của khoa; shop có thể giao đến cổng hoặc sảnh để người nhà ra lấy.',
    popular: ['hoa-khai-truong', 'lan-ho-diep', 'hoa-sinh-nhat', 'hoa-chia-buon', 'hoa-tinh-yeu', 'hoa-cuoi'],
    nearby: ['quan-10', 'quan-1', 'quan-4']
  },
  {
    slug: 'quan-7',
    name: 'Quận 7',
    highlight: 'khu đô thị Phú Mỹ Hưng, Crescent Mall và các khu căn hộ ven sông',
    eta: '90–120 phút',
    intro:
      'Quận 7 có khu đô thị Phú Mỹ Hưng, trung tâm hội chợ triển lãm SECC và nhiều trường quốc tế. Ngoài hoa sinh nhật, khách ở đây hay đặt kệ hoa chúc mừng sự kiện, hội thảo và hoa cưới.',
    places: ['Trung tâm Hội chợ và Triển lãm Sài Gòn (SECC)', 'Khu căn hộ, biệt thự Phú Mỹ Hưng', 'Bệnh viện FV, Đại học RMIT, Đại học Tôn Đức Thắng', 'Crescent Mall và nhà hàng ven hồ Bán Nguyệt'],
    tip: 'Kệ hoa chúc mừng sự kiện tại SECC cần giao trước giờ khai mạc và đúng số gian hàng. Bạn gửi tên sự kiện, số gian và người liên hệ tại chỗ khi đặt.',
    popular: ['hoa-sinh-nhat', 'hoa-khai-truong', 'hoa-cuoi', 'hoa-tinh-yeu', 'lan-ho-diep', 'hoa-chia-buon'],
    nearby: ['quan-4', 'quan-1']
  },
  {
    slug: 'quan-10',
    name: 'Quận 10',
    highlight: 'khu Vạn Hạnh Mall, đường Ba Tháng Hai và Bệnh viện Nhân dân 115',
    eta: '90–120 phút',
    intro:
      'Quận 10 đông sinh viên và có nhiều hội trường, bệnh viện. Mùa tốt nghiệp, đơn hoa bó tặng tân cử nhân tăng mạnh; ngày thường chủ yếu là hoa sinh nhật và hoa thăm bệnh.',
    places: ['Trường Đại học Bách khoa (Lý Thường Kiệt)', 'Nhà hát Hòa Bình (Ba Tháng Hai)', 'Bệnh viện Nhân dân 115, Viện Tim TP.HCM', 'Vạn Hạnh Mall và khu dân cư Bắc Hải'],
    tip: 'Ngày lễ tốt nghiệp, cổng trường rất đông. Bạn hẹn điểm giao cụ thể (cổng nào, giờ nào) và số điện thoại người nhận để shipper gặp đúng người.',
    popular: ['hoa-sinh-nhat', 'hoa-tinh-yeu', 'hoa-khai-truong', 'lan-ho-diep', 'hoa-chia-buon', 'hoa-cuoi'],
    nearby: ['quan-3', 'quan-5', 'tan-binh', 'phu-nhuan']
  },
  {
    slug: 'binh-thanh',
    name: 'Bình Thạnh',
    highlight: 'khu Landmark 81, Vinhomes Central Park và các tuyến Điện Biên Phủ, Xô Viết Nghệ Tĩnh',
    eta: '60–90 phút',
    intro:
      'Bình Thạnh có nhiều khu căn hộ lớn và văn phòng trẻ. Đơn hoa ở đây phần lớn là hoa tình yêu, hoa sinh nhật giao tận căn hộ và lan hồ điệp tặng tân gia.',
    places: ['Vinhomes Central Park, Landmark 81', 'Bệnh viện Nhân dân Gia Định, Bệnh viện Ung Bướu', 'Đại học HUTECH và văn phòng dọc Điện Biên Phủ', 'Nhà riêng khu Thanh Đa, Nơ Trang Long'],
    tip: 'Khu Vinhomes có nhiều tòa và nhiều sảnh. Bạn ghi rõ tên tòa (ví dụ Park, Landmark) và số căn; nếu tặng bất ngờ, shop gọi người nhận xuống sảnh mà không nói trước người gửi.',
    popular: ['hoa-tinh-yeu', 'hoa-sinh-nhat', 'lan-ho-diep', 'hoa-khai-truong', 'hoa-cuoi', 'hoa-chia-buon'],
    nearby: ['quan-1', 'phu-nhuan', 'go-vap', 'thu-duc']
  },
  {
    slug: 'phu-nhuan',
    name: 'Phú Nhuận',
    highlight: 'khu Phan Xích Long, Phan Đăng Lưu và nhiều quán cà phê, văn phòng nhỏ',
    eta: '60–90 phút',
    intro:
      'Phú Nhuận nhỏ, nằm giữa trung tâm và sân bay, với nhiều quán ăn, cà phê và tiệm kinh doanh nhỏ. Khách hay đặt kệ hoa khai trương quán và bó hoa sinh nhật giao trong ngày.',
    places: ['Quán ăn, cà phê khu Phan Xích Long', 'Văn phòng nhỏ dọc Nguyễn Văn Trỗi, Phan Đăng Lưu', 'Nhà riêng trong hẻm Huỳnh Văn Bánh, Lê Văn Sỹ'],
    tip: 'Quán mới khai trương thường dựng kệ hoa trước giờ mở cửa. Bạn cho shop biết giờ khai trương; shop giao sớm khoảng 30–60 phút để kịp chỉnh băng rôn.',
    popular: ['hoa-khai-truong', 'hoa-sinh-nhat', 'hoa-tinh-yeu', 'lan-ho-diep', 'hoa-chia-buon', 'hoa-cuoi'],
    nearby: ['quan-3', 'binh-thanh', 'tan-binh', 'go-vap']
  },
  {
    slug: 'tan-binh',
    name: 'Tân Bình',
    highlight: 'khu vực sân bay Tân Sơn Nhất, đường Cộng Hòa và Trường Chinh',
    eta: '90–120 phút',
    intro:
      'Tân Bình có sân bay Tân Sơn Nhất và nhiều tòa văn phòng dọc Cộng Hòa. Ngoài hoa văn phòng, khách hay đặt bó hoa đón người thân, bạn bè ở sân bay.',
    places: ['Sân bay Tân Sơn Nhất (ga quốc nội, ga quốc tế)', 'Khu văn phòng Etown, dọc đường Cộng Hòa', 'Bệnh viện Thống Nhất', 'Khu dân cư Bàu Cát, Trường Chinh'],
    tip: 'Giao hoa đón ở sân bay: bạn gửi số hiệu chuyến bay, ga đến và số điện thoại người cầm hoa. Chuyến bay có thể trễ, nên hẹn shipper giao cho người đi đón trước giờ hạ cánh.',
    popular: ['hoa-sinh-nhat', 'hoa-tinh-yeu', 'hoa-khai-truong', 'lan-ho-diep', 'hoa-chia-buon', 'hoa-cuoi'],
    nearby: ['phu-nhuan', 'quan-10', 'go-vap']
  },
  {
    slug: 'go-vap',
    name: 'Gò Vấp',
    highlight: 'khu Công viên Văn hóa Gia Định, đường Quang Trung và Phan Văn Trị',
    eta: '90–120 phút',
    intro:
      'Gò Vấp chủ yếu là khu dân cư đông đúc, nhiều hẻm nhỏ. Đơn hoa ở đây thường là hoa sinh nhật, hoa tình yêu giao buổi tối và hoa khai trương cửa hàng dọc Quang Trung.',
    places: ['Khu dân cư quanh Phan Văn Trị, Nguyễn Oanh, Quang Trung', 'Trường Đại học Công nghiệp TP.HCM', 'Công viên Văn hóa Gia Định', 'Cửa hàng mới dọc Quang Trung, Lê Đức Thọ'],
    tip: 'Nhiều hẻm ở Gò Vấp nhỏ và có hẻm trong hẻm. Bạn ghi đầy đủ số nhà dạng 12/3/4 và mốc gần đó; giao buổi tối nên chọn khung giờ trước 21:00.',
    popular: ['hoa-sinh-nhat', 'hoa-tinh-yeu', 'hoa-khai-truong', 'hoa-chia-buon', 'lan-ho-diep', 'hoa-cuoi'],
    nearby: ['phu-nhuan', 'binh-thanh', 'tan-binh']
  },
  {
    slug: 'thu-duc',
    name: 'TP. Thủ Đức',
    highlight: 'khu Thảo Điền, Khu Công nghệ cao và Làng Đại học',
    eta: '120–150 phút',
    intro:
      'TP. Thủ Đức rộng, gồm Thảo Điền, Thủ Thiêm, Khu Công nghệ cao và Làng Đại học. Khoảng cách xa nên thời gian giao dài hơn; khách nên đặt trước, nhất là kệ hoa khai trương nhà máy, văn phòng.',
    places: ['Khu biệt thự, căn hộ Thảo Điền, An Phú', 'Khu Công nghệ cao (đường D1, D2)', 'Làng Đại học Thủ Đức', 'Khu đô thị Vinhomes Grand Park'],
    tip: 'Khu Công nghệ cao và Làng Đại học cách trung tâm khá xa. Bạn nên đặt trước ít nhất nửa ngày; kệ hoa khai trương nhà máy cần ghi rõ cổng và bảo vệ liên hệ.',
    popular: ['hoa-khai-truong', 'hoa-sinh-nhat', 'lan-ho-diep', 'hoa-tinh-yeu', 'hoa-cuoi', 'hoa-chia-buon'],
    nearby: ['binh-thanh', 'quan-1']
  }
]

export const AREA_PREFIX = 'shop-hoa-tuoi-'
export const areaPath = (a: Area) => `/${AREA_PREFIX}${a.slug}`
export const getAreaByParam = (param: string) =>
  param.startsWith(AREA_PREFIX) ? areas.find((a) => a.slug === param.slice(AREA_PREFIX.length)) : undefined
