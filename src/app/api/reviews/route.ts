import { getProduct } from '@/lib/catalog'
import { isAdmin } from '@/lib/auth'
import { allReviews, approvedReviews, insertReview } from '@/lib/db'
import { clean, clientIp, rateLimited } from '@/lib/validate'

export const dynamic = 'force-dynamic'

/** GET ?product=<slug>: đánh giá đã duyệt. GET ?all=1 (admin): tất cả, kể cả chờ duyệt */
export async function GET(req: Request) {
  const url = new URL(req.url)
  if (url.searchParams.get('all')) {
    if (!isAdmin(req)) return Response.json({ error: 'Unauthorized' }, { status: 401 })
    return Response.json({ reviews: await allReviews() })
  }
  const product = url.searchParams.get('product') || undefined
  return Response.json({ reviews: await approvedReviews(product) })
}

/** Khách gửi đánh giá – lưu ở trạng thái chờ duyệt */
export async function POST(req: Request) {
  if (rateLimited(`review:${clientIp(req)}`, 3)) {
    return Response.json({ error: 'Bạn thao tác quá nhanh, vui lòng thử lại sau 1 phút.' }, { status: 429 })
  }
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: 'Dữ liệu không hợp lệ' }, { status: 400 })
  }
  if (clean(body.website)) return Response.json({ ok: true }, { status: 201 })

  const slug = clean(body.product, 120)
  const product_slug = slug && (await getProduct(slug)) ? slug : null
  const name = clean(body.name, 60)
  const content = clean(body.content, 1000)
  const rating = Math.round(Number(body.rating))
  const errors: Record<string, string> = {}
  if (!name) errors.name = 'Vui lòng điền đầy đủ thông tin'
  if (!content) errors.content = 'Vui lòng điền đầy đủ thông tin'
  else if (content.length < 10) errors.content = 'Nội dung tối thiểu 10 ký tự'
  if (!(rating >= 1 && rating <= 5)) errors.rating = 'Vui lòng chọn số sao'
  if (Object.keys(errors).length) return Response.json({ error: 'Thông tin chưa hợp lệ', errors }, { status: 422 })

  try {
    await insertReview({ product_slug, name, rating, content })
  } catch (e) {
    console.error('insertReview failed', e)
    return Response.json({ error: 'Không gửi được đánh giá, vui lòng thử lại' }, { status: 500 })
  }
  return Response.json({ ok: true }, { status: 201 })
}
