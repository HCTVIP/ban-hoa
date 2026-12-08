import { isAdmin, unauthorized } from '@/lib/auth'
import { withErrors } from '@/lib/api-errors'
import { dbListProducts, dbSaveProduct } from '@/lib/db'
import { parseProduct } from '@/lib/product-input'
import { revalidateCatalog } from '@/lib/revalidate'

export const dynamic = 'force-dynamic'

export const GET = withErrors(async function GET(req: Request) {
  if (!isAdmin(req)) return unauthorized()
  return Response.json({ products: await dbListProducts(true) }, { headers: { 'Cache-Control': 'no-store' } })
})

export const POST = withErrors(async function POST(req: Request) {
  if (!isAdmin(req)) return unauthorized()
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: 'Dữ liệu không hợp lệ' }, { status: 400 })
  }
  const { product, errors } = parseProduct(body)
  const all = await dbListProducts(true)
  if (!errors.slug && all.some((x) => x.slug === product.slug)) errors.slug = 'Đường dẫn đã tồn tại, hãy đổi tên hoặc đường dẫn'
  if (Object.keys(errors).length) return Response.json({ error: 'Thông tin chưa hợp lệ', errors }, { status: 422 })
  await dbSaveProduct(product)
  revalidateCatalog([product.slug], [product.category])
  return Response.json({ ok: true, product }, { status: 201 })
})
