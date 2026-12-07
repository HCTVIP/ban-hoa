import { adminPassword, checkPassword, cookieHeader, SESSION_MAX_AGE, sessionValue } from '@/lib/auth'
import { clean, clientIp, rateLimited } from '@/lib/validate'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  if (rateLimited(`login:${clientIp(req)}`, 5, 5 * 60_000)) {
    return Response.json({ error: 'Sai mật khẩu quá nhiều lần, vui lòng thử lại sau 5 phút.' }, { status: 429 })
  }
  if (!adminPassword()) return Response.json({ error: 'Chưa cấu hình biến PASSWORD trên máy chủ' }, { status: 503 })
  let body: Record<string, unknown> = {}
  try {
    body = await req.json()
  } catch {}
  const password = clean(body.password, 200)
  if (!password) return Response.json({ error: 'Vui lòng điền đầy đủ thông tin', errors: { password: 'Vui lòng điền đầy đủ thông tin' } }, { status: 422 })
  if (!checkPassword(password)) return Response.json({ error: 'Mật khẩu không đúng' }, { status: 401 })
  return Response.json({ ok: true }, { headers: { 'Set-Cookie': cookieHeader(sessionValue(), SESSION_MAX_AGE) } })
}
