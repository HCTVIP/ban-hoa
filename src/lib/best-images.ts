import type { Product } from '@/data/products'

/** Điểm "ảnh đẹp": ảnh thật của shop (đã tải lên) trước, rồi mẫu giá cao (thường cắm cầu kỳ hơn) */
const score = (p: Product) => (p.imageId ? 1e9 : 0) + p.price

/** Sản phẩm xếp từ đẹp nhất xuống, có thể giới hạn theo danh mục */
export function rankProducts(products: Product[], categories?: string[]): Product[] {
  return products.filter((p) => !categories || categories.includes(p.category)).sort((a, b) => score(b) - score(a))
}

/** Bộ chọn ảnh không lặp: mỗi lần gọi trả sản phẩm đẹp nhất chưa dùng (hết thì quay vòng) */
export function picker(products: Product[], categories?: string[]) {
  const list = rankProducts(products, categories)
  const base = list.length ? list : rankProducts(products)
  let i = 0
  return () => (base.length ? base[i++ % base.length] : undefined)
}
