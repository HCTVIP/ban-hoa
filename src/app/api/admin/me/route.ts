import { isAdmin } from '@/lib/auth'

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  return Response.json({ admin: isAdmin(req) }, { headers: { 'Cache-Control': 'no-store' } })
}
