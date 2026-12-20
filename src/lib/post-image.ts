import { productImage, type Product } from '@/data/products'
import { uploadedImage, type PostEdit } from '@/config/content'

/** Ảnh bìa bài viết: ảnh đã tải lên, không có thì lấy ảnh sản phẩm của danh mục liên quan (mỗi bài đều có ảnh) */
export function postImage(p: Pick<PostEdit, 'imageId' | 'related'>, products: Product[], w = 900): string | null {
  if (p.imageId) return uploadedImage(p.imageId, w)
  const pick = p.related.map((c) => products.find((x) => x.category === c)).find(Boolean) ?? products[0]
  return pick ? productImage(pick, w) : null
}
