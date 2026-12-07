import { randomBytes, timingSafeEqual } from 'crypto'
import { getProduct } from '@/data/products'
import { site } from '@/config/site'
import { insertOrder, listOrders } from '@/lib/db'
import { clean, clientIp, isEmail, isIsoDate, isVnPhone, normalizePhone, rateLimited, todayVn } from '@/lib/validate'

export const dynamic = 'force-dynamic'

const TIME_SLOTS = ['07:00-09:00', '09:00-11:00', '11:00-13:00', '13:00-15:00', '15:00-17:00', '17:00-19:00', '19:00-21:00']

const orderCode = () => {
  const d = todayVn().slice(2).replace(/-/g, '')
  return `BH${d}${randomBytes(3).toString('hex').toUpperCase()}`
}

export async function POST(req: Request) {
  if (rateLimited(`order:${clientIp(req)}`, 5)) {
    return Response.json({ error: 'Bạn thao tác quá nhanh, vui lòng thử lại sau 1 phút.' }, { status: 429 })
  }

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: 'Dữ liệu không hợp lệ' }, { status: 400 })
  }

  // Honeypot chống spam bot
  if (clean(body.website)) return Response.json({ code: 'OK' })

  const c = (body.customer || {}) as Record<string, unknown>
  const customer = {
    name: clean(c.name, 80),
    phone: normalizePhone(clean(c.phone, 20)),
    email: clean(c.email, 120),
    recipientName: clean(c.recipientName, 80),
    recipientPhone: normalizePhone(clean(c.recipientPhone, 20)),
    address: clean(c.address, 250),
    district: clean(c.district, 60),
    deliveryDate: clean(c.deliveryDate, 10),
    deliveryTime: clean(c.deliveryTime, 20),
    cardMessage: clean(c.cardMessage, 500),
    note: clean(c.note, 500)
  }

  const errors: Record<string, string> = {}
  const required = 'Vui lòng điền đầy đủ thông tin'
  if (!customer.name) errors.name = required
  if (!customer.phone) errors.phone = required
  else if (!isVnPhone(customer.phone)) errors.phone = 'Số điện thoại không hợp lệ'
  if (customer.email && !isEmail(customer.email)) errors.email = 'Email không hợp lệ'
  if (!customer.recipientName) errors.recipientName = required
  if (!customer.recipientPhone) errors.recipientPhone = required
  else if (!isVnPhone(customer.recipientPhone)) errors.recipientPhone = 'Số điện thoại không hợp lệ'
  if (!customer.address) errors.address = required
  if (!customer.district) errors.district = required
  if (!customer.deliveryDate) errors.deliveryDate = required
  else if (!isIsoDate(customer.deliveryDate) || customer.deliveryDate < todayVn()) errors.deliveryDate = 'Ngày giao không hợp lệ'
  if (!TIME_SLOTS.includes(customer.deliveryTime)) errors.deliveryTime = required

  const rawItems = Array.isArray(body.items) ? body.items.slice(0, 30) : []
  const items = rawItems
    .map((it) => {
      const r = it as Record<string, unknown>
      const p = getProduct(clean(r.slug, 120))
      const qty = Math.min(20, Math.max(1, Math.floor(Number(r.qty) || 0)))
      return p ? { slug: p.slug, name: p.name, price: p.price, qty } : null
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)

  if (!items.length) errors.items = 'Giỏ hàng trống'
  if (Object.keys(errors).length) return Response.json({ error: 'Thông tin chưa hợp lệ', errors }, { status: 422 })

  // Giá luôn tính lại ở server, không tin giá client gửi lên
  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0)
  const shipping_fee = subtotal >= site.shipping.freeFrom ? 0 : site.shipping.fee
  const code = orderCode()

  try {
    await insertOrder({ code, customer, items, subtotal, shipping_fee, total: subtotal + shipping_fee })
  } catch (e) {
    console.error('insertOrder failed', e)
    return Response.json({ error: `Không lưu được đơn hàng, vui lòng gọi ${site.phone}` }, { status: 500 })
  }

  return Response.json({ code, total: subtotal + shipping_fee }, { status: 201 })
}

function authorized(req: Request) {
  const token = process.env.ADMIN_TOKEN
  const given = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '')
  if (!token || !given) return false
  const a = Buffer.from(token)
  const b = Buffer.from(given)
  return a.length === b.length && timingSafeEqual(a, b)
}

export async function GET(req: Request) {
  if (!authorized(req)) return Response.json({ error: 'Unauthorized' }, { status: 401 })
  return Response.json({ orders: await listOrders() })
}
