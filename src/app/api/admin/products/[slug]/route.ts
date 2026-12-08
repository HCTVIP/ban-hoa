import { isAdmin, unauthorized } from '@/lib/auth'
import { withErrors } from '@/lib/api-errors'
import { dbDeleteProduct, dbListProducts, dbSaveProduct } from '@/lib/db'
import { parseProduct } from '@/lib/product-input'
import { revalidateCatalog } from '@/lib/revalidate'

export const dynamic = 'force-dynamic'

type Ctx = { params: Promise<{ slug: string }> }

export const PUT = withErrors(async function PUT(req: Request, { params }: Ctx) {
  if (!isAdmin(req)) return unauthorized()
  const original = (await params).slug
  const all = await dbListProducts(true)
  const existing = all.find((x) => x.slug === original)
  if (!existing) return Response.json({ error: 'Không tìm thấy sản phẩm' }, { status: 404 })
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: 'Dữ liệu không hợp lệ' }, { status: 400 })
  }
  const { product, errors } = parseProduct(body, existing)
  if (!errors.slug && product.slug !== original && all.some((x) => x.slug === product.slug)) errors.slug = 'Đường dẫn đã tồn tại'
  if (Object.keys(errors).length) return Response.json({ error: 'Thông tin chưa hợp lệ', errors }, { status: 422 })
  await dbSaveProduct(product, original)
  revalidateCatalog([original, product.slug], [existing.category, product.category])
  return Response.json({ ok: true, product })
})

export const DELETE = withErrors(async function DELETE(req: Request, { params }: Ctx) {
  if (!isAdmin(req)) return unauthorized()
  const slug = (await params).slug
  const existing = (await dbListProducts(true)).find((x) => x.slug === slug)
  if (!existing) return Response.json({ error: 'Không tìm thấy sản phẩm' }, { status: 404 })
  await dbDeleteProduct(slug)
  revalidateCatalog([slug], [existing.category])
  return Response.json({ ok: true })
})
