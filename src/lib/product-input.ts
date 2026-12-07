import { categories } from '@/data/categories'
import type { CategorySlug } from '@/data/categories'
import type { Product } from '@/data/products'
import { clean } from '@/lib/validate'

/** "Bó hoa Hồng Đỏ" -> "bo-hoa-hong-do" */
export const slugify = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)

const REQ = 'Vui lòng điền đầy đủ thông tin'

/** Kiểm tra dữ liệu sản phẩm từ form quản trị */
export function parseProduct(body: Record<string, unknown>, existing?: Product) {
  const errors: Record<string, string> = {}
  const name = clean(body.name, 120)
  const slug = slugify(clean(body.slug, 120) || name)
  const category = clean(body.category, 40)
  const priceEmpty = body.price === '' || body.price == null
  const price = Math.round(Number(body.price))
  const oldPrice = body.oldPrice === '' || body.oldPrice == null ? undefined : Math.round(Number(body.oldPrice))
  const short = clean(body.short, 300)
  const details = clean(body.details, 5000)
  const flowers = (Array.isArray(body.flowers) ? body.flowers : String(body.flowers ?? '').split(','))
    .map((x) => clean(x, 60))
    .filter(Boolean)
    .slice(0, 20)
  const size = clean(body.size, 120)
  const imageId = body.imageId == null || body.imageId === '' ? undefined : Number(body.imageId)
  const sort = Math.round(Number(body.sort)) || 0

  if (!name) errors.name = REQ
  if (!slug) errors.slug = REQ
  if (!categories.some((c) => c.slug === category)) errors.category = REQ
  if (priceEmpty) errors.price = REQ
  else if (!(price > 0)) errors.price = 'Giá phải lớn hơn 0'
  if (oldPrice !== undefined && !(oldPrice > price)) errors.oldPrice = 'Giá gốc phải lớn hơn giá bán (hoặc để trống)'
  if (!short) errors.short = REQ
  if (imageId !== undefined && !(Number.isInteger(imageId) && imageId > 0)) errors.imageId = 'Ảnh không hợp lệ'

  const product: Product = {
    slug,
    name,
    category: category as CategorySlug,
    price,
    oldPrice,
    short,
    details: details || short,
    flowers,
    size,
    imageId,
    // Giữ ảnh minh hoạ cũ: bỏ ảnh tải lên thì quay về ảnh này
    photo: existing?.photo,
    featured: Boolean(body.featured),
    active: body.active !== false,
    sort,
    updatedAt: new Date().toISOString().slice(0, 10)
  }
  return { product, errors }
}
