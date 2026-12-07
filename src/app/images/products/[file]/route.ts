import { getProduct, products } from '@/data/products'
import { renderFlowerSvg } from '@/lib/flower-art'

export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return products.map((p) => ({ file: `${p.slug}.svg` }))
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  const p = getProduct(file.replace(/\.svg$/, ''))
  if (!p) return new Response('Not found', { status: 404 })
  return new Response(renderFlowerSvg(p), {
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800'
    }
  })
}
