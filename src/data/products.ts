import type { CategorySlug } from './categories'

export type ArtKind = 'bouquet' | 'box' | 'basket' | 'stand' | 'wreath' | 'orchid'

export interface Product {
  slug: string
  name: string
  category: CategorySlug
  price: number
  oldPrice?: number
  short: string
  details: string
  flowers: string[]
  size: string
  art: { kind: ArtKind; colors: string[]; bg: string }
  featured?: boolean
  updatedAt: string
}

export const products: Product[] = [
  // ---- Hoa sinh nhật ----
  {
    slug: 'bo-hoa-huong-duong-nang-mai',
    name: 'Bó hoa hướng dương Nắng Mai',
    category: 'hoa-sinh-nhat',
    price: 450000,
    oldPrice: 520000,
    short: 'Bó 5 bông hướng dương rực rỡ cùng cúc tana trắng – lời chúc sinh nhật tràn đầy năng lượng.',
    details:
      'Hướng dương luôn hướng về phía mặt trời, tượng trưng cho sự lạc quan và niềm tin. Bó hoa Nắng Mai phối hướng dương với cúc tana và lá bạc, gói giấy kraft tông nâu ấm, hợp tặng bạn bè, đồng nghiệp hay người thân dịp sinh nhật.',
    flowers: ['5 hướng dương', 'Cúc tana trắng', 'Lá bạc'],
    size: 'Cao 50 cm, rộng 35 cm',
    art: { kind: 'bouquet', colors: ['#f6b40e', '#f9c74f', '#ffffff'], bg: '#fff6e0' },
    featured: true,
    updatedAt: '2026-12-01'
  },
  {
    slug: 'bo-hoa-hong-pastel-ngot-ngao',
    name: 'Bó hoa hồng pastel Ngọt Ngào',
    category: 'hoa-sinh-nhat',
    price: 590000,
    short: '15 bông hồng kem dâu phối baby trắng, gói giấy Hàn Quốc tông hồng nhạt.',
    details:
      'Tông pastel nhẹ nhàng, nữ tính, hợp tặng mẹ, chị gái hoặc bạn gái dịp sinh nhật. Hồng kem dâu nở đều, phối hoa baby và lá bạc tạo độ bồng bềnh, kèm thiệp viết tay miễn phí.',
    flowers: ['15 hồng kem dâu', 'Hoa baby trắng', 'Lá bạc'],
    size: 'Cao 55 cm, rộng 40 cm',
    art: { kind: 'bouquet', colors: ['#f7b6c2', '#fcd5ce', '#ffffff'], bg: '#fff0f3' },
    featured: true,
    updatedAt: '2026-12-01'
  },
  {
    slug: 'gio-hoa-dong-tien-ruc-ro',
    name: 'Giỏ hoa đồng tiền Rực Rỡ',
    category: 'hoa-sinh-nhat',
    price: 650000,
    short: 'Giỏ mây cắm đồng tiền nhiều màu, cẩm chướng và lá xanh – đứng vững, không cần bình.',
    details:
      'Giỏ hoa phù hợp gửi tới văn phòng hoặc tặng người lớn tuổi. Hoa đồng tiền (gerbera) nhiều màu tượng trưng cho niềm vui và sự may mắn, được cắm trên mút giữ nước để hoa tươi lâu hơn.',
    flowers: ['Đồng tiền nhiều màu', 'Cẩm chướng', 'Lá xanh'],
    size: 'Cao 45 cm, rộng 40 cm',
    art: { kind: 'basket', colors: ['#ff7b54', '#ffb26b', '#ffd56f', '#e85d75'], bg: '#fff3e8' },
    updatedAt: '2026-12-01'
  },

  // ---- Hoa khai trương ----
  {
    slug: 'ke-hoa-khai-truong-hong-phat',
    name: 'Kệ hoa khai trương Hồng Phát',
    category: 'hoa-khai-truong',
    price: 1200000,
    short: 'Kệ 1 tầng tông đỏ – vàng với đồng tiền, hồng đỏ và lan vũ nữ, kèm băng rôn miễn phí.',
    details:
      'Mẫu kệ hoa khai trương bán chạy với tông đỏ – vàng thường gắn với may mắn và thịnh vượng. Kệ cao khoảng 1,6 m, chân chắc chắn, giao và dựng tận nơi trước giờ khai trương.',
    flowers: ['Đồng tiền đỏ', 'Hồng đỏ', 'Lan vũ nữ vàng', 'Lá dừa trang trí'],
    size: 'Cao khoảng 1,6 m',
    art: { kind: 'stand', colors: ['#d62828', '#f77f00', '#fcbf49'], bg: '#fff1e6' },
    featured: true,
    updatedAt: '2026-12-01'
  },
  {
    slug: 'ke-hoa-khai-truong-dai-cat',
    name: 'Kệ hoa khai trương Đại Cát',
    category: 'hoa-khai-truong',
    price: 1550000,
    short: 'Kệ 1 tầng tông vàng – cam sang trọng với hướng dương, hồng cam và cát tường.',
    details:
      'Tông vàng – cam tươi sáng, nổi bật giữa không gian khai trương. Hướng dương làm điểm nhấn, viền hồng cam và cát tường, băng rôn in tên người tặng miễn phí.',
    flowers: ['Hướng dương', 'Hồng cam', 'Cát tường', 'Lá trang trí'],
    size: 'Cao khoảng 1,7 m',
    art: { kind: 'stand', colors: ['#f6b40e', '#f3722c', '#f9844a'], bg: '#fff8e1' },
    updatedAt: '2026-12-01'
  },
  {
    slug: 'ke-hoa-khai-truong-thinh-vuong-2-tang',
    name: 'Kệ hoa khai trương Thịnh Vượng 2 tầng',
    category: 'hoa-khai-truong',
    price: 2400000,
    oldPrice: 2700000,
    short: 'Kệ 2 tầng hoành tráng, phối hồng đỏ, lan hồ điệp và đồng tiền – dành cho đối tác quan trọng.',
    details:
      'Kệ 2 tầng tạo ấn tượng mạnh trong ngày khai trương, khai trương chi nhánh hay khánh thành. Hoa chính gồm hồng đỏ, đồng tiền, điểm lan hồ điệp, kèm băng rôn và thiệp chúc mừng.',
    flowers: ['Hồng đỏ', 'Đồng tiền', 'Lan hồ điệp', 'Lá trang trí'],
    size: 'Cao khoảng 2 m',
    art: { kind: 'stand', colors: ['#c1121f', '#ffb703', '#ffffff'], bg: '#fdecea' },
    updatedAt: '2026-12-01'
  },

  // ---- Hoa tình yêu ----
  {
    slug: 'bo-hoa-hong-do-tinh-yeu',
    name: 'Bó hoa hồng đỏ Tình Yêu',
    category: 'hoa-tinh-yeu',
    price: 690000,
    short: '20 bông hồng đỏ Đà Lạt gói giấy đen sang trọng – lời tỏ tình kinh điển.',
    details:
      'Hồng đỏ là biểu tượng quen thuộc của tình yêu nồng nhiệt. 20 bông hồng đỏ được chọn đều màu, phối lá bạc, gói giấy đen viền ruy băng – phù hợp dịp kỷ niệm, Valentine, 8/3, 20/10.',
    flowers: ['20 hồng đỏ Đà Lạt', 'Lá bạc'],
    size: 'Cao 55 cm, rộng 40 cm',
    art: { kind: 'bouquet', colors: ['#c9184a', '#a4133c', '#ff4d6d'], bg: '#fff0f3' },
    featured: true,
    updatedAt: '2026-12-01'
  },
  {
    slug: 'bo-hoa-tulip-hong',
    name: 'Bó hoa tulip hồng Dịu Dàng',
    category: 'hoa-tinh-yeu',
    price: 890000,
    short: '10 bông tulip hồng nhập khẩu, gói giấy trắng tinh tế, kèm thiệp.',
    details:
      'Tulip hồng thường được dùng để bày tỏ sự quan tâm và tình cảm dịu dàng. Hoa được nhập theo mùa nên số lượng có hạn, vui lòng đặt trước để shop chuẩn bị.',
    flowers: ['10 tulip hồng', 'Lá trang trí'],
    size: 'Cao 45 cm, rộng 30 cm',
    art: { kind: 'bouquet', colors: ['#ff8fab', '#ffb3c6', '#fb6f92'], bg: '#fff5f8' },
    updatedAt: '2026-12-01'
  },
  {
    slug: 'hop-hoa-hong-trai-tim',
    name: 'Hộp hoa hồng Trái Tim',
    category: 'hoa-tinh-yeu',
    price: 750000,
    short: 'Hộp tròn cao cấp cắm kín hồng đỏ và hồng phấn, kèm thiệp – không cần bình.',
    details:
      'Hộp hoa gọn gàng, dễ trưng bày trên bàn làm việc hoặc bàn trang điểm. Hoa cắm trên mút giữ nước, tưới vài muỗng nước mỗi ngày để giữ hoa tươi.',
    flowers: ['Hồng đỏ', 'Hồng phấn', 'Hoa baby'],
    size: 'Đường kính 25 cm',
    art: { kind: 'box', colors: ['#d00000', '#ff8fa3', '#ffffff'], bg: '#fff0f0' },
    updatedAt: '2026-12-01'
  },

  // ---- Hoa cưới ----
  {
    slug: 'hoa-cuoi-cam-tay-hong-trang',
    name: 'Hoa cưới cầm tay hồng trắng',
    category: 'hoa-cuoi',
    price: 850000,
    short: 'Bó hoa cầm tay cô dâu dáng tròn, hồng trắng phối lá bạc – thanh lịch, hợp mọi váy cưới.',
    details:
      'Dáng tròn cổ điển, cuống quấn ruy băng satin, phù hợp váy cưới trắng hoặc kem. Shop có thể làm thêm hoa cài áo chú rể cùng tông theo yêu cầu.',
    flowers: ['Hồng trắng', 'Lá bạc', 'Ruy băng satin'],
    size: 'Đường kính 25 cm',
    art: { kind: 'bouquet', colors: ['#ffffff', '#f8f9fa', '#e9ecef'], bg: '#eef4ee' },
    updatedAt: '2026-12-01'
  },
  {
    slug: 'hoa-cuoi-baby-trang',
    name: 'Hoa cưới baby trắng',
    category: 'hoa-cuoi',
    price: 550000,
    short: 'Bó baby trắng bồng bềnh, nhẹ nhàng và tinh khôi cho cô dâu phong cách tối giản.',
    details:
      'Hoa baby trắng nhỏ li ti, tượng trưng cho tình yêu trong sáng. Bó hoa nhẹ, dễ cầm suốt buổi lễ, hợp concept cưới ngoài trời hoặc tối giản.',
    flowers: ['Hoa baby trắng', 'Ruy băng voan'],
    size: 'Đường kính 28 cm',
    art: { kind: 'bouquet', colors: ['#ffffff', '#fdfdfd', '#f1f3f5'], bg: '#eef2f7' },
    updatedAt: '2026-12-01'
  },
  {
    slug: 'hoa-cuoi-cat-tuong-pastel',
    name: 'Hoa cưới cát tường pastel',
    category: 'hoa-cuoi',
    price: 750000,
    short: 'Cát tường tím nhạt, hồng kem và lá bạc – bó hoa cưới mềm mại, lãng mạn.',
    details:
      'Cát tường mang ý nghĩa may mắn, bình an. Phối hồng kem và lá bạc tạo tổng thể pastel, rất hợp ảnh cưới tông sáng.',
    flowers: ['Cát tường tím nhạt', 'Hồng kem', 'Lá bạc'],
    size: 'Đường kính 25 cm',
    art: { kind: 'bouquet', colors: ['#cdb4db', '#ffc8dd', '#fdfcdc'], bg: '#f5f0fa' },
    updatedAt: '2026-12-01'
  },

  // ---- Hoa chia buồn ----
  {
    slug: 'ke-hoa-chia-buon-trang-thanh-khiet',
    name: 'Kệ hoa chia buồn trắng Thanh Khiết',
    category: 'hoa-chia-buon',
    price: 1200000,
    short: 'Kệ hoa tông trắng với cúc, ly và hồng trắng – trang nghiêm, thành kính.',
    details:
      'Tông trắng thể hiện sự tôn kính và tiễn biệt. Kệ cao khoảng 1,6 m, kèm băng rôn “Thành kính phân ưu” và tên người viếng, giao nhanh đến nhà tang lễ.',
    flowers: ['Cúc trắng', 'Hoa ly trắng', 'Hồng trắng'],
    size: 'Cao khoảng 1,6 m',
    art: { kind: 'stand', colors: ['#ffffff', '#f1f3f5', '#dee2e6'], bg: '#eef1f4' },
    updatedAt: '2026-12-01'
  },
  {
    slug: 'vong-hoa-chia-buon-tuong-niem',
    name: 'Vòng hoa chia buồn Tưởng Niệm',
    category: 'hoa-chia-buon',
    price: 1450000,
    short: 'Vòng hoa tròn truyền thống trắng – tím, kèm chân đỡ và băng rôn.',
    details:
      'Vòng hoa tròn tượng trưng cho vòng tuần hoàn của sự sống. Phối cúc trắng, cát tường tím và lá xanh, trang nhã, phù hợp viếng tang lễ.',
    flowers: ['Cúc trắng', 'Cát tường tím', 'Lá xanh'],
    size: 'Đường kính khoảng 80 cm',
    art: { kind: 'wreath', colors: ['#ffffff', '#9d4edd', '#e0aaff'], bg: '#f3eef8' },
    updatedAt: '2026-12-01'
  },
  {
    slug: 'ke-hoa-chia-buon-tim-thuong-nho',
    name: 'Kệ hoa chia buồn tím Thương Nhớ',
    category: 'hoa-chia-buon',
    price: 1350000,
    short: 'Kệ hoa tông trắng – tím, thể hiện nỗi nhớ thương và sự sẻ chia.',
    details:
      'Tông tím thường gắn với sự thương nhớ. Kệ hoa phối cát tường tím, cúc trắng và lan, kèm băng rôn ghi lời phân ưu.',
    flowers: ['Cát tường tím', 'Cúc trắng', 'Lan trắng'],
    size: 'Cao khoảng 1,6 m',
    art: { kind: 'stand', colors: ['#7b2cbf', '#ffffff', '#c77dff'], bg: '#f3eef8' },
    updatedAt: '2026-12-01'
  },

  // ---- Lan hồ điệp ----
  {
    slug: 'chau-lan-ho-diep-trang-5-canh',
    name: 'Chậu lan hồ điệp trắng 5 cành',
    category: 'lan-ho-diep',
    price: 1800000,
    short: '5 cành lan hồ điệp trắng trong chậu sứ, tinh khôi và sang trọng.',
    details:
      'Lan hồ điệp trắng phù hợp biếu tặng đối tác, tân gia hoặc trưng bày phòng khách. Chậu sứ trắng, phủ rêu, mỗi cành khoảng 8–10 bông.',
    flowers: ['5 cành lan hồ điệp trắng', 'Rêu trang trí'],
    size: 'Cao khoảng 70 cm',
    art: { kind: 'orchid', colors: ['#ffffff', '#f8f0fb', '#e9c46a'], bg: '#eef4ee' },
    featured: true,
    updatedAt: '2026-12-01'
  },
  {
    slug: 'chau-lan-ho-diep-vang-3-canh',
    name: 'Chậu lan hồ điệp vàng 3 cành',
    category: 'lan-ho-diep',
    price: 1150000,
    short: '3 cành lan hồ điệp vàng rực rỡ – món quà nhỏ gọn cho văn phòng.',
    details:
      'Tông vàng tươi sáng, thường được chọn làm quà chúc mừng thăng chức, khai trương văn phòng. Chậu nhỏ gọn, dễ đặt trên bàn làm việc.',
    flowers: ['3 cành lan hồ điệp vàng'],
    size: 'Cao khoảng 60 cm',
    art: { kind: 'orchid', colors: ['#ffd166', '#ffe8a3', '#d62828'], bg: '#fff8e1' },
    updatedAt: '2026-12-01'
  },
  {
    slug: 'chau-lan-ho-diep-tim-10-canh',
    name: 'Chậu lan hồ điệp tím 10 cành',
    category: 'lan-ho-diep',
    price: 3500000,
    oldPrice: 3900000,
    short: '10 cành lan hồ điệp tím trong chậu gốm lớn – sang trọng cho sảnh, phòng khách, trưng Tết.',
    details:
      'Chậu lan lớn tạo điểm nhấn cho sảnh công ty, phòng khách. Lan tím phối chậu gốm men, có thể ghi thiệp chúc mừng theo yêu cầu.',
    flowers: ['10 cành lan hồ điệp tím', 'Rêu trang trí'],
    size: 'Cao khoảng 80 cm',
    art: { kind: 'orchid', colors: ['#9d4edd', '#c77dff', '#ffd166'], bg: '#f5f0fa' },
    updatedAt: '2026-12-01'
  }
]

export const getProduct = (slug: string) => products.find((p) => p.slug === slug)
export const productsByCategory = (slug: string) => products.filter((p) => p.category === slug)
export const featuredProducts = () => products.filter((p) => p.featured)
export const productImage = (slug: string) => `/images/products/${slug}.svg`
