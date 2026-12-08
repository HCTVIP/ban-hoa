import { revalidatePath } from 'next/cache'
import { areaPath, areas } from '@/data/areas'
import { categories } from '@/data/categories'
import { posts } from '@/data/posts'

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

/** Làm mới mọi trang (sau khi đổi nội dung / thông tin shop – hiện ở đầu trang, chân trang mọi nơi) */
export function revalidateEverything(productSlugs: string[]) {
  const paths = new Set<string>([
    '/', '/san-pham', '/khu-vuc-giao-hoa', '/blog', '/gioi-thieu', '/lien-he', '/chinh-sach-giao-hang', '/gio-hang', '/dat-hang-thanh-cong',
    '/sitemap.xml', '/opengraph-image', '/manifest.webmanifest'
  ])
  for (const c of categories) paths.add(`/${c.slug}`)
  for (const a of areas) paths.add(areaPath(a))
  for (const p of posts) paths.add(`/blog/${p.slug}`)
  for (const s of productSlugs) {
    paths.add(`/san-pham/${s}`)
    paths.add(`/san-pham/${s}/opengraph-image`)
  }
  for (const p of paths) {
    try {
      revalidatePath(p)
    } catch (e) {
      console.error('revalidatePath failed', p, e)
    }
  }
}
