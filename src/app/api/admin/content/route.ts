import { isAdmin, unauthorized } from '@/lib/auth'
import { withErrors } from '@/lib/api-errors'
import { defaultContent, mergeContent, validateContent } from '@/config/content'
import { dbGetContent, dbListProducts, dbSaveContent } from '@/lib/db'
import { revalidateEverything } from '@/lib/revalidate'

export const dynamic = 'force-dynamic'

const noStore = { 'Cache-Control': 'no-store' }

/** Nội dung hiện tại + mặc định (để nút "Khôi phục mặc định" từng mục) */
export const GET = withErrors(async function GET(req: Request) {
  if (!isAdmin(req)) return unauthorized()
  const stored = await dbGetContent()
  return Response.json({ content: mergeContent(stored), defaults: defaultContent, customized: stored !== null }, { headers: noStore })
})

/** Lưu toàn bộ nội dung */
export const PUT = withErrors(async function PUT(req: Request) {
  if (!isAdmin(req)) return unauthorized()
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: 'Dữ liệu không hợp lệ' }, { status: 400 })
  }
  const content = mergeContent(body)
  const errors = validateContent(content)
  if (Object.keys(errors).length) return Response.json({ error: 'Thông tin chưa hợp lệ', errors }, { status: 422 })
  await dbSaveContent(content)
  await refreshPages(content.posts.map((p) => `/blog/${p.slug}`))
  return Response.json({ ok: true, content }, { headers: noStore })
})

/** Xoá bản chỉnh, quay về nội dung mặc định */
export const DELETE = withErrors(async function DELETE(req: Request) {
  if (!isAdmin(req)) return unauthorized()
  await dbSaveContent(null)
  await refreshPages(defaultContent.posts.map((p) => `/blog/${p.slug}`))
  return Response.json({ ok: true, content: defaultContent }, { headers: noStore })
})

async function refreshPages(extraPaths: string[] = []) {
  const slugs = (await dbListProducts(true).catch(() => [])).map((p) => p.slug)
  revalidateEverything(slugs, extraPaths)
}
