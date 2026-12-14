import sharp from 'sharp'
import { dbGetImage, dbGetImageVariant, dbSaveImageVariant } from '@/lib/db'

export const dynamic = 'force-dynamic'

const WIDTHS = [160, 300, 600, 900, 1200]
const BG_WIDTHS = [1280, 1920]
const cache = new Map<string, Buffer>()

/** Ảnh sản phẩm tải lên: /anh/<id>-<slug>.webp?w=600 (slug chỉ để SEO) */
export async function GET(req: Request, { params }: { params: Promise<{ file: string }> }) {
  const m = /^(\d+)(?:-[a-z0-9-]*)?\.webp$/.exec((await params).file)
  if (!m) return new Response('Not found', { status: 404 })
  const id = Number(m[1])
  const q = new URL(req.url).searchParams
  const want = Number(q.get('w')) || 600
  // fit=inside: giữ nguyên tỉ lệ (ảnh nền trang); mặc định: cắt vuông (ảnh sản phẩm)
  const inside = q.get('fit') === 'inside'
  const w = inside ? (BG_WIDTHS.find((x) => x >= want) ?? 1920) : (WIDTHS.find((x) => x >= want) ?? 1200)
  const kind = `${w}:${inside ? 'i' : 'c'}`
  const key = `${id}:${kind}`
  let body = cache.get(key)
  // Bản đã co nhỏ lưu sẵn trong DB -> không cần sharp, ảnh ra gần như tức thì kể cả khi server vừa khởi động
  if (!body) body = (await dbGetImageVariant(id, kind).catch(() => null)) ?? undefined
  if (!body) {
    const img = await dbGetImage(id).catch(() => null)
    if (!img) return new Response('Not found', { status: 404 })
    body = await sharp(img.data)
      .resize(w, inside ? undefined : w, { fit: inside ? 'inside' : 'cover', withoutEnlargement: true })
      .webp({ quality: inside ? 72 : 78 })
      .toBuffer()
    dbSaveImageVariant(id, kind, body).catch(() => {})
  }
  if (cache.size > 300) cache.clear()
  cache.set(key, body)
  return new Response(new Uint8Array(body), {
    headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=31536000, immutable' }
  })
}
