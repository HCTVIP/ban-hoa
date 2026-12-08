import type { CategorySlug } from './categories'

/**
 * Khu vực giao hoa – mỗi khu vực chính có 1 trang SEO local: /shop-hoa-tuoi-<slug>
 * Shop đặt tại Hà Lam, Thăng Bình, Quảng Nam. Danh sách lấy theo các nơi shop đã giao (web cũ của shop).
 * THỜI GIAN GIAO (eta) LÀ DỮ LIỆU MẪU – chủ shop kiểm tra và sửa cho đúng thực tế.
 * Chỉ làm trang riêng cho khu vực chính, mỗi trang nội dung riêng; các xã khác liệt kê ở /khu-vuc-giao-hoa
 * để tránh trang na ná nhau (Google coi là doorway page).
 */
export interface Area {
  slug: string
  name: string
  /** Mô tả ngắn, riêng cho khu vực */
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
  /** Khu vực liên quan (slug) */
  nearby: string[]
}

export const areas: Area[] = [
  {
    slug: 'ha-lam',
    name: 'Hà Lam',
    highlight: 'trung tâm Thăng Bình, nơi tiệm đặt cửa hàng, dọc Quốc lộ 1A',
    eta: '30–60 phút',
    intro:
      'Hà Lam là trung tâm Thăng Bình và cũng là nơi tiệm đặt cửa hàng, nên đơn ở đây được giao nhanh nhất. Bạn có thể ghé tiệm xem hoa tận nơi, hoặc đặt online để shop giao đến nhà, cơ quan, cửa hàng.',
    places: ['Cơ quan, trường học, cửa hàng trong trung tâm Hà Lam', 'Nhà riêng dọc Quốc lộ 1A và các tuyến đường nội thị', 'Cửa hàng mới khai trương, tiệc cưới, tiệc sinh nhật tại gia'],
    tip: 'Ở gần tiệm nên bạn có thể đến xem và chọn hoa trực tiếp. Đơn gấp trong ngày, gọi hotline để shop ưu tiên cắm và giao ngay.',
    popular: ['hoa-khai-truong', 'hoa-sinh-nhat', 'hoa-chia-buon', 'hoa-tinh-yeu', 'banh-sinh-nhat', 'mam-qua-cuoi'],
    nearby: ['binh-tu', 'binh-nguyen', 'binh-quy', 'tam-ky']
  },
  {
    slug: 'binh-tu',
    name: 'Bình Tú',
    highlight: 'xã đông dân của Thăng Bình, nhiều đơn hoa chia buồn và hoa sinh nhật',
    eta: '45–90 phút',
    intro:
      'Bình Tú là một trong những nơi tiệm giao hoa nhiều nhất. Khách ở đây hay đặt kệ hoa chia buồn gửi tư gia, giỏ hoa sinh nhật và bánh kem giao cùng lúc.',
    places: ['Nhà riêng trong các thôn của xã', 'Tư gia có tang lễ', 'Trường học, trạm y tế, UBND xã'],
    tip: 'Địa chỉ ở xã thường theo thôn. Bạn ghi rõ tên thôn, tên chủ nhà và một mốc dễ thấy (chợ, trường, nhà thờ họ) để shipper tìm nhanh.',
    popular: ['hoa-chia-buon', 'hoa-sinh-nhat', 'banh-sinh-nhat', 'hoa-khai-truong', 'hoa-tinh-yeu', 'mam-qua-cuoi'],
    nearby: ['ha-lam', 'binh-quy', 'binh-nguyen']
  },
  {
    slug: 'binh-nguyen',
    name: 'Bình Nguyên',
    highlight: 'xã của Thăng Bình, nhiều tiệc cưới và lễ ăn hỏi tại gia',
    eta: '45–90 phút',
    intro:
      'Ở Bình Nguyên, ngoài hoa sinh nhật, tiệm thường nhận mâm quả cưới, hoa cưới và kệ hoa chúc mừng cho các đám cưới, lễ ăn hỏi tổ chức tại nhà.',
    places: ['Nhà gái, nhà trai tổ chức lễ ăn hỏi, đám cưới', 'Nhà riêng trong các thôn', 'Cửa hàng, quán mới khai trương'],
    tip: 'Mâm quả cưới nên đặt trước 3–7 ngày. Bạn báo giờ rước dâu, số mâm và người liên hệ tại nhà để shop giao và bày mâm đúng giờ.',
    popular: ['mam-qua-cuoi', 'hoa-sinh-nhat', 'hoa-cuoi', 'hoa-khai-truong', 'hoa-chia-buon', 'banh-sinh-nhat'],
    nearby: ['ha-lam', 'binh-tu', 'binh-quy']
  },
  {
    slug: 'binh-quy',
    name: 'Bình Quý',
    highlight: 'xã của Thăng Bình, có nhiều cửa hàng, quán mới mở',
    eta: '45–90 phút',
    intro:
      'Bình Quý có nhiều cửa hàng, quán ăn mới mở, nên kệ hoa khai trương là đơn hàng phổ biến. Tiệm cũng thường giao giỏ hoa sinh nhật và kệ hoa chia buồn trong xã.',
    places: ['Cửa hàng, quán ăn, đại lý mới khai trương', 'Nhà riêng trong các thôn', 'Tư gia có tang lễ'],
    tip: 'Kệ hoa khai trương nên giao trước giờ khai trương 30–60 phút. Bạn báo shop giờ khai trương và nội dung băng rôn để in sẵn.',
    popular: ['hoa-khai-truong', 'hoa-sinh-nhat', 'hoa-chia-buon', 'banh-sinh-nhat', 'hoa-tinh-yeu', 'mam-qua-cuoi'],
    nearby: ['ha-lam', 'binh-tu', 'binh-nguyen']
  },
  {
    slug: 'binh-duong',
    name: 'Bình Dương',
    highlight: 'xã ven biển của Thăng Bình',
    eta: '60–90 phút',
    intro:
      'Bình Dương là xã ven biển của Thăng Bình. Tiệm giao hoa sinh nhật, hoa chia buồn, mâm quả cưới đến nhà riêng và kệ hoa khai trương cho quán, nhà hàng ven biển.',
    places: ['Nhà riêng trong các thôn ven biển', 'Quán ăn, nhà hàng, homestay ven biển', 'Tư gia có tang lễ, tiệc cưới'],
    tip: 'Gần biển gió mạnh, kệ hoa đặt ngoài trời cần được cố định chân kệ. Bạn báo shop nếu kệ đặt ngoài sân để shop gia cố khi lắp.',
    popular: ['hoa-sinh-nhat', 'hoa-chia-buon', 'hoa-khai-truong', 'mam-qua-cuoi', 'banh-sinh-nhat', 'hoa-tinh-yeu'],
    nearby: ['binh-minh', 'ha-lam']
  },
  {
    slug: 'binh-minh',
    name: 'Bình Minh',
    highlight: 'xã ven biển của Thăng Bình, có bãi biển Bình Minh',
    eta: '60–90 phút',
    intro:
      'Bình Minh nằm ven biển, có nhiều nhà hàng, khu nghỉ dưỡng và tiệc ngoài trời. Khách ở đây hay đặt hoa tình yêu cho dịp kỷ niệm, hoa trang trí tiệc và kệ hoa khai trương cho quán ven biển.',
    places: ['Nhà hàng, quán ăn ven biển', 'Khu nghỉ dưỡng, homestay', 'Nhà riêng trong các thôn'],
    tip: 'Giao hoa cho khách đang nghỉ ở khu nghỉ dưỡng: bạn ghi tên khu, số phòng và tên người nhận; shop gửi lễ tân và chụp ảnh lúc bàn giao.',
    popular: ['hoa-tinh-yeu', 'hoa-sinh-nhat', 'hoa-khai-truong', 'banh-sinh-nhat', 'hoa-chia-buon', 'mam-qua-cuoi'],
    nearby: ['binh-duong', 'ha-lam']
  },
  {
    slug: 'que-son',
    name: 'Quế Sơn',
    highlight: 'vùng giáp phía tây Thăng Bình, gồm Hương An và các xã lân cận',
    eta: '90–120 phút',
    intro:
      'Tiệm giao hoa sang Quế Sơn, gồm khu Hương An và các xã lân cận. Đường xa hơn nên bạn nên đặt sớm, nhất là kệ hoa khai trương và kệ hoa chia buồn cần giao đúng giờ.',
    places: ['Khu Hương An và dọc tuyến đường chính', 'Cửa hàng, cơ sở kinh doanh mới mở', 'Tư gia có tang lễ, tiệc cưới'],
    tip: 'Nên đặt trước ít nhất nửa ngày. Với đơn gấp, gọi hotline để shop báo thời gian giao chính xác trước khi bạn chuyển khoản.',
    popular: ['hoa-khai-truong', 'hoa-chia-buon', 'hoa-sinh-nhat', 'mam-qua-cuoi', 'banh-sinh-nhat', 'hoa-tinh-yeu'],
    nearby: ['ha-lam', 'binh-nguyen']
  },
  {
    slug: 'tam-ky',
    name: 'Tam Kỳ',
    highlight: 'thành phố phía nam Thăng Bình, nhiều cơ quan, văn phòng, bệnh viện',
    eta: '90–120 phút',
    intro:
      'Tiệm giao hoa vào Tam Kỳ cho các đơn khai trương văn phòng, chúc mừng đối tác, hoa sinh nhật đồng nghiệp và kệ hoa chia buồn. Đường xa hơn nên bạn nên đặt trước để giao đúng giờ.',
    places: ['Cơ quan, văn phòng, ngân hàng', 'Bệnh viện, phòng khám', 'Cửa hàng, nhà hàng mới khai trương'],
    tip: 'Giao đến cơ quan, văn phòng: ghi rõ tên người nhận, phòng ban và số điện thoại; nhiều nơi chỉ nhận hoa tại bảo vệ hoặc lễ tân.',
    popular: ['hoa-khai-truong', 'hoa-sinh-nhat', 'hoa-chia-buon', 'hoa-tinh-yeu', 'banh-sinh-nhat', 'mam-qua-cuoi'],
    nearby: ['ha-lam', 'binh-tu']
  }
]

/** Các xã, khu vực khác shop vẫn giao (không có trang riêng) */
export const otherAreas = [
  'Bình An', 'Bình Chánh', 'Bình Đào', 'Bình Định Bắc', 'Bình Giang', 'Bình Hải', 'Bình Lãnh', 'Bình Nam',
  'Bình Phú', 'Bình Phục', 'Bình Quế', 'Bình Sa', 'Bình Tịnh', 'Bình Triều', 'Bình Trung', 'Duy Xuyên'
]

export const AREA_PREFIX = 'shop-hoa-tuoi-'
export const areaPath = (a: Area) => `/${AREA_PREFIX}${a.slug}`
export const getAreaByParam = (param: string) =>
  param.startsWith(AREA_PREFIX) ? areas.find((a) => a.slug === param.slice(AREA_PREFIX.length)) : undefined
