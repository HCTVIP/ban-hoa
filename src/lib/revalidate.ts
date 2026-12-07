import { revalidatePath } from 'next/cache'
import { areaPath, areas } from '@/data/areas'

/** Làm mới đúng các trang có hiển thị sản phẩm (không dùng 'layout' vì lỗi NoFallbackError ở Next 15) */
export function revalidateCatalog(slugs: string[] = [], categories: string[] = []) {
  const paths = new Set<string>(['/', '/san-pham', '/sitemap.xml', '/opengraph-image'])
  for (const s of slugs) if (s) paths.add(`/san-pham/${s}`)
  for (const c of categories) if (c) paths.add(`/${c}`)
  for (const a of areas) paths.add(areaPath(a))
  for (const p of paths) {
    try {
      revalidatePath(p)
    } catch (e) {
      console.error('revalidatePath failed', p, e)
    }
  }
}
