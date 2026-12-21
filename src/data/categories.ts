/** Danh mục đang bán (hiện trên web, theo đúng thứ tự dưới đây) */
export type CategorySlug = 'hoa-khai-truong' | 'hoa-chia-buon' | 'hoa-sinh-nhat' | 'gio-trai-cay'

/** Danh mục cũ không còn bán: sản phẩm thuộc các danh mục này bị ẩn khỏi web */
export type LegacyCategorySlug = 'hoa-tinh-yeu' | 'hoa-cuoi' | 'lan-ho-diep' | 'banh-sinh-nhat' | 'mam-qua-cuoi'

export interface Category {
  slug: CategorySlug
  name: string
  /** Tiêu đề H1 trang danh mục (mặc định = name) */
  heading?: string
  /** Tên ngắn trên thanh menu */
  navName: string
  /** Thẻ <title> nhắm từ khoá chính */
  seoTitle: string
  metaDescription: string
  /** Đoạn mở đầu hiển thị dưới H1 */
  intro: string
  /** Nội dung SEO cuối trang */
  guide: { heading: string; body: string }[]
  faqs: { q: string; a: string }[]
}

export const categories: Category[] = [
  {
    slug: 'hoa-khai-truong',
    name: 'Hoa khai trương',
    heading: 'Hoa Khai Trương Đà Nẵng',
    navName: 'Khai trương',
    seoTitle: 'Hoa khai trương Đà Nẵng – Kệ hoa đẹp, giao tận nơi',
    metaDescription:
      'Đặt hoa khai trương Đà Nẵng: kệ hoa 1 tầng, 2 tầng, lẵng hoa chúc mừng sang trọng, giá tốt. Ghi băng rôn miễn phí, giao và dựng tận nơi đúng giờ khai trương.',
    intro:
      'Shop Hoa Tươi Đà Nẵng Ngọc Bích chuyên thiết kế hoa khai trương Đà Nẵng, kệ hoa khai trương, lẵng hoa chúc mừng khai trương đẹp, sang trọng với nhiều mẫu mã và mức giá phù hợp. Nhận đặt hoa online, thiết kế theo yêu cầu và giao hoa tận nơi tại Đà Nẵng. Liên hệ Zalo để được tư vấn mẫu hoa khai trương phù hợp ngân sách.',
    guide: [
      {
        heading: 'Màu sắc thường chọn cho hoa khai trương',
        body:
          'Theo quan niệm phổ biến, tông đỏ – vàng tượng trưng cho may mắn và thịnh vượng, nên được chọn nhiều nhất. Bạn cũng có thể chọn màu theo nhận diện thương hiệu của doanh nghiệp được tặng.'
      },
      {
        heading: 'Nội dung băng rôn',
        body:
          'Băng rôn thường gồm lời chúc (ví dụ “Chúc mừng khai trương – Hồng phát”) và tên người/công ty gửi tặng. Hãy ghi rõ ở phần lời nhắn khi đặt hàng.'
      }
    ],
    faqs: [
      { q: 'Có giao kệ hoa khai trương sớm trước giờ khai trương không?', a: 'Có. Bạn chọn khung giờ giao khi đặt hàng, shop sẽ giao trước giờ hẹn để kịp dựng kệ.' },
      { q: 'Băng rôn có tính phí không?', a: 'Băng rôn in tên người tặng được miễn phí cho mọi kệ hoa.' }
    ]
  },
  {
    slug: 'hoa-chia-buon',
    name: 'Hoa chia buồn',
    heading: 'Hoa Chia Buồn Đà Nẵng',
    navName: 'Chia buồn',
    seoTitle: 'Hoa tang lễ Đà Nẵng – Vòng hoa đám tang, hoa chia buồn',
    metaDescription:
      'Đặt hoa tang lễ Đà Nẵng, vòng hoa đám tang, hoa viếng, kệ hoa chia buồn trang nghiêm. Ghi băng rôn miễn phí, giao nhanh đến tư gia và nhà tang lễ tại Đà Nẵng.',
    intro:
      'Shop Hoa Tươi Ngọc Bích chuyên thiết kế hoa chia buồn Đà Nẵng, vòng hoa đám tang, hoa viếng và kệ hoa tang lễ trang trọng, tinh tế. Đa dạng mẫu hoa kính viếng, thành kính phân ưu với nhiều mức giá phù hợp. Nhận đặt hoa online, thiết kế theo yêu cầu và giao hoa tận nơi tại Đà Nẵng. Liên hệ Zalo để được tư vấn mẫu hoa chia buồn phù hợp.',
    guide: [
      {
        heading: 'Nội dung băng rôn hoa chia buồn',
        body:
          'Mẫu thường dùng: “Thành kính phân ưu” hoặc “Vô cùng thương tiếc” kèm tên người/cơ quan gửi viếng. Hãy ghi rõ ở phần lời nhắn khi đặt hàng.'
      }
    ],
    faqs: [
      { q: 'Có giao hoa chia buồn gấp trong ngày không?', a: 'Có. Shop ưu tiên đơn hoa chia buồn, giao nhanh trong ngày đến tư gia hoặc nơi tổ chức tang lễ.' }
    ]
  },
  {
    slug: 'hoa-sinh-nhat',
    name: 'Hoa sinh nhật',
    heading: 'Hoa Sinh Nhật Đà Nẵng',
    navName: 'Sinh nhật',
    seoTitle: 'Hoa sinh nhật Đà Nẵng – Bó hoa, giỏ hoa đẹp giao tận nơi',
    metaDescription:
      'Đặt hoa sinh nhật Đà Nẵng: bó hoa hồng, hoa hướng dương, giỏ hoa tặng mẹ, vợ, người yêu, bạn bè. Thiết kế theo yêu cầu, tặng thiệp viết tay, giao tận nơi.',
    intro:
      'Khám phá các mẫu hoa sinh nhật Đà Nẵng, bó hoa sinh nhật, giỏ hoa chúc mừng sinh nhật đẹp, tinh tế tại Shop Hoa Tươi Ngọc Bích. Đa dạng mẫu hoa tặng mẹ, người yêu, bạn bè và đối tác. Nhận thiết kế theo yêu cầu, đặt hoa online và giao tận nơi tại Đà Nẵng. Nhắn Zalo để được tư vấn và chọn mẫu hoa phù hợp ngân sách.',
    guide: [
      {
        heading: 'Chọn hoa sinh nhật theo người nhận',
        body:
          'Tặng mẹ hoặc người lớn tuổi, hãy chọn hoa hồng phấn, cẩm chướng hay lan – tượng trưng cho lòng biết ơn. Tặng bạn bè, hướng dương và đồng tiền mang năng lượng vui tươi. Tặng người yêu, hoa hồng đỏ hoặc hồng pastel là lựa chọn an toàn.'
      },
      {
        heading: 'Nên tặng bó hoa hay giỏ hoa?',
        body:
          'Bó hoa gọn, dễ cầm, hợp khi trao tận tay. Giỏ hoa và hộp hoa đứng vững, không cần bình, hợp gửi đến văn phòng hoặc khi người nhận bận rộn.'
      }
    ],
    faqs: [
      { q: 'Đặt hoa sinh nhật bao lâu thì giao?', a: 'Nội thành Đà Nẵng giao trong khoảng 1–2 giờ, các khu vực xa hơn giao trong ngày, từ 7:00 đến 21:00.' },
      { q: 'Có viết thiệp chúc mừng không?', a: 'Có. Bạn ghi lời chúc ở bước đặt hàng, shop viết tay miễn phí và gửi kèm hoa.' }
    ]
  },
  {
    slug: 'gio-trai-cay',
    name: 'Giỏ trái cây',
    heading: 'Giỏ Trái Cây Đà Nẵng',
    navName: 'Giỏ trái cây',
    seoTitle: 'Giỏ trái cây Đà Nẵng – Giỏ quà tặng tươi, giao tận nơi',
    metaDescription:
      'Giỏ trái cây Đà Nẵng làm quà tặng sinh nhật, thăm bệnh, biếu tặng, lễ Tết. Trái cây tươi theo mùa, trang trí đẹp, đặt online và giao tận nơi tại Đà Nẵng.',
    intro:
      'Khám phá các mẫu giỏ trái cây Đà Nẵng, giỏ trái cây quà tặng, giỏ trái cây nhập khẩu và giỏ trái cây cao cấp đẹp, sang trọng tại Shop Hoa Tươi Ngọc Bích. Phù hợp làm quà tặng sinh nhật, thăm bệnh, chúc mừng và tri ân đối tác. Nhận thiết kế giỏ quà theo yêu cầu, đặt hàng online và giao tận nơi tại Đà Nẵng. Nhắn Zalo để được tư vấn mẫu giỏ trái cây phù hợp ngân sách.',
    guide: [
      {
        heading: 'Chọn giỏ trái cây theo dịp',
        body:
          'Thăm bệnh nên chọn trái dễ ăn, nhiều vitamin như cam, táo, nho. Biếu tặng người lớn tuổi hoặc đối tác thì chọn giỏ nhiều loại, trang trí sang trọng. Bạn có thể ghi trái cây muốn có hoặc cần tránh ở phần ghi chú.'
      }
    ],
    faqs: [
      { q: 'Giỏ trái cây có thể đổi loại trái không?', a: 'Có. Bạn ghi loại trái muốn có hoặc cần tránh ở ghi chú đơn hàng, shop sẽ báo lại nếu cần thay loại tương đương theo mùa.' },
      { q: 'Có giao giỏ trái cây trong ngày không?', a: 'Có. Nội thành Đà Nẵng giao trong khoảng 1–2 giờ, các khu vực xa hơn giao trong ngày, từ 7:00 đến 21:00.' }
    ]
  }
]

export const isActiveCategory = (slug: string): slug is CategorySlug => categories.some((c) => c.slug === slug)

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug)
