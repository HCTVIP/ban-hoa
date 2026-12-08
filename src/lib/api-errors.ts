/**
 * Bọc route admin: lỗi máy chủ trả JSON có lời nhắn (thay vì 500 trống),
 * để trang quản trị hiện được nguyên nhân. Chỉ dùng cho route đã kiểm tra isAdmin.
 */
export function withErrors<A extends unknown[]>(fn: (...args: A) => Promise<Response>) {
  return async (...args: A): Promise<Response> => {
    try {
      return await fn(...args)
    } catch (e) {
      console.error('Admin API error', e)
      const msg = e instanceof Error ? e.message : String(e)
      return Response.json({ error: `Lỗi máy chủ: ${msg}` }, { status: 500, headers: { 'Cache-Control': 'no-store' } })
    }
  }
}
