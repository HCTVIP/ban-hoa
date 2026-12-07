import { insertContact } from '@/lib/db'
import { clean, clientIp, isVnPhone, normalizePhone, rateLimited } from '@/lib/validate'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  if (rateLimited(`contact:${clientIp(req)}`, 5)) {
    return Response.json({ error: 'Bạn thao tác quá nhanh, vui lòng thử lại sau 1 phút.' }, { status: 429 })
  }
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: 'Dữ liệu không hợp lệ' }, { status: 400 })
  }
  if (clean(body.website)) return Response.json({ ok: true })

  const name = clean(body.name, 80)
  const phone = normalizePhone(clean(body.phone, 20))
  const message = clean(body.message, 1000)
  const errors: Record<string, string> = {}
  if (!name) errors.name = 'Vui lòng điền đầy đủ thông tin'
  if (!phone) errors.phone = 'Vui lòng điền đầy đủ thông tin'
  else if (!isVnPhone(phone)) errors.phone = 'Số điện thoại không hợp lệ'
  if (!message) errors.message = 'Vui lòng điền đầy đủ thông tin'
  if (Object.keys(errors).length) return Response.json({ error: 'Thông tin chưa hợp lệ', errors }, { status: 422 })

  try {
    await insertContact({ name, phone, message })
  } catch (e) {
    console.error('insertContact failed', e)
    return Response.json({ error: 'Không gửi được, vui lòng thử lại' }, { status: 500 })
  }
  return Response.json({ ok: true }, { status: 201 })
}
