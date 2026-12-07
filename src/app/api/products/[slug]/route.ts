import { productImage } from '@/data/products'
import { getProduct } from '@/lib/catalog'

export const dynamic = 'force-dynamic'

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = await getProduct(slug)
  if (!p) return Response.json({ error: 'Không tìm thấy sản phẩm' }, { status: 404 })
  return Response.json({ ...p, image: productImage(p), url: `/san-pham/${p.slug}` })
}
