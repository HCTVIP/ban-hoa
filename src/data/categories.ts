export type CategorySlug =
  | 'hoa-sinh-nhat'
  | 'hoa-khai-truong'
  | 'hoa-tinh-yeu'
  | 'hoa-cuoi'
  | 'hoa-chia-buon'
  | 'lan-ho-diep'
  | 'banh-sinh-nhat'
  | 'mam-qua-cuoi'

export interface Category {
  slug: CategorySlug
  name: string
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
    slug: 'hoa-sinh-nhat',
    name: 'Hoa sinh nhật',
    navName: 'Sinh nhật',
    seoTitle: 'Hoa sinh nhật đẹp, giao tận nơi Thăng Bình',
    metaDescription:
      'Đặt hoa sinh nhật đẹp tại Hà Lam, Thăng Bình: bó hoa hướng dương, giỏ hoa hồng, hoa cắm theo yêu cầu. Tặng thiệp viết tay, giao tận nơi.',
    intro:
      'Một bó hoa sinh nhật tươi rói là cách nói “chúc mừng” chân thành nhất. Tiệm Hoa Ban Mai cắm mới mỗi sáng, tặng kèm thiệp viết tay và giao tận nơi trong ngày tại Thăng Bình và lân cận.',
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
      { q: 'Đặt hoa sinh nhật bao lâu thì giao?', a: 'Khu vực Hà Lam giao trong khoảng 1–2 giờ, các xã xa hơn giao trong ngày, từ 7:00 đến 21:00.' },
      { q: 'Có viết thiệp chúc mừng không?', a: 'Có. Bạn ghi lời chúc ở bước đặt hàng, shop viết tay miễn phí và gửi kèm hoa.' }
    ]
  },
  {
    slug: 'hoa-khai-truong',
    name: 'Hoa khai trương',
    navName: 'Khai trương',
    seoTitle: 'Kệ hoa khai trương đẹp, giao tận nơi Thăng Bình',
    metaDescription:
      'Kệ hoa khai trương 1 tầng, 2 tầng sang trọng, ghi băng rôn miễn phí. Giao và lắp đặt tận nơi tại Thăng Bình, đúng giờ khai trương.',
    intro:
      'Kệ hoa khai trương là lời chúc “hồng phát, đại cát” gửi tới đối tác và bạn bè trong ngày trọng đại. Shop in băng rôn miễn phí, giao và dựng kệ đúng giờ hẹn.',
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
    slug: 'hoa-tinh-yeu',
    name: 'Hoa tình yêu',
    navName: 'Tình yêu',
    seoTitle: 'Hoa tình yêu, hoa hồng tặng người yêu Thăng Bình',
    metaDescription:
      'Bó hoa hồng đỏ, tulip, hộp hoa trái tim tặng người yêu dịp kỷ niệm, Valentine, 8/3, 20/10. Giao hoa bí mật, đúng giờ tại Thăng Bình.',
    intro:
      'Hoa tình yêu dành cho những dịp kỷ niệm, lời tỏ tình hay đơn giản là một ngày bình thường bạn muốn nói “anh/em nhớ”. Shop hỗ trợ giao bí mật, không ghi tên người gửi nếu bạn yêu cầu.',
    guide: [
      {
        heading: 'Số lượng bông hồng có ý nghĩa gì?',
        body:
          'Theo cách hiểu phổ biến: 1 bông – tình yêu duy nhất; 9 bông – mãi mãi bên nhau; 11 bông – trọn vẹn một lòng; 99 bông – yêu đến trọn đời. Đây là quan niệm dân gian, không phải quy tắc bắt buộc.'
      }
    ],
    faqs: [
      { q: 'Có giao hoa bí mật không ghi tên người gửi?', a: 'Có. Bạn ghi chú “giao bí mật” ở bước đặt hàng, shop sẽ không tiết lộ thông tin người gửi.' }
    ]
  },
  {
    slug: 'hoa-cuoi',
    name: 'Hoa cưới',
    navName: 'Hoa cưới',
    seoTitle: 'Hoa cưới cầm tay cô dâu đẹp tại Thăng Bình',
    metaDescription:
      'Hoa cưới cầm tay cô dâu: hồng trắng, baby trắng, cát tường pastel. Thiết kế theo váy cưới và concept tiệc, giao đúng giờ rước dâu.',
    intro:
      'Bó hoa cưới cầm tay là điểm nhấn của cô dâu trong ngày trọng đại. Shop tư vấn màu theo váy cưới, concept tiệc và giao đúng giờ rước dâu.',
    guide: [
      {
        heading: 'Nên đặt hoa cưới trước bao lâu?',
        body:
          'Nên đặt trước tối thiểu 3–5 ngày để shop chuẩn bị đúng loại hoa, đặc biệt mùa cưới cuối năm. Với hoa nhập khẩu, nên đặt trước 7 ngày.'
      }
    ],
    faqs: [
      { q: 'Có làm hoa cài áo chú rể đi kèm không?', a: 'Có. Bạn ghi chú ở đơn hàng, shop làm hoa cài áo cùng tông với bó hoa cưới.' }
    ]
  },
  {
    slug: 'hoa-chia-buon',
    name: 'Hoa chia buồn',
    navName: 'Chia buồn',
    seoTitle: 'Kệ hoa chia buồn, vòng hoa tang lễ Thăng Bình',
    metaDescription:
      'Kệ hoa chia buồn, vòng hoa viếng tang lễ trang nghiêm, tông trắng – tím. Ghi băng rôn miễn phí, giao nhanh đến tư gia, nhà tang lễ tại Thăng Bình.',
    intro:
      'Kệ hoa chia buồn thay lời tiễn biệt và sẻ chia cùng gia đình người đã khuất. Shop thiết kế trang nhã, ghi băng rôn miễn phí và giao nhanh đến nhà tang lễ.',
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
    slug: 'lan-ho-diep',
    name: 'Lan hồ điệp',
    navName: 'Lan hồ điệp',
    seoTitle: 'Chậu lan hồ điệp đẹp, giao tận nơi Thăng Bình',
    metaDescription:
      'Chậu lan hồ điệp trắng, vàng, tím 3–10 cành làm quà tặng, chúc mừng, trang trí Tết. Hoa bền 1–2 tháng, giao tận nơi tại Thăng Bình.',
    intro:
      'Lan hồ điệp sang trọng, bền hoa 1–2 tháng nếu chăm đúng cách, là món quà biếu tặng đối tác, tân gia và trưng Tết được ưa chuộng.',
    guide: [
      {
        heading: 'Cách chăm lan hồ điệp để hoa bền',
        body:
          'Đặt chậu nơi có ánh sáng gián tiếp, tránh nắng gắt và gió máy lạnh thổi trực tiếp. Tưới khi giá thể khô, khoảng 1 lần/tuần, không để đọng nước ở gốc.'
      }
    ],
    faqs: [
      { q: 'Lan hồ điệp giữ hoa được bao lâu?', a: 'Trong điều kiện chăm sóc phù hợp, hoa thường giữ được khoảng 1–2 tháng.' }
    ]
  },
  {
    slug: 'banh-sinh-nhat',
    name: 'Bánh sinh nhật',
    navName: 'Bánh kem',
    seoTitle: 'Bánh kem sinh nhật đẹp, giao kèm hoa Thăng Bình',
    metaDescription:
      'Bánh kem sinh nhật trang trí theo yêu cầu, ghi chữ miễn phí. Đặt kèm bó hoa hoặc giỏ hoa, giao cùng lúc tận nơi tại Thăng Bình.',
    intro:
      'Bánh kem sinh nhật nhỏ xinh, trang trí và ghi chữ theo yêu cầu. Đặt kèm hoa để người nhận có trọn bộ quà mừng sinh nhật, giao cùng một lần.',
    guide: [
      {
        heading: 'Đặt bánh kem kèm hoa',
        body:
          'Bánh và hoa được giao cùng một chuyến nên người nhận nhận đủ quà cùng lúc. Khi đặt, bạn ghi rõ dòng chữ trên bánh, màu chủ đạo mong muốn và giờ giao.'
      },
      {
        heading: 'Bảo quản bánh kem',
        body:
          'Bánh kem nên dùng trong ngày. Nếu chưa dùng ngay, để bánh trong ngăn mát tủ lạnh và tránh ánh nắng trực tiếp.'
      }
    ],
    faqs: [
      { q: 'Có ghi chữ lên bánh không?', a: 'Có. Bạn ghi nội dung ở phần ghi chú khi đặt hàng, shop ghi miễn phí.' },
      { q: 'Nên đặt bánh trước bao lâu?', a: 'Nên đặt trước ít nhất nửa ngày để tiệm chuẩn bị và trang trí bánh theo yêu cầu.' }
    ]
  },
  {
    slug: 'mam-qua-cuoi',
    name: 'Mâm quả cưới',
    navName: 'Mâm quả',
    seoTitle: 'Mâm quả cưới, tráp ăn hỏi trọn gói Thăng Bình',
    metaDescription:
      'Mâm quả cưới, tráp ăn hỏi trang trí hoa tươi và trái cây kết rồng phượng. Nhận đặt trọn gói, giao tận nhà gái đúng giờ lễ.',
    intro:
      'Mâm quả cưới (tráp ăn hỏi) được trang trí hoa tươi, trái cây kết rồng phượng, mang ý nghĩa trăm năm hạnh phúc. Tiệm nhận đặt trọn gói và giao đúng giờ lễ.',
    guide: [
      {
        heading: 'Số mâm quả nên chuẩn bị',
        body:
          'Số mâm thường là số lẻ (5, 7, 9 hoặc 11) tuỳ phong tục từng vùng và từng gia đình. Bạn nên thống nhất với nhà gái trước, sau đó báo shop số mâm và lễ vật trong từng mâm.'
      },
      {
        heading: 'Đặt mâm quả trước bao lâu?',
        body:
          'Nên đặt trước 3–7 ngày để shop chuẩn bị đủ trái cây, hoa tươi và kết hình rồng phượng. Ngày lễ đông, nên đặt sớm hơn.'
      }
    ],
    faqs: [
      { q: 'Giá mâm quả đã gồm những gì?', a: 'Giá theo từng bộ mẫu trong ảnh. Shop gọi xác nhận số mâm và lễ vật trong mâm trước khi chuẩn bị.' },
      { q: 'Có giao và bày mâm quả tận nhà không?', a: 'Có. Shop giao tận nơi trước giờ lễ; bạn báo địa chỉ, giờ rước dâu và người liên hệ khi đặt.' }
    ]
  }
]

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug)
