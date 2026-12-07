import { products, productImage } from '@/data/products'
import { categories } from '@/data/categories'

export const dynamic = 'force-static'

export function GET() {
  return Response.json({
    categories: categories.map(({ slug, name }) => ({ slug, name })),
    products: products.map((p) => ({ ...p, image: productImage(p.slug), url: `/san-pham/${p.slug}` }))
  })
}
