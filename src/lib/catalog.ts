import { cache } from 'react'
import { isActiveCategory } from '@/data/categories'
import { seedProducts, type Product } from '@/data/products'
import { retryDuringBuild } from './build-retry'
import { MAX_SHOWCASE_PRICE, rankProducts } from './best-images'
import { dbListProducts, hasDb, isBuildPhase } from './db'

/**
 * Nguồn sản phẩm cho website.
 * - Lúc `next build`: mỗi worker đọc DB 1 lần, bị từ chối (hết kết nối, mạng chập chờn) thì thử lại tới 8 lần
 *   trong ~60s, để trang dựng sẵn có ảnh thật từ DB. Vẫn lỗi thì dùng dữ liệu mẫu (không có ảnh), ISR làm mới sau.
 * - Khi chạy: đọc từ DB (hoặc file .data khi dev không có DB).
 */
let buildAttempt: Promise<Product[]> | null = null
function buildProducts() {
  buildAttempt ??= retryDuringBuild('sản phẩm', () => dbListProducts(false), seedProducts)
  return buildAttempt
}

/** Chỉ bán 4 danh mục hiện tại; sản phẩm thuộc danh mục cũ bị ẩn khỏi web */
const sellable = (list: Product[]) => showcase(list.filter((p) => isActiveCategory(p.category)))

/**
 * Thứ tự hiển thị: mẫu từ 1.500.000₫ trở xuống lên trước ở mọi danh mục (mẫu cao hơn xếp sau, không bị ẩn);
 * riêng hoa khai trương còn xếp mẫu đẹp nhất (nổi bật, ảnh thật, giá cao trong mức trên) lên đầu.
 */
function showcase(list: Product[]): Product[] {
  const within = (p: Product) => p.price <= MAX_SHOWCASE_PRICE
  const best = rankProducts(list, ['hoa-khai-truong'])
  let i = 0
  const ordered = list.map((p) => (p.category === 'hoa-khai-truong' ? best[i++] : p))
  return [...ordered.filter(within), ...ordered.filter((p) => !within(p))]
}

export const getProducts = cache(async (): Promise<Product[]> => {
  if (isBuildPhase() && hasDb()) return sellable(await buildProducts())
  try {
    return sellable(await dbListProducts(false))
  } catch (e) {
    console.error('getProducts failed, dùng dữ liệu mẫu', e)
    return sellable(seedProducts)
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
