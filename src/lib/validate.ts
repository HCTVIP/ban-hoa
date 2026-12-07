export const clean = (v: unknown, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export const normalizePhone = (v: string) => v.replace(/[\s.\-()]/g, '')

export const isVnPhone = (v: string) => /^(0|\+84)(3|5|7|8|9)\d{8}$/.test(normalizePhone(v))

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

export const isIsoDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v))

/** Ngày hôm nay theo giờ Việt Nam (YYYY-MM-DD) */
export const todayVn = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date())

/** Giới hạn tần suất đơn giản trong bộ nhớ (theo IP) */
const hits = new Map<string, number[]>()
export function rateLimited(key: string, max = 8, windowMs = 60_000) {
  const now = Date.now()
  const list = (hits.get(key) || []).filter((t) => now - t < windowMs)
  list.push(now)
  hits.set(key, list)
  if (hits.size > 5000) hits.clear()
  return list.length > max
}

export const clientIp = (req: Request) =>
  req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'unknown'
