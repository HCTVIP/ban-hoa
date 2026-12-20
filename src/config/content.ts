import { formatPrice, site, type Branch, type Site } from './site'
import { defaultTheme, mergeTheme, type Theme } from './theme'

/**
 * Nội dung trang chủ + thông tin shop chỉnh được trong trang quản trị (tab "Nội dung trang chủ").
 * Giá trị mặc định = nội dung đang có trong code; khi lưu, bản chỉnh sửa được ghi vào DB (settings.site_content).
 */
export interface SiteContent {
  shop: {
    name: string
    logoSub: string
    phone: string
    zaloPhone: string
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
  }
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
    facts: { value: string; label: string }[]
  }
  sections: {
    catsEyebrow: string
    catsTitle: string
    featuredEyebrow: string
    featuredTitle: string
    uspEyebrow: string
    uspTitle: string
    areasEyebrow: string
    areasTitle: string
    blogEyebrow: string
    blogTitle: string
    faqEyebrow: string
    faqTitle: string
    faqNote: string
  }
  /** 6 ô "Lời hứa của tiệm" (biểu tượng cố định theo thứ tự) */
  usps: { title: string; desc: string }[]
  story: { eyebrow: string; title: string; quote: string; body1: string; body2: string; imageId: number | null }
  faqs: { q: string; a: string }[]
  /** Màu, font, bo góc, hình nền (tab "Giao diện") */
  theme: Theme
}

export const defaultContent: SiteContent = {
  theme: defaultTheme,
  shop: {
    name: site.name,
    logoSub: `Atelier hoa tươi · từ ${site.foundingYear}`,
    phone: site.phone,
    zaloPhone: site.zaloPhone,
    email: site.email,
    street: site.address.street,
    district: site.address.district,
    city: site.address.city,
    hoursDays: site.openingHours.days,
    opens: site.openingHours.opens,
    closes: site.openingHours.closes,
    shippingFee: site.shipping.fee,
    freeFrom: site.shipping.freeFrom,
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
    facts: [
      { value: 'Trong ngày', label: 'giao tận nơi' },
      { value: formatPrice(site.shipping.freeFrom).replace(/\.000₫$/, 'k'), label: 'miễn phí giao từ' },
      { value: 'Ảnh thật', label: 'gửi trước khi giao' }
    ]
  },
  sections: {
    catsEyebrow: 'Chọn theo dịp',
    catsTitle: 'Hoa tươi & quà tặng',
    featuredEyebrow: 'Bộ sưu tập',
    featuredTitle: 'Mẫu hoa nổi bật',
    uspEyebrow: 'Lời hứa của tiệm',
    uspTitle: `Vì sao nên đặt hoa tại ${site.name}?`,
    areasEyebrow: 'Khu vực giao',
    areasTitle: `Giao hoa tận nơi tại ${site.city}`,
    blogEyebrow: 'Cẩm nang',
    blogTitle: 'Mẹo chọn & giữ hoa tươi',
    faqEyebrow: 'Hỏi đáp',
    faqTitle: 'Câu hỏi thường gặp',
    faqNote: 'Chưa thấy câu trả lời? Gọi tiệm, trả lời ngay trong giờ mở cửa:'
  },
  usps: [
    { title: 'Giao nhanh, đúng giờ', desc: 'Giao trong ngày, hẹn khung giờ chính xác theo yêu cầu.' },
    { title: `Miễn phí giao từ ${formatPrice(site.shipping.freeFrom)}`, desc: `Đơn nhỏ hơn phí ${formatPrice(site.shipping.fee)} quanh Hà Lam.` },
    { title: 'Tặng thiệp & băng rôn', desc: 'Viết thiệp tay, in băng rôn kệ hoa miễn phí.' },
    { title: 'Gửi ảnh thực tế', desc: 'Chụp ảnh hoa trước khi giao để bạn duyệt.' },
    { title: 'Hoa tươi mỗi ngày', desc: 'Hoa nhập mới mỗi sáng, cắm thủ công.' },
    { title: 'Thanh toán linh hoạt', desc: 'Tiền mặt khi nhận hoặc chuyển khoản.' }
  ],
  story: {
    eyebrow: 'Về tiệm',
    title: `Vì sao chọn ${site.name}?`,
    quote: 'Hoa được nhập mới mỗi sáng và cắm thủ công theo từng đơn — không cắm sẵn, không để qua đêm.',
    body1: `Chúng tôi là tiệm hoa tươi tại ${site.address.district}, ${site.address.city}, chuyên cắm hoa theo yêu cầu cho mọi dịp: sinh nhật, kỷ niệm, khai trương, đám cưới, chia buồn.`,
    body2: `Shop giao hoa tận nơi tại ${site.areaServed.join(', ')}. Mỗi đơn hàng đều được chụp ảnh gửi bạn trước khi giao và kèm thiệp viết tay miễn phí.`,
    imageId: null
  },
  faqs: [
    { q: 'Shop giao hoa trong bao lâu?', a: `Khu vực Hà Lam giao trong khoảng 1–2 giờ, các xã xa hơn giao trong ngày kể từ khi xác nhận đơn, từ ${site.openingHours.opens} đến ${site.openingHours.closes} hằng ngày.` },
    { q: 'Phí giao hoa là bao nhiêu?', a: `Miễn phí giao cho đơn từ ${formatPrice(site.shipping.freeFrom)}; đơn nhỏ hơn phí ${formatPrice(site.shipping.fee)} quanh Hà Lam; nơi xa shop báo phí khi xác nhận.` },
    { q: 'Thanh toán bằng cách nào?', a: 'Bạn có thể thanh toán khi nhận hàng (COD) hoặc chuyển khoản. Shop gọi xác nhận đơn trước khi cắm hoa.' },
    { q: 'Hoa giao có giống ảnh không?', a: 'Shop cắm theo mẫu, hoa có thể thay thế loại tương đương cùng tông màu khi hết mùa và sẽ báo trước cho bạn.' },
    { q: 'Có gửi ảnh hoa trước khi giao không?', a: 'Có. Shop gửi ảnh thực tế qua Zalo trước khi giao để bạn kiểm tra.' }
  ]
}

// ---------- Kiểm tra & chuẩn hoá dữ liệu nhập ----------

const LIMIT = { short: 120, long: 600 }
const str = (v: unknown, fallback: string, max = LIMIT.short) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : fallback)
const num = (v: unknown, fallback: number) => {
  const n = typeof v === 'number' ? v : Number(String(v ?? '').replace(/[^\d]/g, ''))
  return Number.isFinite(n) && n >= 0 && n <= 100_000_000 ? Math.round(n) : fallback
}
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
  const story = obj(i.story)
  const pick = <K extends string>(src: Record<string, unknown>, def: Record<K, string>, keys: K[], max?: number) =>
    Object.fromEntries(keys.map((k) => [k, str(src[k], def[k], max)])) as Record<K, string>

  const facts = Array.isArray(hero.facts) ? hero.facts : []
  const usps = Array.isArray(i.usps) ? i.usps : []
  const faqs = Array.isArray(i.faqs) ? i.faqs : null

  return {
    theme: mergeTheme(i.theme),
    shop: {
      ...pick(shop, d.shop, ['name', 'logoSub', 'phone', 'zaloPhone', 'email', 'street', 'district', 'city', 'hoursDays', 'opens', 'closes']),
      footerQuote: str(shop.footerQuote, d.shop.footerQuote, LIMIT.long),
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
      imageId: imgId(hero.imageId, d.hero.imageId),
      facts: d.hero.facts.map((f, k) => ({ value: str(obj(facts[k]).value, f.value, 30), label: str(obj(facts[k]).label, f.label, 40) }))
    },
    sections: {
      ...pick(sec, d.sections, Object.keys(d.sections) as (keyof SiteContent['sections'])[]),
      faqNote: str(sec.faqNote, d.sections.faqNote, LIMIT.long)
    },
    usps: d.usps.map((u, k) => ({ title: str(obj(usps[k]).title, u.title, 60), desc: str(obj(usps[k]).desc, u.desc, 160) })),
    story: {
      eyebrow: str(story.eyebrow, d.story.eyebrow),
      title: str(story.title, d.story.title),
      quote: str(story.quote, d.story.quote, LIMIT.long),
      body1: str(story.body1, d.story.body1, LIMIT.long),
      body2: str(story.body2, d.story.body2, LIMIT.long),
      imageId: imgId(story.imageId, d.story.imageId)
    },
    faqs: faqs
      ? faqs
          .map((f) => ({ q: str(obj(f).q, '', 200), a: str(obj(f).a, '', LIMIT.long) }))
          .filter((f) => f.q && f.a)
          .slice(0, 12)
      : d.faqs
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
    ['shop.street', c.shop.street],
    ['shop.city', c.shop.city],
    ['hero.title', c.hero.title]
  ]
  for (const [k, v] of required) if (!v) errors[k] = need
  if (c.shop.phone && digits(c.shop.phone).length < 9) errors['shop.phone'] = 'Số điện thoại chưa đúng'
  if (c.shop.zaloPhone && digits(c.shop.zaloPhone).length < 9) errors['shop.zaloPhone'] = 'Số Zalo chưa đúng'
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
    email: c.shop.email,
    address: { ...site.address, street: c.shop.street, district: c.shop.district, city: c.shop.city, region: c.shop.city },
    branches: c.branches,
    openingHours: { days: c.shop.hoursDays, opens: c.shop.opens, closes: c.shop.closes },
    shipping: { fee: c.shop.shippingFee, freeFrom: c.shop.freeFrom }
  }
}

/** Ảnh tải lên trong trang quản trị */
export const uploadedImage = (id: number, w = 900) => `/anh/${id}.webp?w=${w}`
