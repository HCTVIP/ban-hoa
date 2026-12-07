import { cache } from 'react'
import { seedProducts, type Product } from '@/data/products'
import { dbListProducts, hasDb, isBuildPhase } from './db'

/**
 * Nguồn sản phẩm cho website.
 * - Lúc `next build` (có thể không kết nối được DB): dùng dữ liệu mẫu; trang sẽ tự làm mới từ DB khi chạy (ISR).
 * - Khi chạy: đọc từ DB (hoặc file .data khi dev không có DB).
 */
export const getProducts = cache(async (): Promise<Product[]> => {
  if (isBuildPhase() && hasDb()) return seedProducts
  try {
    return await dbListProducts(false)
  } catch (e) {
    console.error('getProducts failed, dùng dữ liệu mẫu', e)
    return seedProducts
  }
})

export async function getProduct(slug: string) {
  return (await getProducts()).find((p) => p.slug === slug)
}

export async function productsByCategory(category: string) {
  return (await getProducts()).filter((p) => p.category === category)
}

export async function featuredProducts() {
  const all = await getProducts()
  const f = all.filter((p) => p.featured)
  return f.length >= 2 ? f : all.slice(0, 6)
}
