import sharp from 'sharp'
import { dbGetImage } from '@/lib/db'

export const dynamic = 'force-dynamic'

const WIDTHS = [160, 300, 600, 900, 1200]
const cache = new Map<string, Buffer>()

/** Ảnh sản phẩm tải lên: /anh/<id>-<slug>.webp?w=600 (slug chỉ để SEO) */
export async function GET(req: Request, { params }: { params: Promise<{ file: string }> }) {
  const m = /^(\d+)(?:-[a-z0-9-]*)?\.webp$/.exec((await params).file)
  if (!m) return new Response('Not found', { status: 404 })
  const id = Number(m[1])
  const want = Number(new URL(req.url).searchParams.get('w')) || 600
  const w = WIDTHS.find((x) => x >= want) ?? 1200
  const key = `${id}:${w}`
  let body = cache.get(key)
  if (!body) {
    const img = await dbGetImage(id).catch(() => null)
    if (!img) return new Response('Not found', { status: 404 })
    body = await sharp(img.data).resize(w, w, { fit: 'cover', withoutEnlargement: true }).webp({ quality: 78 }).toBuffer()
    if (cache.size > 300) cache.clear()
    cache.set(key, body)
  }
  return new Response(new Uint8Array(body), {
    headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=31536000, immutable' }
  })
}
