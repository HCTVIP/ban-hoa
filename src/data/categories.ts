export type CategorySlug =
  | 'hoa-sinh-nhat'
  | 'hoa-khai-truong'
  | 'hoa-tinh-yeu'
  | 'hoa-cuoi'
  | 'hoa-chia-buon'
  | 'lan-ho-diep'

export interface Category {
  slug: CategorySlug
  name: string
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
    seoTitle: 'Hoa sinh nhật đẹp, giao nhanh 2h tại TP.HCM',
    metaDescription:
      'Đặt hoa sinh nhật đẹp tại TP.HCM: bó hoa hướng dương, hoa hồng pastel, giỏ hoa đồng tiền. Tặng thiệp viết tay, giao nhanh 2 giờ nội thành.',
    intro:
      'Một bó hoa sinh nhật tươi rói là cách nói “chúc mừng” chân thành nhất. Tiệm Hoa Ban Mai cắm mới mỗi sáng, tặng kèm thiệp viết tay và giao tận nơi trong 2 giờ ở nội thành TP.HCM.',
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
      { q: 'Đặt hoa sinh nhật bao lâu thì giao?', a: 'Nội thành TP.HCM giao trong khoảng 2 giờ kể từ khi xác nhận đơn, từ 7:00 đến 21:00.' },
      { q: 'Có viết thiệp chúc mừng không?', a: 'Có. Bạn ghi lời chúc ở bước đặt hàng, shop viết tay miễn phí và gửi kèm hoa.' }
    ]
  },
  {
    slug: 'hoa-khai-truong',
    name: 'Hoa khai trương',
    seoTitle: 'Kệ hoa khai trương đẹp, giá tốt – giao tận nơi TP.HCM',
    metaDescription:
      'Kệ hoa khai trương 1 tầng, 2 tầng sang trọng, ghi băng rôn miễn phí. Giao và lắp đặt tận nơi tại TP.HCM, đúng giờ khai trương.',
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
    seoTitle: 'Hoa tình yêu, hoa hồng đỏ tặng người yêu – giao nhanh TP.HCM',
    metaDescription:
      'Bó hoa hồng đỏ, tulip, hộp hoa trái tim tặng người yêu dịp kỷ niệm, Valentine, 8/3, 20/10. Giao hoa bí mật, đúng giờ tại TP.HCM.',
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
    seoTitle: 'Hoa cưới cầm tay cô dâu đẹp, đặt trước tại TP.HCM',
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
    seoTitle: 'Kệ hoa chia buồn, vòng hoa tang lễ – giao nhanh TP.HCM',
    metaDescription:
      'Kệ hoa chia buồn, vòng hoa viếng tang lễ trang nghiêm, tông trắng – tím. Ghi băng rôn miễn phí, giao nhanh đến nhà tang lễ tại TP.HCM.',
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
      { q: 'Có giao hoa chia buồn gấp trong ngày không?', a: 'Có. Shop ưu tiên đơn hoa chia buồn, giao nhanh trong khoảng 2 giờ ở nội thành.' }
    ]
  },
  {
    slug: 'lan-ho-diep',
    name: 'Lan hồ điệp',
    seoTitle: 'Chậu lan hồ điệp đẹp, sang trọng – giao tận nơi TP.HCM',
    metaDescription:
      'Chậu lan hồ điệp trắng, vàng, tím 3–10 cành làm quà tặng, chúc mừng, trang trí Tết. Hoa bền 1–2 tháng, giao tận nơi tại TP.HCM.',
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
  }
]

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug)
