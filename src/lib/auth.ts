import { createHmac, timingSafeEqual } from 'crypto'

export const ADMIN_COOKIE = 'bh_admin'
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7

const safeEqual = (x: string, y: string) => {
  const a = Buffer.from(x)
  const b = Buffer.from(y)
  return a.length === b.length && timingSafeEqual(a, b)
}

/** Mật khẩu đăng nhập /quan-tri: biến PASSWORD; chưa đặt thì dùng ADMIN_TOKEN */
export const adminPassword = () => process.env.PASSWORD || process.env.ADMIN_TOKEN || ''

/** Giá trị cookie phiên: HMAC theo ADMIN_TOKEN + PASSWORD, đổi một trong hai là mọi phiên cũ mất hiệu lực */
export function sessionValue() {
  const password = adminPassword()
  if (!password) return ''
  const key = `${process.env.ADMIN_TOKEN || ''}|${password}`
  return createHmac('sha256', key).update('ban-hoa-admin-session').digest('hex')
}

export function checkPassword(given: string) {
  const password = adminPassword()
  return Boolean(password && given) && safeEqual(password, given)
}

const readCookie = (req: Request, name: string) =>
  (req.headers.get('cookie') || '')
    .split(';')
    .map((s) => s.trim().split('='))
    .find(([k]) => k === name)?.[1] || ''

/** Admin khi có cookie phiên hợp lệ hoặc header Authorization: Bearer <ADMIN_TOKEN> (dùng cho script/API) */
export function isAdmin(req: Request) {
  const session = sessionValue()
  if (!session) return false
  const cookie = readCookie(req, ADMIN_COOKIE)
  if (cookie && safeEqual(cookie, session)) return true
  const token = process.env.ADMIN_TOKEN
  const bearer = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '')
  return Boolean(token && bearer) && safeEqual(token!, bearer)
}

export const cookieHeader = (value: string, maxAge: number) =>
  `${ADMIN_COOKIE}=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`

export const unauthorized = () => Response.json({ error: 'Phiên đăng nhập đã hết, vui lòng đăng nhập lại' }, { status: 401 })
