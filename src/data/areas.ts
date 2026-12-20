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
    slug: 'hai-chau',
    name: 'Hải Châu',
    highlight: 'quận trung tâm của Đà Nẵng, nhiều văn phòng, khách sạn và cửa hàng',
    eta: '',
    intro:
      'Shop Hoa Tươi Ngọc Bích nhận đặt hoa sinh nhật, hoa khai trương, hoa chúc mừng và hoa tang lễ giao tận nơi tại Hải Châu, Đà Nẵng. Shop hỗ trợ tư vấn mẫu hoa, xác nhận địa chỉ và sắp xếp giao hàng theo yêu cầu.',
    places: ['Nhà riêng, căn hộ, văn phòng', 'Khách sạn, nhà hàng, cửa hàng, showroom', 'Địa điểm tổ chức sự kiện, nhà tang lễ'],
    tip: 'Bạn ghi rõ địa chỉ, tên người nhận, số điện thoại và thời gian nhận hoa. Shop sẽ liên hệ xác nhận mẫu hoa, giá và phí giao hàng trước khi giao.',
    popular: ['hoa-khai-truong', 'hoa-sinh-nhat', 'hoa-chia-buon', 'gio-trai-cay'],
    nearby: ['thanh-khe', 'son-tra', 'cam-le']
  },
  {
    slug: 'thanh-khe',
    name: 'Thanh Khê',
    highlight: 'quận nội thành Đà Nẵng, nhiều khu dân cư và cơ sở kinh doanh',
    eta: '',
    intro:
      'Shop Hoa Tươi Ngọc Bích nhận đặt hoa sinh nhật, hoa khai trương, hoa chúc mừng và hoa tang lễ giao tận nơi tại Thanh Khê, Đà Nẵng. Shop hỗ trợ tư vấn mẫu hoa, xác nhận địa chỉ và sắp xếp giao hàng theo yêu cầu.',
    places: ['Nhà riêng, căn hộ, văn phòng', 'Khách sạn, nhà hàng, cửa hàng, showroom', 'Địa điểm tổ chức sự kiện, nhà tang lễ'],
    tip: 'Bạn ghi rõ địa chỉ, tên người nhận, số điện thoại và thời gian nhận hoa. Shop sẽ liên hệ xác nhận mẫu hoa, giá và phí giao hàng trước khi giao.',
    popular: ['hoa-khai-truong', 'hoa-sinh-nhat', 'hoa-chia-buon', 'gio-trai-cay'],
    nearby: ['hai-chau', 'lien-chieu', 'cam-le']
  },
  {
    slug: 'son-tra',
    name: 'Sơn Trà',
    highlight: 'quận ven biển của Đà Nẵng, nhiều khách sạn và nhà hàng',
    eta: '',
    intro:
      'Shop Hoa Tươi Ngọc Bích nhận đặt hoa sinh nhật, hoa khai trương, hoa chúc mừng và hoa tang lễ giao tận nơi tại Sơn Trà, Đà Nẵng. Shop hỗ trợ tư vấn mẫu hoa, xác nhận địa chỉ và sắp xếp giao hàng theo yêu cầu.',
    places: ['Nhà riêng, căn hộ, văn phòng', 'Khách sạn, nhà hàng, cửa hàng, showroom', 'Địa điểm tổ chức sự kiện, nhà tang lễ'],
    tip: 'Bạn ghi rõ địa chỉ, tên người nhận, số điện thoại và thời gian nhận hoa. Shop sẽ liên hệ xác nhận mẫu hoa, giá và phí giao hàng trước khi giao.',
    popular: ['hoa-khai-truong', 'hoa-sinh-nhat', 'hoa-chia-buon', 'gio-trai-cay'],
    nearby: ['hai-chau', 'ngu-hanh-son', 'thanh-khe']
  },
  {
    slug: 'ngu-hanh-son',
    name: 'Ngũ Hành Sơn',
    highlight: 'quận phía nam Đà Nẵng, nhiều khu nghỉ dưỡng và nơi tổ chức sự kiện',
    eta: '',
    intro:
      'Shop Hoa Tươi Ngọc Bích nhận đặt hoa sinh nhật, hoa khai trương, hoa chúc mừng và hoa tang lễ giao tận nơi tại Ngũ Hành Sơn, Đà Nẵng. Shop hỗ trợ tư vấn mẫu hoa, xác nhận địa chỉ và sắp xếp giao hàng theo yêu cầu.',
    places: ['Nhà riêng, căn hộ, văn phòng', 'Khách sạn, nhà hàng, cửa hàng, showroom', 'Địa điểm tổ chức sự kiện, nhà tang lễ'],
    tip: 'Bạn ghi rõ địa chỉ, tên người nhận, số điện thoại và thời gian nhận hoa. Shop sẽ liên hệ xác nhận mẫu hoa, giá và phí giao hàng trước khi giao.',
    popular: ['hoa-khai-truong', 'hoa-sinh-nhat', 'hoa-chia-buon', 'gio-trai-cay'],
    nearby: ['son-tra', 'cam-le', 'hoa-cuong']
  },
  {
    slug: 'cam-le',
    name: 'Cẩm Lệ',
    highlight: 'quận phía nam Đà Nẵng, nhiều khu dân cư mới',
    eta: '',
    intro:
      'Shop Hoa Tươi Ngọc Bích nhận đặt hoa sinh nhật, hoa khai trương, hoa chúc mừng và hoa tang lễ giao tận nơi tại Cẩm Lệ, Đà Nẵng. Shop hỗ trợ tư vấn mẫu hoa, xác nhận địa chỉ và sắp xếp giao hàng theo yêu cầu.',
    places: ['Nhà riêng, căn hộ, văn phòng', 'Khách sạn, nhà hàng, cửa hàng, showroom', 'Địa điểm tổ chức sự kiện, nhà tang lễ'],
    tip: 'Bạn ghi rõ địa chỉ, tên người nhận, số điện thoại và thời gian nhận hoa. Shop sẽ liên hệ xác nhận mẫu hoa, giá và phí giao hàng trước khi giao.',
    popular: ['hoa-khai-truong', 'hoa-sinh-nhat', 'hoa-chia-buon', 'gio-trai-cay'],
    nearby: ['hai-chau', 'ngu-hanh-son', 'hoa-cuong']
  },
  {
    slug: 'lien-chieu',
    name: 'Liên Chiểu',
    highlight: 'quận phía tây bắc Đà Nẵng, nhiều khu dân cư và khu công nghiệp',
    eta: '',
    intro:
      'Shop Hoa Tươi Ngọc Bích nhận đặt hoa sinh nhật, hoa khai trương, hoa chúc mừng và hoa tang lễ giao tận nơi tại Liên Chiểu, Đà Nẵng. Shop hỗ trợ tư vấn mẫu hoa, xác nhận địa chỉ và sắp xếp giao hàng theo yêu cầu.',
    places: ['Nhà riêng, căn hộ, văn phòng', 'Khách sạn, nhà hàng, cửa hàng, showroom', 'Địa điểm tổ chức sự kiện, nhà tang lễ'],
    tip: 'Bạn ghi rõ địa chỉ, tên người nhận, số điện thoại và thời gian nhận hoa. Shop sẽ liên hệ xác nhận mẫu hoa, giá và phí giao hàng trước khi giao.',
    popular: ['hoa-khai-truong', 'hoa-sinh-nhat', 'hoa-chia-buon', 'gio-trai-cay'],
    nearby: ['thanh-khe', 'hai-chau', 'an-khe']
  },
  {
    slug: 'hoa-cuong',
    name: 'Hòa Cường',
    highlight: 'khu vực thuộc trung tâm Đà Nẵng, nhiều nhà ở và văn phòng',
    eta: '',
    intro:
      'Shop Hoa Tươi Ngọc Bích nhận đặt hoa sinh nhật, hoa khai trương, hoa chúc mừng và hoa tang lễ giao tận nơi tại Hòa Cường, Đà Nẵng. Shop hỗ trợ tư vấn mẫu hoa, xác nhận địa chỉ và sắp xếp giao hàng theo yêu cầu.',
    places: ['Nhà riêng, căn hộ, văn phòng', 'Khách sạn, nhà hàng, cửa hàng, showroom', 'Địa điểm tổ chức sự kiện, nhà tang lễ'],
    tip: 'Bạn ghi rõ địa chỉ, tên người nhận, số điện thoại và thời gian nhận hoa. Shop sẽ liên hệ xác nhận mẫu hoa, giá và phí giao hàng trước khi giao.',
    popular: ['hoa-khai-truong', 'hoa-sinh-nhat', 'hoa-chia-buon', 'gio-trai-cay'],
    nearby: ['hai-chau', 'cam-le', 'ngu-hanh-son']
  },
  {
    slug: 'an-khe',
    name: 'An Khê',
    highlight: 'khu vực thuộc quận Thanh Khê, Đà Nẵng',
    eta: '',
    intro:
      'Shop Hoa Tươi Ngọc Bích nhận đặt hoa sinh nhật, hoa khai trương, hoa chúc mừng và hoa tang lễ giao tận nơi tại An Khê, Đà Nẵng. Shop hỗ trợ tư vấn mẫu hoa, xác nhận địa chỉ và sắp xếp giao hàng theo yêu cầu.',
    places: ['Nhà riêng, căn hộ, văn phòng', 'Khách sạn, nhà hàng, cửa hàng, showroom', 'Địa điểm tổ chức sự kiện, nhà tang lễ'],
    tip: 'Bạn ghi rõ địa chỉ, tên người nhận, số điện thoại và thời gian nhận hoa. Shop sẽ liên hệ xác nhận mẫu hoa, giá và phí giao hàng trước khi giao.',
    popular: ['hoa-khai-truong', 'hoa-sinh-nhat', 'hoa-chia-buon', 'gio-trai-cay'],
    nearby: ['thanh-khe', 'hai-chau', 'lien-chieu']
  }
]

/** Các xã, khu vực khác shop vẫn giao (không có trang riêng) */
export const otherAreas = [
  'An Hải', 'Hòa Xuân', 'Hải Vân', 'Hòa Khánh', 'Hòa Tiến', 'Hòa Vang', 'Bà Nà', 'Hòa Cường', 'Thanh Khê', 'An Khê',
  'Liên Chiểu', 'Sơn Trà', 'Ngũ Hành Sơn', 'Cẩm Lệ', 'Hải Châu'
]

export const AREA_PREFIX = 'shop-hoa-tuoi-'
export const areaPath = (a: Area) => `/${AREA_PREFIX}${a.slug}`
export const getAreaByParam = (param: string) =>
  param.startsWith(AREA_PREFIX) ? areas.find((a) => a.slug === param.slice(AREA_PREFIX.length)) : undefined
