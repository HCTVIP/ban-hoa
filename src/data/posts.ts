export interface Post {
  slug: string
  title: string
  description: string
  publishedAt: string
  updatedAt: string
  /** Sản phẩm/danh mục liên quan để liên kết nội bộ */
  related: string[]
  sections: { heading: string; paragraphs: string[] }[]
}

export const posts: Post[] = [
  {
    slug: 'cach-giu-hoa-tuoi-lau',
    title: 'Cách giữ hoa tươi lâu: 7 mẹo đơn giản ai cũng làm được',
    description:
      'Hướng dẫn giữ hoa tươi lâu tại nhà: cắt gốc xéo, thay nước, tỉa lá, tránh nắng và trái cây chín. Áp dụng cho hoa hồng, hướng dương, cúc.',
    publishedAt: '2026-11-10',
    updatedAt: '2026-12-01',
    related: ['hoa-sinh-nhat', 'hoa-tinh-yeu'],
    sections: [
      {
        heading: '1. Cắt xéo gốc hoa ngay khi nhận',
        paragraphs: [
          'Dùng dao hoặc kéo sắc cắt xéo khoảng 2–3 cm ở gốc, tốt nhất là cắt khi gốc đang ngâm trong nước. Vết cắt xéo giúp tăng diện tích hút nước và hạn chế bọt khí làm tắc mạch dẫn.'
        ]
      },
      {
        heading: '2. Tỉa bỏ lá nằm dưới mặt nước',
        paragraphs: [
          'Lá ngâm trong nước nhanh bị phân huỷ, làm nước đục và sinh vi khuẩn. Hãy tỉa sạch phần lá nằm dưới mực nước trong bình.'
        ]
      },
      {
        heading: '3. Thay nước mỗi ngày',
        paragraphs: [
          'Thay nước sạch và rửa bình mỗi 1–2 ngày, đồng thời cắt lại gốc khoảng 1 cm. Đây là thói quen đơn giản nhưng hiệu quả nhất.'
        ]
      },
      {
        heading: '4. Đặt hoa nơi thoáng mát',
        paragraphs: [
          'Tránh nắng trực tiếp, gió máy lạnh thổi thẳng và nguồn nhiệt như bếp, tivi. Nhiệt độ cao làm hoa mất nước nhanh hơn.'
        ]
      },
      {
        heading: '5. Để xa trái cây chín',
        paragraphs: [
          'Trái cây chín như chuối, táo giải phóng khí ethylene, có thể khiến hoa nhanh tàn. Đừng đặt bình hoa cạnh đĩa trái cây.'
        ]
      },
      {
        heading: '6. Dùng dưỡng chất cho hoa (nếu có)',
        paragraphs: [
          'Gói dưỡng hoa đi kèm (nếu shop gửi) giúp cung cấp đường và chất ức chế vi khuẩn. Pha theo hướng dẫn trên gói.'
        ]
      },
      {
        heading: '7. Với hộp hoa, giỏ hoa cắm mút',
        paragraphs: [
          'Hoa cắm trên mút xốp cần tưới vài muỗng nước lên mút mỗi ngày, giữ mút luôn ẩm nhưng không đọng nước.'
        ]
      }
    ]
  },
  {
    slug: 'y-nghia-mau-hoa-hong',
    title: 'Ý nghĩa các màu hoa hồng: chọn đúng màu cho từng dịp',
    description:
      'Hoa hồng đỏ, hồng phấn, trắng, vàng, cam mang ý nghĩa gì? Gợi ý chọn màu hoa hồng tặng người yêu, mẹ, bạn bè và đồng nghiệp.',
    publishedAt: '2026-11-15',
    updatedAt: '2026-12-01',
    related: ['hoa-tinh-yeu', 'hoa-sinh-nhat'],
    sections: [
      {
        heading: 'Hồng đỏ – tình yêu nồng nhiệt',
        paragraphs: ['Hồng đỏ là lựa chọn quen thuộc để bày tỏ tình yêu, đặc biệt trong dịp Valentine và kỷ niệm ngày yêu nhau.']
      },
      {
        heading: 'Hồng phấn – sự dịu dàng, biết ơn',
        paragraphs: ['Hồng phấn thường dùng để thể hiện sự trân trọng và biết ơn, rất hợp tặng mẹ, cô giáo hoặc bạn bè.']
      },
      {
        heading: 'Hồng trắng – sự tinh khôi',
        paragraphs: ['Hồng trắng gắn với sự trong sáng, khởi đầu mới, nên thường xuất hiện trong hoa cưới và cả hoa chia buồn.']
      },
      {
        heading: 'Hồng vàng và hồng cam – tình bạn, niềm vui',
        paragraphs: [
          'Hồng vàng và cam tươi sáng, mang thông điệp vui vẻ, nhiệt huyết – phù hợp chúc mừng sinh nhật, thăng chức, tốt nghiệp.'
        ]
      }
    ]
  },
  {
    slug: 'chon-ke-hoa-khai-truong',
    title: 'Cách chọn kệ hoa khai trương đẹp và ý nghĩa',
    description:
      'Kinh nghiệm chọn kệ hoa khai trương: màu sắc, kích thước, nội dung băng rôn và thời điểm giao hoa để món quà trọn vẹn.',
    publishedAt: '2026-11-20',
    updatedAt: '2026-12-01',
    related: ['hoa-khai-truong', 'lan-ho-diep'],
    sections: [
      {
        heading: 'Chọn màu sắc',
        paragraphs: [
          'Tông đỏ – vàng được chọn nhiều vì gắn với may mắn và thịnh vượng theo quan niệm phổ biến. Nếu biết màu thương hiệu của bên nhận, bạn có thể chọn hoa cùng tông để món quà thêm tinh tế.'
        ]
      },
      {
        heading: 'Chọn kích thước',
        paragraphs: [
          'Kệ 1 tầng phù hợp cửa hàng, văn phòng nhỏ. Kệ 2 tầng hợp với khai trương chi nhánh, nhà hàng, showroom hoặc khi bạn là đối tác quan trọng.'
        ]
      },
      {
        heading: 'Nội dung băng rôn',
        paragraphs: [
          'Ngắn gọn, rõ ràng: lời chúc (“Chúc mừng khai trương – Hồng phát”) và tên người hoặc công ty gửi tặng. Kiểm tra kỹ chính tả tên trước khi đặt.'
        ]
      },
      {
        heading: 'Thời điểm giao',
        paragraphs: ['Nên hẹn giao trước giờ khai trương 1–2 tiếng để kệ được dựng gọn gàng trước khi khách đến.']
      }
    ]
  },
  {
    slug: 'cham-soc-lan-ho-diep',
    title: 'Chăm sóc lan hồ điệp tại nhà để hoa bền 1–2 tháng',
    description:
      'Cách chăm sóc chậu lan hồ điệp sau khi mua: vị trí đặt, cách tưới, nhiệt độ và những lỗi thường gặp khiến lan nhanh rụng hoa.',
    publishedAt: '2026-11-25',
    updatedAt: '2026-12-01',
    related: ['lan-ho-diep'],
    sections: [
      {
        heading: 'Vị trí đặt chậu',
        paragraphs: ['Lan hồ điệp ưa ánh sáng tán xạ. Đặt gần cửa sổ có rèm, tránh nắng gắt buổi trưa và gió máy lạnh thổi trực tiếp.']
      },
      {
        heading: 'Tưới nước đúng cách',
        paragraphs: [
          'Chỉ tưới khi giá thể (rêu, vỏ thông) đã khô, thường khoảng 1 lần mỗi tuần. Tưới vào giá thể, tránh để nước đọng ở nách lá vì dễ gây thối.'
        ]
      },
      {
        heading: 'Lỗi thường gặp',
        paragraphs: [
          'Tưới quá nhiều, đặt nơi quá nóng hoặc di chuyển chậu liên tục là những nguyên nhân phổ biến khiến nụ vàng và rụng sớm.'
        ]
      }
    ]
  },
  {
    slug: 'chon-hoa-sinh-nhat-theo-nguoi-nhan',
    title: 'Chọn hoa sinh nhật theo người nhận: mẹ, người yêu, sếp',
    description:
      'Gợi ý chọn hoa sinh nhật cho mẹ, người yêu, bạn bè, đồng nghiệp và sếp: loại hoa, màu sắc, kích thước bó và ngân sách phù hợp.',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    related: ['hoa-sinh-nhat', 'hoa-tinh-yeu', 'lan-ho-diep'],
    sections: [
      {
        heading: 'Tặng mẹ: nhẹ nhàng, bền lâu',
        paragraphs: [
          'Mẹ thường thích hoa giữ được lâu để cắm trong nhà. Hoa cẩm chướng, hoa hồng màu hồng nhạt, cúc mẫu đơn hoặc một chậu lan hồ điệp nhỏ là lựa chọn an toàn.',
          'Nên chọn bó vừa tay hoặc giỏ hoa để mẹ dễ đặt lên bàn, không cần bình.'
        ]
      },
      {
        heading: 'Tặng người yêu: màu sắc nói thay lời',
        paragraphs: [
          'Hồng đỏ thể hiện tình yêu say đắm, hồng phấn nhẹ nhàng hơn, phù hợp giai đoạn mới quen. Nếu người nhận thích sự khác biệt, thử tulip, cát tường hoặc baby trắng phối hồng kem.',
          'Một tấm thiệp viết tay ngắn thường được nhớ lâu hơn một bó hoa thật to.'
        ]
      },
      {
        heading: 'Tặng đồng nghiệp, bạn bè: gọn, tươi, vui',
        paragraphs: [
          'Bó hướng dương, cúc tana hoặc hoa mix màu tươi hợp với không khí văn phòng. Kích thước vừa phải để người nhận mang về bằng xe máy.'
        ]
      },
      {
        heading: 'Tặng sếp, đối tác: trang trọng, lịch sự',
        paragraphs: [
          'Lan hồ điệp hoặc giỏ hoa hồng tông trắng – vàng – cam tạo cảm giác sang trọng. Ghi tên công ty hoặc người gửi rõ ràng trên thiệp để người nhận biết ai gửi.'
        ]
      },
      {
        heading: 'Đặt hoa sinh nhật trước bao lâu?',
        paragraphs: [
          'Bó hoa thông thường nên đặt trước vài giờ; mẫu đặc biệt, số lượng lớn hoặc hoa nhập nên đặt trước 1–2 ngày để shop chuẩn bị đủ hoa.'
        ]
      }
    ]
  },
  {
    slug: 'loi-chuc-tren-thiep-hoa',
    title: 'Lời chúc trên thiệp hoa: mẫu ngắn gọn cho từng dịp',
    description:
      'Mẫu lời chúc viết trên thiệp hoa sinh nhật, khai trương, chúc mừng và chia buồn: ngắn gọn, đúng mực, dễ chỉnh theo người nhận.',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    related: ['hoa-sinh-nhat', 'hoa-khai-truong', 'hoa-chia-buon'],
    sections: [
      {
        heading: 'Nguyên tắc chung',
        paragraphs: [
          'Thiệp hoa nhỏ, nên viết 1–3 câu. Ghi rõ người nhận ở đầu và người gửi ở cuối. Tránh viết tắt và biệt danh nếu người nhận là cấp trên hoặc đối tác.'
        ]
      },
      {
        heading: 'Thiệp hoa sinh nhật',
        paragraphs: [
          '"Chúc mừng sinh nhật! Mong một năm mới thật nhiều niềm vui và sức khoẻ." – phù hợp hầu hết người nhận.',
          '"Gửi mẹ yêu: cảm ơn mẹ vì tất cả. Chúc mẹ luôn khoẻ và vui." – dành cho mẹ.'
        ]
      },
      {
        heading: 'Băng rôn kệ hoa khai trương',
        paragraphs: [
          'Băng rôn thường gồm 2 dòng: dòng chúc ("Chúc mừng khai trương – Hồng phát", "Khai trương hồng phát – Vạn sự như ý") và dòng người gửi (tên công ty hoặc cá nhân).',
          'Gửi shop tên người gửi chính xác, có dấu, để in đúng ngay lần đầu.'
        ]
      },
      {
        heading: 'Thiệp và băng rôn chia buồn',
        paragraphs: [
          'Dùng lời trang trọng, ngắn: "Thành kính phân ưu", "Vô cùng thương tiếc", kèm tên người gửi. Không dùng biểu tượng cảm xúc hay lời lẽ suồng sã.'
        ]
      }
    ]
  },
  {
    slug: 'gui-hoa-chia-buon-dung-cach',
    title: 'Gửi hoa chia buồn: chọn màu hoa, băng rôn, thời điểm',
    description:
      'Hướng dẫn gửi kệ hoa, vòng hoa chia buồn: chọn màu hoa phù hợp, ghi băng rôn, thời điểm giao và thông tin cần báo cho shop.',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    related: ['hoa-chia-buon'],
    sections: [
      {
        heading: 'Chọn màu hoa',
        paragraphs: [
          'Hoa chia buồn thường dùng tông trắng, vàng nhạt, tím hoặc xanh. Hoa cúc, hồng trắng, lan và ly trắng là những loại phổ biến. Nên tránh tông đỏ rực hoặc nhiều màu sặc sỡ.'
        ]
      },
      {
        heading: 'Kệ hoa hay vòng hoa?',
        paragraphs: [
          'Kệ hoa đứng trang trọng, phù hợp cơ quan, công ty gửi. Vòng hoa và giỏ hoa nhỏ gọn hơn, phù hợp cá nhân hoặc khi không gian nhà tang lễ hạn chế.'
        ]
      },
      {
        heading: 'Thời điểm giao',
        paragraphs: [
          'Nên giao trong thời gian viếng, trước giờ động quan (di quan). Hỏi gia đình hoặc xem cáo phó để biết lịch, rồi báo shop khung giờ cụ thể.'
        ]
      },
      {
        heading: 'Thông tin cần báo cho shop',
        paragraphs: [
          'Tên người mất, địa chỉ nhà tang lễ hoặc tư gia, số phòng viếng (nếu có), nội dung băng rôn và tên người gửi. Shop sẽ chụp ảnh khi kệ hoa đã đặt đúng vị trí.'
        ]
      }
    ]
  },
  {
    slug: 'chon-hoa-cuoi-cam-tay',
    title: 'Chọn hoa cưới cầm tay: hợp váy, hợp mùa, bền suốt tiệc',
    description:
      'Cách chọn hoa cưới cầm tay cho cô dâu theo kiểu váy, tông màu tiệc và thời tiết; nên đặt trước bao lâu và cách giữ hoa tươi suốt buổi lễ.',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    related: ['hoa-cuoi', 'hoa-tinh-yeu'],
    sections: [
      {
        heading: 'Chọn theo kiểu váy',
        paragraphs: [
          'Váy bồng xoè hợp bó tròn đầy đặn. Váy suông, đuôi cá hợp bó dáng dài hoặc thả rủ. Váy đơn giản có thể đi cùng bó hoa nhiều lớp để tạo điểm nhấn.'
        ]
      },
      {
        heading: 'Chọn theo tông màu tiệc',
        paragraphs: [
          'Hỏi trước màu chủ đạo của tiệc và hoa trang trí để bó cầm tay hài hoà. Trắng – xanh lá luôn an toàn; hồng phấn, kem, cam đào hợp tiệc ngoài trời.'
        ]
      },
      {
        heading: 'Thời tiết nắng nóng và độ bền của hoa',
        paragraphs: [
          'Trời nóng làm hoa mỏng cánh nhanh héo. Ưu tiên hồng, lan, cẩm chướng, cát tường; hạn chế loại cánh quá mỏng nếu tổ chức ngoài trời buổi trưa.'
        ]
      },
      {
        heading: 'Đặt trước và giữ hoa trong ngày cưới',
        paragraphs: [
          'Nên đặt hoa cưới trước ít nhất 3–7 ngày để chọn được hoa đúng màu. Trong ngày cưới, để hoa nơi mát, tránh nắng trực tiếp và cầm ở phần cuống đã bọc.'
        ]
      }
    ]
  },
  {
    slug: 'kinh-nghiem-dat-hoa-online',
    title: 'Kinh nghiệm đặt hoa online: tránh nhận hoa khác ảnh',
    description:
      'Cách đặt hoa online an toàn: kiểm tra ảnh thật, hỏi kích thước, hẹn giờ giao, ghi địa chỉ chính xác và những thông tin nên gửi cho shop.',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    related: ['hoa-sinh-nhat', 'hoa-khai-truong', 'hoa-tinh-yeu'],
    sections: [
      {
        heading: 'Hỏi kích thước và loại hoa cụ thể',
        paragraphs: [
          'Ảnh mẫu có thể chụp cận nên khó đoán kích thước. Hãy hỏi chiều cao, số bông chính và loại hoa thay thế nếu hoa trong mẫu hết.'
        ]
      },
      {
        heading: 'Yêu cầu ảnh thực tế trước khi giao',
        paragraphs: [
          'Shop uy tín sẽ chụp ảnh hoa đã cắm để bạn xem trước khi giao. Đây là cách đơn giản nhất để chắc chắn hoa nhận được giống ý bạn.'
        ]
      },
      {
        heading: 'Ghi địa chỉ và khung giờ rõ ràng',
        paragraphs: [
          'Ghi số nhà, hẻm, tên tòa nhà, tầng, số điện thoại người nhận và khung giờ giao. Với tặng bất ngờ, dặn shop không báo tên người gửi khi gọi.'
        ]
      },
      {
        heading: 'Kiểm tra phí giao và cách thanh toán',
        paragraphs: [
          'Hỏi trước phí giao theo khu vực và mức miễn phí giao (nếu có). Nên giữ lại tin nhắn xác nhận đơn để đối chiếu khi cần.'
        ]
      }
    ]
  }
]

export const getPost = (slug: string) => posts.find((p) => p.slug === slug)
