import { timingSafeEqual } from 'crypto'

/** Kiểm tra header Authorization: Bearer <ADMIN_TOKEN> */
export function isAdmin(req: Request) {
  const token = process.env.ADMIN_TOKEN
  const given = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '')
  if (!token || !given) return false
  const a = Buffer.from(token)
  const b = Buffer.from(given)
  return a.length === b.length && timingSafeEqual(a, b)
}
