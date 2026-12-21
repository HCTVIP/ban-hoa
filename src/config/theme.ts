/**
 * Giao diện chỉnh được trong trang quản trị (tab "Giao diện"): màu, font, bo góc, hình nền.
 * Lưu chung trong nội dung site (settings.site_content → theme); mặc định = giao diện hiện có.
 */
export type FontKey = 'be-vietnam' | 'inter' | 'montserrat' | 'lora' | 'playfair'
export type RadiusKey = 'sharp' | 'normal' | 'round'

export interface Theme {
  /** Màu chủ đạo: nút chính, giá, điểm nhấn */
  brand: string
  /** Màu chữ, đầu trang, chân trang */
  navy: string
  /** Màu chữ nội dung, đường viền */
  text: string
  /** Màu các tiêu đề (H1–H3) */
  heading: string
  /** Màu dòng tiêu đề lớn đầu trang chủ */
  heroTitle: string
  /** Màu chữ menu và tên shop ở đầu trang */
  nav: string
  /** Màu chữ thanh trên cùng */
  topbar: string
  /** Màu chữ chân trang */
  footer: string
  /** Màu nền thanh trên cùng */
  topbarBg: string
  /** Màu nền chân trang */
  footerBg: string
  /** Màu chữ dải chạy ngang (tên các danh mục) */
  ticker: string
  /** Màu chữ dải kêu gọi "Đặt hoa hôm nay…" */
  cta: string
  /** Màu chữ phụ: mô tả nhỏ, chú thích, đường dẫn */
  muted: string
  /** Màu nhãn nhỏ in hoa phía trên tiêu đề */
  eyebrow: string
  /** Màu chữ trên nút chính */
  buttonText: string
  /** Màu nút phụ (Giỏ hàng, Thêm) */
  teal: string
  /** Màu dải kêu gọi + điểm nhấn nhỏ */
  yellow: string
  /** Màu nền trang */
  paper: string
  font: FontKey
  radius: RadiusKey
  /** Ảnh nền trang (id trong bảng images); null = không dùng */
  bgImageId: number | null
  /** Độ phủ màu nền lên ảnh nền (40–95 %) để chữ luôn dễ đọc */
  bgVeil: number
}

export const FONTS: Record<FontKey, { label: string; css: string; note: string }> = {
  'be-vietnam': { label: 'Be Vietnam Pro', css: "'Be Vietnam Pro'", note: 'Hiện đại, gọn (mặc định)' },
  inter: { label: 'Inter', css: "'Inter Variable'", note: 'Trung tính, dễ đọc' },
  montserrat: { label: 'Montserrat', css: "'Montserrat Variable'", note: 'Rộng, nổi bật' },
  lora: { label: 'Lora', css: "'Lora Variable'", note: 'Có chân, mềm mại' },
  playfair: { label: 'Playfair Display', css: "'Playfair Display Variable'", note: 'Có chân, sang trọng' }
}

export const RADII: Record<RadiusKey, { label: string; xs: string; sm: string; lg: string; xl: string }> = {
  sharp: { label: 'Vuông vắn', xs: '2px', sm: '2px', lg: '4px', xl: '6px' },
  normal: { label: 'Bo vừa', xs: '8px', sm: '12px', lg: '20px', xl: '28px' },
  round: { label: 'Bo tròn', xs: '14px', sm: '22px', lg: '32px', xl: '44px' }
}

export const defaultTheme: Theme = {
  brand: '#c8432b',
  navy: '#2a1b1f',
  text: '#2a1b1f',
  heading: '#2a1b1f',
  heroTitle: '#111111',
  nav: '#4a3d41',
  topbar: '#f6eee1',
  footer: '#f6eee1',
  topbarBg: '#2a1b1f',
  footerBg: '#2a1b1f',
  ticker: '#f6eee1',
  cta: '#2a1b1f',
  muted: '#756b6d',
  eyebrow: '#2a1b1f',
  buttonText: '#ffffff',
  teal: '#55704f',
  yellow: '#f0c75e',
  paper: '#f6eee1',
  font: 'be-vietnam',
  radius: 'normal',
  bgImageId: null,
  bgVeil: 88
}

/** Bộ màu dựng sẵn để chọn nhanh */
export const THEME_PRESETS: {
  name: string
  colors: Pick<Theme, 'brand' | 'navy' | 'teal' | 'yellow' | 'paper'>
  /** Bộ dựng sẵn có thể kèm font / bo góc */
  font?: FontKey
  radius?: RadiusKey
}[] = [
  { name: 'Tạp chí hoa đồng nội (mặc định)', colors: { brand: '#c8432b', navy: '#2a1b1f', teal: '#55704f', yellow: '#f0c75e', paper: '#f6eee1' }, font: 'be-vietnam', radius: 'normal' },
  { name: 'Hồng phấn', colors: { brand: '#e0507a', navy: '#3a1f33', teal: '#c9809b', yellow: '#f6c85f', paper: '#fffafb' } },
  { name: 'Xanh lá tươi', colors: { brand: '#2f9e5f', navy: '#14322a', teal: '#3aa6a0', yellow: '#f2c94c', paper: '#fbfefb' } },
  { name: 'Tím lavender', colors: { brand: '#8b5cf6', navy: '#25193f', teal: '#b08bd8', yellow: '#f5d56b', paper: '#fcfaff' } },
  { name: 'Đỏ rượu vang', colors: { brand: '#b3263f', navy: '#2a1218', teal: '#d27a5c', yellow: '#e9b949', paper: '#fffbf9' } },
  { name: 'Ban Mai cũ (cam – xanh)', colors: { brand: '#ff7a22', navy: '#132742', teal: '#2fb5d2', yellow: '#f5d326', paper: '#ffffff' } },
  { name: 'Hồng sen', colors: { brand: '#d6457f', navy: '#4a1730', teal: '#e08aa9', yellow: '#f9d36a', paper: '#fff4f8' }, radius: 'round' },
  { name: 'Hồng khói tối giản', colors: { brand: '#b4577a', navy: '#2f2430', teal: '#8e9aaf', yellow: '#e7c27d', paper: '#f7f1f3' }, font: 'inter', radius: 'round' },
  { name: 'Đào cam ấm', colors: { brand: '#e8653a', navy: '#3b2118', teal: '#7a9e7e', yellow: '#f7c873', paper: '#fff6ef' } },
  { name: 'Vàng nắng', colors: { brand: '#b56d00', navy: '#3a2a05', teal: '#7b8f3f', yellow: '#ffd23f', paper: '#fffbec' } },
  { name: 'Xanh mint tươi mát', colors: { brand: '#1f9d8a', navy: '#12332e', teal: '#7fbf9d', yellow: '#f1d06b', paper: '#f3fbf8' } },
  { name: 'Xanh biển', colors: { brand: '#0f7fb5', navy: '#0d2b45', teal: '#2bb3a3', yellow: '#f4c95d', paper: '#f4fafd' }, font: 'montserrat' },
  { name: 'Xanh rêu – đất', colors: { brand: '#5b7c3a', navy: '#232b1a', teal: '#8c6a4a', yellow: '#e0b84c', paper: '#f6f3e8' }, font: 'lora' },
  { name: 'Tím mận', colors: { brand: '#7b2d8e', navy: '#2a1030', teal: '#b565c4', yellow: '#f2c14e', paper: '#faf3fb' } },
  { name: 'Đỏ Tết', colors: { brand: '#c8102e', navy: '#4a0a12', teal: '#d9a441', yellow: '#ffd24d', paper: '#fff4e6' }, font: 'playfair' },
  { name: 'Đen – vàng sang trọng', colors: { brand: '#b8862b', navy: '#14110f', teal: '#8a6d3b', yellow: '#e6c35c', paper: '#faf7f0' }, font: 'playfair', radius: 'sharp' },
  { name: 'Trắng – đen tối giản', colors: { brand: '#111111', navy: '#111111', teal: '#666666', yellow: '#f0c75e', paper: '#ffffff' }, font: 'inter', radius: 'sharp' }
]

/**
 * Giá trị áp khi chọn một bộ màu: ngoài 5 màu chính còn đổi đồng bộ chữ, thanh trên cùng, chân trang, dải chạy,
 * dải kêu gọi... để cả web đổi theo (không còn màu cũ lẫn vào).
 */
export function presetPatch(p: (typeof THEME_PRESETS)[number]): Partial<Theme> {
  const { brand, navy, teal, yellow, paper } = p.colors
  return {
    brand, navy, teal, yellow, paper,
    text: navy,
    heading: navy,
    heroTitle: navy,
    nav: mix(navy, paper, 0.18),
    muted: mix(navy, '#ffffff', 0.4),
    eyebrow: navy,
    buttonText: '#ffffff',
    topbarBg: navy,
    footerBg: navy,
    topbar: paper,
    footer: paper,
    ticker: paper,
    cta: navy,
    ...(p.font ? { font: p.font } : {}),
    ...(p.radius ? { radius: p.radius } : {})
  }
}

const HEX = /^#[0-9a-f]{6}$/i

/** Gộp dữ liệu lưu (có thể thiếu/sai kiểu) với mặc định – luôn trả về giao diện hợp lệ */
export function mergeTheme(input: unknown): Theme {
  const i = (input && typeof input === 'object' && !Array.isArray(input) ? input : {}) as Record<string, unknown>
  const d = defaultTheme
  const color = (v: unknown, f: string) => (typeof v === 'string' && HEX.test(v.trim()) ? v.trim().toLowerCase() : f)
  const veil = typeof i.bgVeil === 'number' && Number.isFinite(i.bgVeil) ? Math.min(95, Math.max(40, Math.round(i.bgVeil))) : d.bgVeil
  return {
    brand: color(i.brand, d.brand),
    navy: color(i.navy, d.navy),
    // Bản lưu cũ chưa có màu chữ riêng: chữ từng dùng chung màu navy
    text: color(i.text, color(i.navy, d.navy)),
    heading: color(i.heading, color(i.navy, d.navy)),
    heroTitle: color(i.heroTitle, d.heroTitle),
    nav: color(i.nav, d.nav),
    topbar: color(i.topbar, d.topbar),
    footer: color(i.footer, d.footer),
    // Bản lưu cũ: thanh trên và chân trang từng dùng chung màu navy
    topbarBg: color(i.topbarBg, color(i.navy, d.navy)),
    footerBg: color(i.footerBg, color(i.navy, d.navy)),
    ticker: color(i.ticker, d.ticker),
    cta: color(i.cta, color(i.navy, d.navy)),
    // Bản lưu cũ chưa có màu chữ phụ / nhãn: giữ cách tính cũ theo màu chữ
    muted: color(i.muted, mix(color(i.text, color(i.navy, d.navy)), '#ffffff', 0.35)),
    eyebrow: color(i.eyebrow, color(i.text, color(i.navy, d.navy))),
    buttonText: color(i.buttonText, d.buttonText),
    teal: color(i.teal, d.teal),
    yellow: color(i.yellow, d.yellow),
    paper: color(i.paper, d.paper),
    font: typeof i.font === 'string' && i.font in FONTS ? (i.font as FontKey) : d.font,
    radius: typeof i.radius === 'string' && i.radius in RADII ? (i.radius as RadiusKey) : d.radius,
    bgImageId: typeof i.bgImageId === 'number' && Number.isInteger(i.bgImageId) && i.bgImageId > 0 ? i.bgImageId : null,
    bgVeil: veil
  }
}

// ---------- Tính màu phụ từ màu chủ đạo ----------

const rgb = (hex: string): [number, number, number] => [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16)) as [number, number, number]
const toHex = (c: number[]) => '#' + c.map((x) => Math.round(Math.min(255, Math.max(0, x))).toString(16).padStart(2, '0')).join('')
/** Trộn `a` với `b`: t=0 → a, t=1 → b */
const mix = (a: string, b: string, t: number) => {
  const x = rgb(a)
  const y = rgb(b)
  return toHex(x.map((v, k) => v + (y[k] - v) * t))
}
const rgba = (hex: string, a: number) => `rgba(${rgb(hex).join(', ')}, ${a})`

/** Biến CSS ghi đè lên :root (đặt làm style của thẻ <html>) */
export function themeVars(t: Theme): Record<string, string> {
  const vars: Record<string, string> = {
    '--brand': t.brand,
    '--brand-dark': mix(t.brand, '#000000', 0.15),
    '--brand-soft': mix(t.brand, '#ffffff', 0.92),
    '--brand-tint': mix(t.brand, '#ffffff', 0.78),
    '--paper-2': mix(t.paper, t.brand, 0.07),
    '--navy': t.navy,
    '--navy-2': mix(t.navy, '#ffffff', 0.28),
    '--heading': t.heading,
    '--hero-title': t.heroTitle,
    '--nav-text': t.nav,
    '--topbar-text': t.topbar,
    '--footer-text': t.footer,
    '--topbar-bg': t.topbarBg,
    '--footer-bg': t.footerBg,
    '--ticker-text': t.ticker,
    '--cta-text': t.cta,
    '--eyebrow-text': t.eyebrow,
    '--btn-text': t.buttonText,
    '--ink': t.text,
    '--ink-2': mix(t.text, '#ffffff', 0.28),
    '--muted': t.muted,
    '--teal': t.teal,
    '--teal-dark': mix(t.teal, '#000000', 0.18),
    '--yellow': t.yellow,
    '--paper': t.paper,
    '--line': rgba(t.text, 0.1),
    '--line-strong': rgba(t.text, 0.22),
    '--radius': RADII[t.radius].sm,
    '--radius-sm': RADII[t.radius].xs,
    '--radius-lg': RADII[t.radius].lg,
    '--radius-xl': RADII[t.radius].xl,
    '--sans': `${FONTS[t.font].css}, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`
  }
  if (t.bgImageId) {
    const veil = rgba(t.paper, t.bgVeil / 100)
    vars['--bg-image'] = `linear-gradient(${veil}, ${veil}), url(/anh/${t.bgImageId}-nen.webp?w=1920&fit=inside)`
  }
  return vars
}

/** Chỉ ghi đè khi khác mặc định (trang mặc định không thêm gì vào HTML) */
export function themeStyle(t: Theme): Record<string, string> | undefined {
  return JSON.stringify(t) === JSON.stringify(defaultTheme) ? undefined : themeVars(t)
}
