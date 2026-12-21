import { site } from '@/config/site'
import type { Metadata } from 'next'
import { getSite } from '@/lib/content'
import { categories } from '@/data/categories'
import { getProducts } from '@/lib/catalog'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ProductCard } from '@/components/ProductCard'
import { pageMeta } from '@/lib/seo'
import Link from 'next/link'

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  return pageMeta({
    siteName: site.name,
    title: `Tất cả mẫu hoa tươi – Bảng giá hoa ${site.city}`,
    description: `Xem tất cả mẫu hoa tươi tại ${site.name}: hoa khai trương, hoa tang, hoa sinh nhật, giỏ trái cây. Giá rõ ràng, giao tận nơi ${site.city}.`,
    path: '/san-pham'
  })
}

export const revalidate = 600

/** Mỗi danh mục chỉ hiện mẫu đầu trên trang tổng hợp; xem hết ở trang danh mục */
const PER_CATEGORY = 10

export default async function ProductsPage() {
  const all = await getProducts()
  const groups = categories.map((c) => ({ c, items: all.filter((p) => p.category === c.slug) })).filter((g) => g.items.length > 0)
  return (
    <div className='container all-page'>
      <Breadcrumbs items={[{ name: 'Tất cả mẫu hoa', path: '/san-pham' }]} />
      <header className='all-head'>
        <div>
          <p className='eyebrow'>Bảng giá · {all.length} mẫu</p>
          <h1>Tất cả mẫu hoa tươi</h1>
        </div>
        <nav className='all-tabs' aria-label='Chọn loại hoa'>
          {groups.map(({ c, items }) => (
            <a key={c.slug} href={`#h-${c.slug}`}>{c.name} <span>{items.length}</span></a>
          ))}
        </nav>
      </header>
      {groups.map(({ c, items }) => (
        <section key={c.slug} className='all-section' aria-labelledby={`h-${c.slug}`}>
          <div className='all-section-head'>
            <h2 id={`h-${c.slug}`}>{c.name}</h2>
            <Link href={`/${c.slug}`} className='link-arrow'>Xem tất cả {items.length} mẫu</Link>
          </div>
          <div className='grid'>
            {items.slice(0, PER_CATEGORY).map((p) => <ProductCard key={p.slug} p={p} eager />)}
          </div>
        </section>
      ))}
    </div>
  )
}
