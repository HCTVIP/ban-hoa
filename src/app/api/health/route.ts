import { dbHealth } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    return Response.json({ ok: true, storage: await dbHealth() })
  } catch {
    return Response.json({ ok: false, storage: 'error' }, { status: 503 })
  }
}
