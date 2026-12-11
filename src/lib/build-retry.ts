/**
 * Lúc `next build`: nhiều worker cùng đọc DB nên có thể bị từ chối (hết kết nối Session pooler, mạng chập chờn).
 * Thử lại tới 8 lần trong ~60s (chờ tăng dần + ngẫu nhiên để các worker không cùng thử lại một lúc),
 * vẫn lỗi thì trả fallback. Gọi 1 lần cho mỗi worker (tự nhớ kết quả ở nơi gọi).
 */
export async function retryDuringBuild<T>(label: string, run: () => Promise<T>, fallback: T): Promise<T> {
  const started = Date.now()
  for (let attempt = 1; ; attempt++) {
    try {
      return await run()
    } catch (e) {
      if (attempt >= 8 || Date.now() - started > 60000) {
        console.error(`Build: không đọc được ${label} từ DB sau ${attempt} lần, dùng dữ liệu mặc định`, e)
        return fallback
      }
      await new Promise((r) => setTimeout(r, Math.min(8000, 500 * 2 ** attempt) + Math.random() * 1000))
    }
  }
}
