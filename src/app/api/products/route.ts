import { productImage } from '@/data/products'
import { categories } from '@/data/categories'
import { getProducts } from '@/lib/catalog'

export const dynamic = 'force-dynamic'

export async function GET() {
  const products = await getProducts()
  return Response.json({
    categories: categories.map(({ slug, name }) => ({ slug, name })),
    products: products.map((p) => ({ ...p, image: productImage(p), url: `/san-pham/${p.slug}` }))
  })
}
