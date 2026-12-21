import { productImage, type Product } from '@/data/products'
import { uploadedImage, type PostEdit } from '@/config/content'
import { rankProducts } from './best-images'

/**
 * Ảnh bìa cho cả danh sách bài: bài có ảnh tải lên dùng ảnh đó; các bài còn lại lấy ảnh sản phẩm đẹp nhất
 * của danh mục liên quan, mỗi bài một ảnh khác nhau (không lặp).
 */
export function postCovers(posts: Pick<PostEdit, 'slug' | 'imageId' | 'related'>[], products: Product[], w = 900): Record<string, string | null> {
  const used = new Set<string>()
  const out: Record<string, string | null> = {}
  for (const p of posts) {
    if (p.imageId) {
      out[p.slug] = uploadedImage(p.imageId, w)
      continue
    }
    const list = rankProducts(products, p.related)
    const pool = list.length ? list : rankProducts(products)
    const pick = pool.find((x) => !used.has(x.slug)) ?? pool[0]
    if (pick) used.add(pick.slug)
    out[p.slug] = pick ? productImage(pick, w) : null
  }
  return out
}

/** Ảnh bìa một bài (giữ cho nơi khác còn dùng) */
export function postImage(p: Pick<PostEdit, 'imageId' | 'related'>, products: Product[], w = 900): string | null {
  if (p.imageId) return uploadedImage(p.imageId, w)
  const pick = rankProducts(products, p.related)[0] ?? products[0]
  return pick ? productImage(pick, w) : null
}
