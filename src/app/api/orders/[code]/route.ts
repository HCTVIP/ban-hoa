import { isAdmin, unauthorized } from '@/lib/auth'
import { ORDER_STATUSES, updateOrderStatus } from '@/lib/db'
import { clean } from '@/lib/validate'

export const dynamic = 'force-dynamic'

export async function PATCH(req: Request, { params }: { params: Promise<{ code: string }> }) {
  if (!isAdmin(req)) return unauthorized()
  let body: Record<string, unknown> = {}
  try {
    body = await req.json()
  } catch {}
  const status = clean(body.status, 20)
  if (!(ORDER_STATUSES as readonly string[]).includes(status)) return Response.json({ error: 'Trạng thái không hợp lệ' }, { status: 422 })
  await updateOrderStatus((await params).code, status)
  return Response.json({ ok: true })
}
