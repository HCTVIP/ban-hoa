import { getProduct, productImage, products } from '@/data/products'

export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = getProduct(slug)
  if (!p) return Response.json({ error: 'Không tìm thấy sản phẩm' }, { status: 404 })
  return Response.json({ ...p, image: productImage(p.slug), url: `/san-pham/${p.slug}` })
}
