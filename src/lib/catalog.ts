import { cache } from 'react'
import { seedProducts, type Product } from '@/data/products'
import { dbListProducts, hasDb, isBuildPhase } from './db'

/**
 * Nguồn sản phẩm cho website.
 * - Lúc `next build`: đọc DB 1 lần (tối đa 10s) để trang dựng sẵn có ảnh thật từ DB; không kết nối được thì dùng
 *   dữ liệu mẫu (không có ảnh), trang tự làm mới từ DB khi chạy (ISR).
 * - Khi chạy: đọc từ DB (hoặc file .data khi dev không có DB).
 */
let buildAttempt: Promise<Product[]> | null = null
function buildProducts() {
  buildAttempt ??= Promise.race([
    dbListProducts(false),
    new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout 10s')), 10000))
  ]).catch((e) => {
    console.error('Build: không đọc được sản phẩm từ DB, dùng dữ liệu mẫu', e)
    return seedProducts
  })
  return buildAttempt
}

export const getProducts = cache(async (): Promise<Product[]> => {
  if (isBuildPhase() && hasDb()) return buildProducts()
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
