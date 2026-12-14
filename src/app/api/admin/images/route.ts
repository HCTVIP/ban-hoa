import sharp from 'sharp'
import { withErrors } from '@/lib/api-errors'
import { isAdmin, unauthorized } from '@/lib/auth'
import { dbInsertImage } from '@/lib/db'

export const dynamic = 'force-dynamic'

const MAX_BYTES = 10 * 1024 * 1024
const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif']

/** Nhận ảnh (multipart field "file"), cắt vuông + nén WebP tối đa 1200px rồi lưu vào DB */
export const POST = withErrors(async function POST(req: Request) {
  if (!isAdmin(req)) return unauthorized()
  let file: File | null = null
  try {
    const f = (await req.formData()).get('file')
    file = f instanceof File ? f : null
  } catch {}
  if (!file || !file.size) return Response.json({ error: 'Vui lòng chọn ảnh' }, { status: 422 })
  if (file.size > MAX_BYTES) return Response.json({ error: 'Ảnh tối đa 10 MB' }, { status: 413 })
  if (file.type && !TYPES.includes(file.type)) return Response.json({ error: 'Chỉ nhận ảnh JPG, PNG, WebP' }, { status: 415 })
  try {
    const input = Buffer.from(await file.arrayBuffer())
    // ?mode=bg: ảnh nền trang – giữ tỉ lệ, tối đa 2200px; còn lại cắt vuông 1200px
    const bg = new URL(req.url).searchParams.get('mode') === 'bg'
    const out = await sharp(input)
      .rotate()
      .resize(bg ? 2200 : 1200, bg ? 2200 : 1200, { fit: bg ? 'inside' : 'cover', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer({ resolveWithObject: true })
    const id = await dbInsertImage({ mime: 'image/webp', data: out.data, width: out.info.width, height: out.info.height })
    return Response.json({ ok: true, id }, { status: 201 })
  } catch (e) {
    console.error('upload image failed', e)
    return Response.json({ error: 'Không đọc được ảnh, hãy thử ảnh JPG hoặc PNG khác' }, { status: 422 })
  }
})
