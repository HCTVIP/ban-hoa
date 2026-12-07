import { createHmac, timingSafeEqual } from 'crypto'

export const ADMIN_COOKIE = 'bh_admin'
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7

const safeEqual = (x: string, y: string) => {
  const a = Buffer.from(x)
  const b = Buffer.from(y)
  return a.length === b.length && timingSafeEqual(a, b)
}

/** Giá trị cookie phiên: HMAC của ADMIN_TOKEN, đổi mật khẩu là mọi phiên cũ mất hiệu lực */
export function sessionValue() {
  const token = process.env.ADMIN_TOKEN
  return token ? createHmac('sha256', token).update('ban-hoa-admin-session').digest('hex') : ''
}

export function checkPassword(given: string) {
  const token = process.env.ADMIN_TOKEN
  return Boolean(token && given) && safeEqual(token!, given)
}

const readCookie = (req: Request, name: string) =>
  (req.headers.get('cookie') || '')
    .split(';')
    .map((s) => s.trim().split('='))
    .find(([k]) => k === name)?.[1] || ''

/** Admin khi có cookie phiên hợp lệ hoặc header Authorization: Bearer <ADMIN_TOKEN> */
export function isAdmin(req: Request) {
  const session = sessionValue()
  if (!session) return false
  const cookie = readCookie(req, ADMIN_COOKIE)
  if (cookie && safeEqual(cookie, session)) return true
  const bearer = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '')
  return checkPassword(bearer)
}

export const cookieHeader = (value: string, maxAge: number) =>
  `${ADMIN_COOKIE}=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`

export const unauthorized = () => Response.json({ error: 'Phiên đăng nhập đã hết, vui lòng đăng nhập lại' }, { status: 401 })
