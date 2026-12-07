import { revalidatePath } from 'next/cache'
import { isAdmin } from '@/lib/auth'
import { allReviews, deleteReview, setReviewApproved } from '@/lib/db'
import { areaPath, areas } from '@/data/areas'

export const dynamic = 'force-dynamic'

type Ctx = { params: Promise<{ id: string }> }

async function refreshPages(id: number) {
  const r = (await allReviews()).find((x) => x.id === id)
  if (r?.product_slug) revalidatePath(`/san-pham/${r.product_slug}`)
  for (const a of areas) revalidatePath(areaPath(a))
}

/** Admin duyệt / bỏ duyệt: body { approved: boolean } */
export async function PATCH(req: Request, { params }: Ctx) {
  if (!isAdmin(req)) return Response.json({ error: 'Unauthorized' }, { status: 401 })
  const id = Number((await params).id)
  if (!Number.isInteger(id)) return Response.json({ error: 'id không hợp lệ' }, { status: 400 })
  const body = (await req.json().catch(() => ({}))) as { approved?: unknown }
  await setReviewApproved(id, body.approved === true)
  await refreshPages(id)
  return Response.json({ ok: true })
}

export async function DELETE(req: Request, { params }: Ctx) {
  if (!isAdmin(req)) return Response.json({ error: 'Unauthorized' }, { status: 401 })
  const id = Number((await params).id)
  if (!Number.isInteger(id)) return Response.json({ error: 'id không hợp lệ' }, { status: 400 })
  await refreshPages(id)
  await deleteReview(id)
  return Response.json({ ok: true })
}
