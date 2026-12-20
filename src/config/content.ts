import { formatPrice, site, type Branch, type Site } from './site'
import { areas as defaultAreas, otherAreas as defaultOtherAreas } from '@/data/areas'
import { posts as defaultPosts } from '@/data/posts'
import { sectionsToBody, slugify } from '@/lib/richtext'
import { defaultTheme, mergeTheme, type Theme } from './theme'

/**
 * Nội dung trang chủ + thông tin shop chỉnh được trong trang quản trị (tab "Nội dung trang chủ").
 * Giá trị mặc định = nội dung đang có trong code; khi lưu, bản chỉnh sửa được ghi vào DB (settings.site_content).
 */
export interface SiteContent {
  shop: {
    name: string
    logoSub: string
    /** Dải chữ trên cùng: trái / giữa (để trống thì ẩn). {freeFrom} = mức miễn phí giao */
    topbarLeft: string
    topbarMid: string
    phone: string
    zaloPhone: string
    /** Liên kết Messenger; để trống = ẩn nút nổi */
    messenger: string
    email: string
    street: string
    district: string
    city: string
    hoursDays: string
    opens: string
    closes: string
    shippingFee: number
    freeFrom: number
    footerQuote: string
    /** Tiêu đề cột địa chỉ ở chân trang */
    footerTitle: string
    /** Dòng bản quyền cuối trang. {year} {name} {city} được thay tự động */
    footerCopyright: string
    /** Cỡ chữ (rem) và độ đậm chân trang */
    footerSize: string
    footerWeight: string
  }
  /** Từ khoá SEO gắn dưới giá từng thẻ sản phẩm, theo danh mục (xoay vòng) */
  keywords: Record<string, string[]>
  /** Chi nhánh / địa chỉ khác ngoài địa chỉ chính */
  branches: Branch[]
  hero: {
    kicker: string
    title: string
    /** Cụm từ trong tiêu đề được in nghiêng, tô màu */
    highlight: string
    lead: string
    ctaLabel: string
    /** Ảnh tải lên (id trong bảng images); null = ảnh mặc định */
    imageId: number | null
  }
  sections: {
    uspEyebrow: string
    uspTitle: string
    /** Khung "Đặt hoa nhanh" ở trang khu vực. {area} = "giao <khu vực>" (trống nếu không có khu vực) */
    boxEyebrow: string
    boxTitle: string
    /** Dải kêu gọi cuối trang */
    ctaTitle: string
    ctaText: string
  }
  /** 6 ô "Lời hứa của tiệm" (biểu tượng cố định theo thứ tự) */
  usps: { title: string; desc: string }[]
  /** Khu vực giao: nội dung chỉnh được của từng trang khu vực (slug cố định) */
  areas: AreaEdit[]
  /** Các xã khác shop vẫn giao (không có trang riêng) */
  otherAreas: string[]
  /** Nội dung trang Khu vực giao */
  areasPage: {
    title: string
    intro: string
    /** Ảnh đầu trang Khu vực giao; null = tự lấy ảnh sản phẩm */
    image: number | null
    listTitle: string
    listLead: string
    otherTitle: string
    otherLead: string
    otherNote: string
    bottom: string
  }
  /** Cẩm nang: toàn bộ bài viết (thêm / sửa / xoá được) */
  posts: PostEdit[]
  /** Trang Giới thiệu */
  about: {
    title: string
    lead: string
    /** 2 ảnh cạnh nhau ở đầu trang + 1 ảnh rộng; null = lấy ảnh sản phẩm */
    image1: number | null
    image2: number | null
    imageWide: number | null
    storyTitle: string
    /** "## " = tiêu đề nhỏ, "- " = gạch đầu dòng, dòng trống tách đoạn */
    storyBody: string
    ctaLabel: string
    /** 4 điểm nổi bật (biểu tượng cố định theo thứ tự) */
    features: { title: string; desc: string }[]
  }
  /** Trang Liên hệ: đoạn giới thiệu phía trên thông tin liên hệ (để trống thì ẩn) */
  contact: { intro: string }
  /** Màu, font, bo góc, hình nền (tab "Giao diện") */
  theme: Theme
}

export interface AreaEdit {
  slug: string
  name: string
  /** Tiêu đề và mô tả ngắn trên thẻ ở trang Khu vực giao */
  cardTitle: string
  cardDesc: string
  /** Ảnh thẻ khu vực (id trong bảng images); null = tự lấy ảnh sản phẩm */
  imageId: number | null
  eta: string
  highlight: string
  intro: string
  tip: string
  places: string[]
}

export interface PostEdit {
  slug: string
  title: string
  description: string
  /** Nội dung: "## " = tiêu đề nhỏ, "- " = gạch đầu dòng, dòng trống tách đoạn */
  body: string
  /** Ảnh bìa tải lên; null = lấy ảnh sản phẩm liên quan */
  imageId: number | null
  publishedAt: string
  updatedAt: string
  /** Danh mục liên quan (liên kết nội bộ) */
  related: string[]
}

export const KEYWORD_CATEGORIES = ['hoa-khai-truong', 'hoa-chia-buon', 'hoa-sinh-nhat', 'gio-trai-cay']
export const FOOTER_SIZES = ['0.85', '0.95', '1', '1.1']
export const FOOTER_WEIGHTS = ['400', '500', '700']

const AREA_CARDS: Record<string, [string, string]> = {"hai-chau":["Shop Hoa Tươi Hải Châu - Giao Hoa Tận Nơi","Bạn đang tìm shop hoa tươi Hải Châu Đà Nẵng? Shop Hoa Tươi Ngọc Bích nhận đặt hoa sinh nhật, hoa khai trương, hoa chúc mừng và hoa tang lễ. Dịch vụ điện hoa Hải Châu hỗ trợ giao hoa đến nhà riêng, văn phòng, khách sạn và địa điểm tổ chức sự kiện."],"thanh-khe":["Shop Hoa Tươi Thanh Khê - Đặt Hoa Online Nhanh Chóng","Dịch vụ điện hoa Thanh Khê Đà Nẵng giúp bạn dễ dàng đặt hoa từ xa với nhiều lựa chọn như bó hoa hồng, giỏ hoa sinh nhật, kệ hoa khai trương và vòng hoa chia buồn. Shop hỗ trợ tư vấn mẫu hoa phù hợp với từng dịp và ngân sách."],"son-tra":["Shop Hoa Tươi Sơn Trà - Hoa Đẹp Cho Mọi Dịp","Bạn cần tìm cửa hàng hoa tươi Sơn Trà Đà Nẵng? Shop Hoa Tươi Ngọc Bích nhận đặt hoa sinh nhật, hoa kỷ niệm, hoa khai trương và hoa chúc mừng. Dịch vụ giao hoa tận nơi tại Sơn Trà giúp bạn gửi tặng những bó hoa ý nghĩa đến người thân, bạn bè và đối tác."],"ngu-hanh-son":["Shop Hoa Tươi Ngũ Hành Sơn - Giao Hoa Tận Nhà","Dịch vụ giao hoa tươi Ngũ Hành Sơn Đà Nẵng cung cấp nhiều mẫu bó hoa, giỏ hoa và kệ hoa phù hợp cho sinh nhật, khai trương, lễ kỷ niệm hoặc sự kiện. Khách hàng có thể đặt hoa online và lựa chọn thời gian giao mong muốn."],"cam-le":["Shop Hoa Tươi Cẩm Lệ - Đặt Hoa Theo Yêu Cầu","Nhận đặt hoa sinh nhật Cẩm Lệ, hoa khai trương Cẩm Lệ và hoa tang lễ với nhiều mẫu thiết kế đẹp, trang trọng. Khách hàng có thể lựa chọn loại hoa, màu sắc, kiểu dáng và ngân sách để được tư vấn mẫu hoa phù hợp."],"lien-chieu":["Shop Hoa Tươi Liên Chiểu - Điện Hoa Tận Nơi","Dịch vụ điện hoa Liên Chiểu Đà Nẵng giúp bạn gửi tặng những bó hoa tươi đẹp trong các dịp sinh nhật, kỷ niệm, khai trương hoặc chia buồn. Shop nhận đặt hoa online và hỗ trợ giao đến địa chỉ người nhận."],"hoa-cuong":["Shop Hoa Tươi Hòa Cường - Giao Hoa Nhanh","Shop Hoa Tươi Ngọc Bích nhận đặt hoa tươi tại Hòa Cường với nhiều mẫu hoa sinh nhật, hoa khai trương, hoa chúc mừng và hoa chia buồn. Dịch vụ giao hoa Hòa Cường hỗ trợ khách hàng gửi hoa đến nhà riêng, văn phòng và các địa điểm tổ chức sự kiện."],"an-khe":["Shop Hoa Tươi An Khê - Hoa Sinh Nhật, Khai Trương, Tang Lễ","Dịch vụ đặt hoa tươi An Khê Đà Nẵng giúp khách hàng dễ dàng lựa chọn hoa sinh nhật, hoa khai trương, hoa chúc mừng hoặc hoa tang lễ. Shop hỗ trợ tư vấn mẫu hoa, xác nhận địa chỉ và sắp xếp giao hàng theo yêu cầu."]}

export const defaultContent: SiteContent = {
  areasPage: {
    image: null,
    title: 'Shop Hoa Tươi Đà Nẵng - Đặt Hoa Đẹp, Giao Hoa Tận Nơi',
    intro: "Bạn đang tìm shop hoa tươi Đà Nẵng uy tín để đặt hoa sinh nhật, hoa khai trương, hoa chúc mừng hoặc hoa tang lễ?\n\nShop Hoa Tươi Ngọc Bích cung cấp dịch vụ đặt hoa tươi, điện hoa Đà Nẵng và giao hoa tận nơi tại Hải Châu, Thanh Khê, Sơn Trà, Ngũ Hành Sơn, Cẩm Lệ, Liên Chiểu cùng nhiều khu vực khác trên địa bàn thành phố.\n\nVới nhiều mẫu hoa đẹp, đa dạng kiểu dáng và mức giá, chúng tôi giúp bạn dễ dàng lựa chọn những bó hoa, giỏ hoa và kệ hoa phù hợp để gửi tặng người thân, bạn bè, đồng nghiệp hoặc đối tác.\n\nDù bạn muốn đặt hoa sinh nhật, hoa khai trương, hoa chúc mừng hay hoa chia buồn, Shop Hoa Tươi Ngọc Bích luôn sẵn sàng tư vấn và hỗ trợ giao hoa đến địa chỉ người nhận.",
    listTitle: 'Khu Vực Giao Hoa Tận Nơi Tại Đà Nẵng',
    listLead: 'Chọn khu vực người nhận để khám phá các mẫu hoa đẹp, tham khảo thời gian giao dự kiến và đặt hoa online nhanh chóng.',
    otherTitle: 'Các Phường, Xã Và Khu Vực Khác Shop Vẫn Hỗ Trợ Giao Hoa',
    otherLead: 'Ngoài những địa điểm trên, Shop Hoa Tươi Ngọc Bích còn hỗ trợ giao hoa đến nhiều khu vực khác tại TP. Đà Nẵng như:',
    otherNote: 'Khách hàng cũng có thể liên hệ để được tư vấn dịch vụ điện hoa, đặt hoa online và giao hoa tận nơi tại các khu vực lân cận. Không tìm thấy địa điểm cần giao? Hãy liên hệ hotline hoặc nhắn Zalo để shop kiểm tra địa chỉ, xác nhận thời gian và báo phí giao hoa.',
    bottom: "## Dịch Vụ Hoa Tươi Tại Đà Nẵng\n\n## Hoa Sinh Nhật Đà Nẵng - Bó Hoa Đẹp, Ý Nghĩa\n\nBạn đang tìm hoa sinh nhật Đà Nẵng để tặng người yêu, vợ, mẹ, bạn bè hoặc đồng nghiệp?\n\nShop Hoa Tươi Ngọc Bích cung cấp nhiều mẫu hoa sinh nhật đẹp như hoa hồng đỏ, hoa hồng pastel, hoa hướng dương, hoa baby, hoa cẩm tú cầu và các mẫu hoa kết hợp.\n\nKhách hàng có thể lựa chọn bó hoa sinh nhật, giỏ hoa, hộp hoa hoặc lẵng hoa theo sở thích và ngân sách.\n\n## Hoa Khai Trương Đà Nẵng - Kệ Hoa Chúc Mừng Sang Trọng\n\nDịch vụ hoa khai trương Đà Nẵng với nhiều mẫu kệ hoa khai trương, giỏ hoa chúc mừng và lẵng hoa phù hợp gửi tặng cửa hàng, công ty, nhà hàng, khách sạn hoặc đối tác kinh doanh.\n\nCác mẫu hoa khai trương được thiết kế với màu sắc nổi bật, thể hiện lời chúc phát tài, phát lộc và kinh doanh thuận lợi.\n\n## Hoa Tang Lễ Đà Nẵng - Vòng Hoa Viếng Trang Trọng\n\nNhận đặt hoa tang lễ Đà Nẵng, vòng hoa đám tang Đà Nẵng, hoa chia buồn và kệ hoa kính viếng.\n\nCác mẫu hoa được thiết kế trang trọng, phù hợp để gửi lời chia buồn, tưởng nhớ người đã khuất và thể hiện sự thành kính với gia đình.\n\nKhách hàng có thể liên hệ để được tư vấn mẫu hoa, nội dung băng rôn và địa chỉ giao hoa.\n\n## Điện Hoa Đà Nẵng - Đặt Hoa Online, Giao Tận Nơi\n\nDù bạn đang ở bất kỳ tỉnh thành nào, bạn vẫn có thể sử dụng dịch vụ điện hoa Đà Nẵng để gửi hoa đến người thân, bạn bè hoặc đối tác.\n\nChỉ cần chọn mẫu hoa, cung cấp thông tin người nhận và thời gian giao mong muốn, Shop Hoa Tươi Ngọc Bích sẽ hỗ trợ xác nhận đơn hàng và sắp xếp giao hoa.\n\n## Vì Sao Nên Chọn Shop Hoa Tươi Ngọc Bích Tại Đà Nẵng?\n\n- Đa dạng mẫu hoa: Hoa sinh nhật, hoa khai trương, hoa chúc mừng, hoa tang lễ và hoa tặng người yêu.\n- Đặt hoa online tiện lợi: Dễ dàng liên hệ đặt hoa qua hotline hoặc Zalo.\n- Giao hoa tận nơi: Hỗ trợ giao hoa tại nhiều phường, xã thuộc TP. Đà Nẵng.\n- Tư vấn theo ngân sách: Lựa chọn mẫu hoa, màu sắc và kiểu dáng phù hợp.\n- Hoa cho nhiều dịp: Sinh nhật, khai trương, kỷ niệm, chúc mừng, sự kiện và chia buồn.\n- Hỗ trợ đặt hoa từ xa: Phù hợp với khách hàng muốn gửi hoa đến Đà Nẵng khi không thể trực tiếp đến cửa hàng.\n\n## Đặt Hoa Tươi Đà Nẵng Tại Shop Hoa Ngọc Bích\n\nĐể đặt hoa, bạn chỉ cần:\n\n- Chọn khu vực giao hoa: Hải Châu, Thanh Khê, Sơn Trà, Ngũ Hành Sơn, Cẩm Lệ, Liên Chiểu hoặc khu vực khác tại Đà Nẵng.\n- Lựa chọn mẫu hoa: Hoa sinh nhật, hoa khai trương, hoa chúc mừng, hoa tang lễ hoặc bó hoa theo yêu cầu.\n- Cung cấp thông tin giao hàng: Tên người nhận, số điện thoại, địa chỉ và thời gian nhận hoa.\n- Xác nhận đơn hàng: Liên hệ hotline hoặc Zalo để xác nhận mẫu hoa, giá và phí giao hàng.\n\nShop Hoa Tươi Ngọc Bích - Gửi hoa tươi, trao gửi yêu thương đến mọi địa chỉ được hỗ trợ tại TP. Đà Nẵng.\n\nThời gian giao hoa phụ thuộc vào địa chỉ nhận, tình trạng hoa, điều kiện vận chuyển và thời điểm đặt hàng. Vui lòng liên hệ shop để xác nhận thời gian giao dự kiến."
  },
  keywords: {
    'hoa-khai-truong': ["hoa khai trương Đà Nẵng","kệ hoa khai trương Đà Nẵng","lẵng hoa khai trương Đà Nẵng","hoa chúc mừng khai trương Đà Nẵng","vòng hoa khai trương Đà Nẵng","giỏ hoa khai trương Đà Nẵng","đặt hoa khai trương Đà Nẵng","mua hoa khai trương Đà Nẵng","hoa mừng khai trương Đà Nẵng","hoa khai trương đẹp Đà Nẵng","hoa khai trương giá rẻ Đà Nẵng","hoa khai trương sang trọng Đà Nẵng","hoa khai trương cao cấp Đà Nẵng","kệ hoa khai trương 1 tầng Đà Nẵng","kệ hoa khai trương 2 tầng Đà Nẵng","kệ hoa khai trương 3 tầng Đà Nẵng","hoa khai trương hồng phát Đà Nẵng","hoa khai trương phát tài Đà Nẵng","hoa khai trương tông đỏ Đà Nẵng","hoa khai trương tông vàng Đà Nẵng","hoa khai trương màu hồng Đà Nẵng","hoa khai trương hướng dương Đà Nẵng","hoa khai trương lan hồ điệp Đà Nẵng","hoa khai trương cửa hàng Đà Nẵng","hoa khai trương công ty Đà Nẵng","hoa khai trương nhà hàng Đà Nẵng","hoa khai trương khách sạn Đà Nẵng","hoa khai trương spa Đà Nẵng","hoa khai trương showroom Đà Nẵng","giao hoa khai trương tận nơi Đà Nẵng","đặt kệ hoa khai trương Đà Nẵng","shop hoa khai trương Đà Nẵng","hoa chúc mừng công ty Đà Nẵng","lẵng hoa chúc mừng Đà Nẵng","hoa khai trương giao nhanh Đà Nẵng"],
    'hoa-chia-buon': ["hoa tang lễ Đà Nẵng","hoa đám tang Đà Nẵng","vòng hoa đám tang Đà Nẵng","hoa viếng Đà Nẵng","hoa chia buồn Đà Nẵng","vòng hoa tang lễ Đà Nẵng","vòng hoa viếng Đà Nẵng","hoa viếng đám tang Đà Nẵng","đặt hoa tang lễ Đà Nẵng","đặt vòng hoa đám tang Đà Nẵng","hoa kính viếng Đà Nẵng","kệ hoa tang lễ Đà Nẵng","kệ hoa chia buồn Đà Nẵng","lẵng hoa chia buồn Đà Nẵng","vòng hoa kính viếng Đà Nẵng","hoa tang lễ giá rẻ Đà Nẵng","vòng hoa đám tang giá rẻ Đà Nẵng","hoa tang lễ đẹp Đà Nẵng","hoa tang lễ cao cấp Đà Nẵng","đặt hoa viếng Đà Nẵng","đặt hoa chia buồn Đà Nẵng","giao hoa tang lễ Đà Nẵng","giao vòng hoa viếng Đà Nẵng","hoa phúng điếu Đà Nẵng","hoa tang trắng Đà Nẵng","hoa tang lễ Công giáo Đà Nẵng","hoa tang lễ Phật giáo Đà Nẵng","vòng hoa tang lễ 2 tầng Đà Nẵng","vòng hoa tang lễ 1 tầng Đà Nẵng","hoa viếng giao tận nơi Đà Nẵng","hoa chia buồn giao nhanh Đà Nẵng","vòng hoa viếng nhà tang lễ Đà Nẵng","hoa cúc trắng đám tang Đà Nẵng","hoa lan trắng tang lễ Đà Nẵng","shop hoa tang lễ Đà Nẵng"],
    'hoa-sinh-nhat': ["hoa sinh nhật Đà Nẵng","hoa chúc mừng sinh nhật Đà Nẵng","bó hoa sinh nhật Đà Nẵng","đặt hoa sinh nhật Đà Nẵng","shop hoa sinh nhật Đà Nẵng","hoa sinh nhật đẹp Đà Nẵng","hoa sinh nhật giá rẻ Đà Nẵng","hoa sinh nhật cao cấp Đà Nẵng","giỏ hoa sinh nhật Đà Nẵng","lẵng hoa sinh nhật Đà Nẵng","hộp hoa sinh nhật Đà Nẵng","hoa tặng sinh nhật Đà Nẵng","bó hoa hồng sinh nhật Đà Nẵng","hoa hồng sinh nhật Đà Nẵng","hoa hướng dương sinh nhật Đà Nẵng","hoa tulip sinh nhật Đà Nẵng","hoa baby sinh nhật Đà Nẵng","hoa sinh nhật tặng mẹ Đà Nẵng","hoa sinh nhật tặng vợ Đà Nẵng","hoa sinh nhật tặng người yêu Đà Nẵng","hoa sinh nhật tặng bạn gái Đà Nẵng","hoa sinh nhật tặng bạn trai Đà Nẵng","hoa sinh nhật tặng sếp Đà Nẵng","hoa sinh nhật tặng bạn thân Đà Nẵng","hoa sinh nhật tặng chồng Đà Nẵng","hoa sinh nhật sang trọng Đà Nẵng","bó hoa sinh nhật đẹp Đà Nẵng","giao hoa sinh nhật tận nơi Đà Nẵng","đặt hoa sinh nhật online Đà Nẵng","hoa sinh nhật giao nhanh Đà Nẵng"],
    'gio-trai-cay': []
  },
  theme: defaultTheme,
  areas: defaultAreas.map((a) => ({ slug: a.slug, name: a.name, cardTitle: AREA_CARDS[a.slug]?.[0] ?? `Shop Hoa Tươi ${a.name}`, cardDesc: AREA_CARDS[a.slug]?.[1] ?? '', imageId: null, eta: a.eta, highlight: a.highlight, intro: a.intro, tip: a.tip, places: a.places })),
  otherAreas: defaultOtherAreas,
  posts: defaultPosts.map((p) => ({
    slug: p.slug,
    title: p.title,
    description: p.description,
    body: sectionsToBody(p.sections),
    imageId: null,
    publishedAt: p.publishedAt,
    updatedAt: p.updatedAt,
    related: p.related
  })),
  about: {
    title: 'Hoa tươi cắm thủ công, giao tận tay',
    lead: 'Mỗi bó hoa là một lời nhắn. Chúng tôi chọn hoa, cắm thủ công và giao đúng hẹn để lời nhắn ấy đến đúng lúc.',
    image1: null,
    image2: null,
    imageWide: null,
    storyTitle: `Vì sao chọn ${site.name}?`,
    storyBody: [
      `${site.name} là tiệm hoa tươi tại ${site.address.street}, ${site.address.district}, ${site.address.city}, hoạt động từ năm ${site.foundingYear}. Chúng tôi tin rằng mỗi bó hoa là một lời nhắn gửi, vì vậy từng sản phẩm đều được chọn hoa và cắm thủ công.`,
      'Hoa được nhập mới mỗi sáng và cắm theo từng đơn, không cắm sẵn, không để qua đêm. Trước khi giao, shop gửi ảnh thực tế để bạn duyệt.'
    ].join('\n\n'),
    ctaLabel: 'Xem mẫu hoa',
    features: [
      { title: 'Cắm theo câu chuyện của bạn', desc: 'Chọn hoa, màu và lời nhắn theo đúng dịp và người nhận.' },
      { title: 'Hoa nhập mới mỗi sáng', desc: 'Không dùng hoa tồn, cắm thủ công từng đơn.' },
      { title: 'Gửi ảnh thực tế trước khi giao', desc: 'Bạn duyệt ảnh hoa trước, giao khi bạn đồng ý.' },
      { title: 'Giao đúng hẹn', desc: 'Hỗ trợ giao gấp trong ngày tại Thăng Bình và lân cận.' }
    ]
  },
  contact: { intro: '' },
  shop: {
    name: site.name,
    logoSub: `Atelier hoa tươi · từ ${site.foundingYear}`,
    topbarLeft: `Giao hoa tận nơi ${site.city} – ${site.province}`,
    topbarMid: 'Miễn phí giao cho đơn từ {freeFrom}',
    phone: site.phone,
    zaloPhone: site.zaloPhone,
    messenger: site.messenger,
    email: site.email,
    street: site.address.street,
    district: site.address.district,
    city: site.address.city,
    hoursDays: site.openingHours.days,
    opens: site.openingHours.opens,
    closes: site.openingHours.closes,
    shippingFee: site.shipping.fee,
    freeFrom: site.shipping.freeFrom,
    footerTitle: 'Ghé tiệm',
    footerCopyright: '© {year} {name}. Hoa tươi giao tận nơi tại {city}.',
    footerSize: '0.95',
    footerWeight: '500',
    footerQuote: 'Mỗi bó hoa là một lời nhắn. Chúng tôi cắm nó thật chậm, và giao nó thật nhanh.'
  },
  branches: [],
  hero: {
    kicker: `Shop hoa tươi ${site.address.street} · ${site.city}`,
    title: 'Hoa cắm mỗi sáng, giao tận tay trong ngày.',
    highlight: 'mỗi sáng',
    lead: `${site.name} cắm hoa mới mỗi ngày cho sinh nhật, khai trương, kỷ niệm, cưới hỏi và chia buồn. Đặt online trong 1 phút, shop gọi xác nhận và gửi ảnh thật trước khi giao.`,
    ctaLabel: 'Chọn mẫu hoa',
    imageId: null,
  },
  sections: {
    uspEyebrow: 'Lời hứa của tiệm',
    uspTitle: `Vì sao nên đặt hoa tại ${site.name}?`,
    boxEyebrow: 'Đặt hoa nhanh',
    boxTitle: 'Đặt hoa {area} – liên hệ ngay',
    ctaTitle: 'Đặt hoa hôm nay, giao tận nơi trong ngày',
    ctaText: `Gọi hoặc nhắn Zalo cho ${site.name}, tiệm tư vấn mẫu hoa và báo giá ngay, giao ${site.city} và các xã lân cận.`
  },
  usps: [
    { title: 'Giao nhanh, đúng giờ', desc: 'Giao trong ngày, hẹn khung giờ chính xác theo yêu cầu.' },
    { title: `Miễn phí giao từ ${formatPrice(site.shipping.freeFrom)}`, desc: `Đơn nhỏ hơn phí ${formatPrice(site.shipping.fee)} quanh Hà Lam.` },
    { title: 'Tặng thiệp & băng rôn', desc: 'Viết thiệp tay, in băng rôn kệ hoa miễn phí.' },
    { title: 'Gửi ảnh thực tế', desc: 'Chụp ảnh hoa trước khi giao để bạn duyệt.' },
    { title: 'Hoa tươi mỗi ngày', desc: 'Hoa nhập mới mỗi sáng, cắm thủ công.' },
    { title: 'Thanh toán linh hoạt', desc: 'Tiền mặt khi nhận hoặc chuyển khoản.' }
  ],
}

// ---------- Kiểm tra & chuẩn hoá dữ liệu nhập ----------

const LIMIT = { short: 120, long: 600 }
const str = (v: unknown, fallback: string, max = LIMIT.short) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : fallback)
const num = (v: unknown, fallback: number) => {
  const n = typeof v === 'number' ? v : Number(String(v ?? '').replace(/[^\d]/g, ''))
  return Number.isFinite(n) && n >= 0 && n <= 100_000_000 ? Math.round(n) : fallback
}
const bodyStr = (v: unknown, fallback: string) => (typeof v === 'string' ? v.replace(/\r\n/g, '\n').trim().slice(0, 12000) : fallback)
const today = () => new Date().toISOString().slice(0, 10)
const dateStr = (v: unknown, fallback: string) => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : fallback)
const imgId = (v: unknown, fallback: number | null) => (v === null ? null : typeof v === 'number' && Number.isInteger(v) && v > 0 ? v : fallback)
const obj = (v: unknown) => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {})

/**
 * Chữ mặc định có chứa tên shop (vd. "Vì sao nên đặt hoa tại Tiệm Hoa Ban Mai?"): nếu chưa sửa ô đó
 * mà đã đổi tên shop thì tự thay bằng tên mới.
 */
function followShopName<T>(value: T, def: T, newName: string): T {
  if (typeof value === 'string') return (value === def ? value.split(site.name).join(newName) : value) as T
  if (Array.isArray(value)) return value.map((v, i) => followShopName(v, (def as unknown[])?.[i], newName)) as T
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, followShopName(v, (def as Record<string, unknown> | undefined)?.[k], newName)])
    ) as T
  }
  return value
}

/** Gộp dữ liệu đã lưu (có thể thiếu trường, sai kiểu) với mặc định – luôn trả về nội dung đầy đủ, hợp lệ */
export function mergeContent(input: unknown): SiteContent {
  const merged = mergeRaw(input)
  if (merged.shop.name === site.name) return merged
  const { shop, ...rest } = merged
  const { shop: _defShop, ...restDef } = defaultContent
  void _defShop
  return { shop, ...followShopName(rest, restDef, shop.name) }
}

function mergeRaw(input: unknown): SiteContent {
  const d = defaultContent
  const i = obj(input)
  const shop = obj(i.shop)
  const hero = obj(i.hero)
  const sec = obj(i.sections)
  const pick = <K extends string>(src: Record<string, unknown>, def: Record<K, string>, keys: K[], max?: number) =>
    Object.fromEntries(keys.map((k) => [k, str(src[k], def[k], max)])) as Record<K, string>

  const usps = Array.isArray(i.usps) ? i.usps : []

  const about = obj(i.about)
  const contact = obj(i.contact)
  const storedAreas = Array.isArray(i.areas) ? i.areas : []
  const seen = new Set<string>()
  const posts: PostEdit[] = (Array.isArray(i.posts) ? i.posts : d.posts)
    .map((x) => {
      const o = obj(x)
      const title = str(o.title, '', 200)
      const slug = slugify(str(o.slug, '', 80)) || slugify(title)
      return {
        slug,
        title,
        description: str(o.description, '', 300),
        body: bodyStr(o.body, ''),
        imageId: imgId(o.imageId, null),
        publishedAt: dateStr(o.publishedAt, today()),
        updatedAt: dateStr(o.updatedAt, today()),
        related: (Array.isArray(o.related) ? o.related : []).filter((r): r is string => typeof r === 'string').slice(0, 6)
      }
    })
    .filter((p) => {
      if (!p.slug || !p.title || seen.has(p.slug)) return false
      seen.add(p.slug)
      return true
    })
    .slice(0, 60)

  return {
    theme: mergeTheme(i.theme),
    areas: d.areas.map((a) => {
      const o = obj(storedAreas.find((x) => obj(x).slug === a.slug))
      return {
        slug: a.slug,
        name: str(o.name, a.name, 60) || a.name,
        cardTitle: str(o.cardTitle, d.areas.find((x) => x.slug === a.slug)?.cardTitle ?? '', 120),
        imageId: imgId(o.imageId, null),
        cardDesc: str(o.cardDesc, d.areas.find((x) => x.slug === a.slug)?.cardDesc ?? '', 400),
        eta: str(o.eta, a.eta, 40),
        highlight: str(o.highlight, a.highlight, 200),
        intro: str(o.intro, a.intro, LIMIT.long),
        tip: str(o.tip, a.tip, LIMIT.long),
        places: Array.isArray(o.places) ? o.places.map((t) => str(t, '', 160)).filter(Boolean).slice(0, 8) : a.places
      }
    }),
    otherAreas: Array.isArray(i.otherAreas) ? i.otherAreas.map((t) => str(t, '', 60)).filter(Boolean).slice(0, 80) : d.otherAreas,
    areasPage: {
      title: str(obj(i.areasPage).title, d.areasPage.title, 160),
      image: imgId(obj(i.areasPage).image, null),
      intro: bodyStr(obj(i.areasPage).intro, d.areasPage.intro),
      listTitle: str(obj(i.areasPage).listTitle, d.areasPage.listTitle, 160),
      listLead: str(obj(i.areasPage).listLead, d.areasPage.listLead, LIMIT.long),
      otherTitle: str(obj(i.areasPage).otherTitle, d.areasPage.otherTitle, 160),
      otherLead: str(obj(i.areasPage).otherLead, d.areasPage.otherLead, LIMIT.long),
      otherNote: str(obj(i.areasPage).otherNote, d.areasPage.otherNote, LIMIT.long),
      bottom: bodyStr(obj(i.areasPage).bottom, d.areasPage.bottom)
    },
    posts,
    about: {
      title: str(about.title, d.about.title),
      lead: str(about.lead, d.about.lead, LIMIT.long),
      image1: imgId(about.image1, d.about.image1),
      image2: imgId(about.image2, d.about.image2),
      imageWide: imgId(about.imageWide, d.about.imageWide),
      storyTitle: str(about.storyTitle, d.about.storyTitle),
      storyBody: bodyStr(about.storyBody, d.about.storyBody),
      ctaLabel: str(about.ctaLabel, d.about.ctaLabel, 40),
      features: d.about.features.map((f, k) => {
        const o = obj((Array.isArray(about.features) ? about.features : [])[k])
        return { title: str(o.title, f.title, 60), desc: str(o.desc, f.desc, 160) }
      })
    },
    keywords: Object.fromEntries(KEYWORD_CATEGORIES.map((slug) => {
      const raw = obj(i.keywords)[slug]
      const list = Array.isArray(raw) ? raw.map((t) => str(t, '', 80)).filter(Boolean).slice(0, 100) : []
      // Danh sách trống = dùng bộ từ khoá mặc định
      return [slug, list.length ? list : d.keywords[slug]]
    })),
    contact: { intro: bodyStr(contact.intro, d.contact.intro) },
    shop: {
      ...pick(shop, d.shop, ['name', 'logoSub', 'topbarLeft', 'topbarMid', 'phone', 'zaloPhone', 'email', 'street', 'district', 'city', 'hoursDays', 'opens', 'closes']),
      messenger: str(shop.messenger, d.shop.messenger, 300),
      footerQuote: str(shop.footerQuote, d.shop.footerQuote, LIMIT.long),
      footerTitle: str(shop.footerTitle, d.shop.footerTitle, 40),
      footerCopyright: str(shop.footerCopyright, d.shop.footerCopyright, 200),
      footerSize: FOOTER_SIZES.includes(String(shop.footerSize)) ? String(shop.footerSize) : d.shop.footerSize,
      footerWeight: FOOTER_WEIGHTS.includes(String(shop.footerWeight)) ? String(shop.footerWeight) : d.shop.footerWeight,
      shippingFee: num(shop.shippingFee, d.shop.shippingFee),
      freeFrom: num(shop.freeFrom, d.shop.freeFrom)
    },
    branches: (Array.isArray(i.branches) ? i.branches : [])
      .map((b) => ({
        name: str(obj(b).name, '', 80),
        street: str(obj(b).street, ''),
        district: str(obj(b).district, ''),
        city: str(obj(b).city, ''),
        phone: str(obj(b).phone, '', 30)
      }))
      .filter((b) => b.street)
      .slice(0, 10),
    hero: {
      ...pick(hero, d.hero as unknown as Record<'kicker' | 'title' | 'highlight' | 'ctaLabel', string>, ['kicker', 'title', 'highlight', 'ctaLabel']),
      lead: str(hero.lead, d.hero.lead, LIMIT.long),
      imageId: imgId(hero.imageId, d.hero.imageId)
    },
    sections: {
      ...pick(sec, d.sections, Object.keys(d.sections) as (keyof SiteContent['sections'])[])
    },
    usps: d.usps.map((u, k) => ({ title: str(obj(usps[k]).title, u.title, 60), desc: str(obj(usps[k]).desc, u.desc, 160) }))
  }
}

/** Lỗi bắt buộc nhập (thông báo chung theo quy ước của web) */
export function validateContent(c: SiteContent): Record<string, string> {
  const errors: Record<string, string> = {}
  const need = 'Vui lòng điền đầy đủ thông tin'
  const required: [string, string][] = [
    ['shop.name', c.shop.name],
    ['shop.phone', c.shop.phone],
    ['shop.zaloPhone', c.shop.zaloPhone],
    ['hero.title', c.hero.title]
  ]
  for (const [k, v] of required) if (!v) errors[k] = need
  if (c.shop.phone && digits(c.shop.phone).length < 9) errors['shop.phone'] = 'Số điện thoại chưa đúng'
  if (c.shop.zaloPhone && digits(c.shop.zaloPhone).length < 9) errors['shop.zaloPhone'] = 'Số Zalo chưa đúng'
  if (c.shop.messenger && !/^https?:\/\/\S+$/i.test(c.shop.messenger)) errors['shop.messenger'] = 'Liên kết phải bắt đầu bằng https://'
  if (c.shop.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.shop.email)) errors['shop.email'] = 'Email chưa đúng'
  for (const k of ['opens', 'closes'] as const) if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(c.shop[k])) errors[`shop.${k}`] = 'Giờ theo dạng 07:00'
  c.branches.forEach((b, i) => {
    if (b.phone && digits(b.phone).length < 9) errors[`branches.${i}.phone`] = 'Số điện thoại chưa đúng'
  })
  return errors
}

const digits = (s: string) => s.replace(/\D/g, '')
/** 0919 518 298 -> +84919518298 */
export const toE164 = (phone: string) => {
  const d = digits(phone)
  return d.startsWith('84') ? `+${d}` : d.startsWith('0') ? `+84${d.slice(1)}` : `+${d}`
}

/** Thông tin shop dùng toàn site (cùng dạng với `site`), ghép từ nội dung đã chỉnh */
export function siteFrom(c: SiteContent): Site {
  return {
    ...site,
    name: c.shop.name,
    description: site.description.split(site.name).join(c.shop.name),
    phone: c.shop.phone,
    phoneE164: toE164(c.shop.phone),
    zalo: `https://zalo.me/${digits(c.shop.zaloPhone)}`,
    zaloPhone: c.shop.zaloPhone,
    messenger: c.shop.messenger,
    email: c.shop.email,
    address: { ...site.address, street: c.shop.street, district: c.shop.district, city: c.shop.city, region: c.shop.city },
    branches: c.branches,
    openingHours: { days: c.shop.hoursDays, opens: c.shop.opens, closes: c.shop.closes },
    shipping: { fee: c.shop.shippingFee, freeFrom: c.shop.freeFrom }
  }
}

/** Ảnh tải lên trong trang quản trị */
export const uploadedImage = (id: number, w = 900) => `/anh/${id}.webp?w=${w}`
