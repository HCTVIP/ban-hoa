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
  }
]

export const getPost = (slug: string) => posts.find((p) => p.slug === slug)
