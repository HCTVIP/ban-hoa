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
    description: `Xem tất cả mẫu hoa tươi tại ${site.name}: hoa sinh nhật, khai trương, tình yêu, hoa cưới, chia buồn, lan hồ điệp. Giá rõ ràng, giao tận nơi ${site.city}.`,
    path: '/san-pham'
  })
}

export const revalidate = 600

/** Mỗi danh mục chỉ hiện mẫu đầu trên trang tổng hợp; xem hết ở trang danh mục */
const PER_CATEGORY = 8

export default async function ProductsPage() {
  const all = await getProducts()
  return (
    <div className='container'>
      <Breadcrumbs items={[{ name: 'Tất cả mẫu hoa', path: '/san-pham' }]} />
      <header className='page-head'>
        <p className='eyebrow'>Bảng giá · {all.length} mẫu</p>
        <h1>Tất cả mẫu hoa tươi</h1>
      </header>
      {categories.map((c) => (
        <section key={c.slug} className='section-tight' aria-labelledby={`h-${c.slug}`}>
          <div className='section-head'>
            <h2 id={`h-${c.slug}`}>{c.name}</h2>
            <Link href={`/${c.slug}`} className='link-arrow'>Xem danh mục</Link>
          </div>
          <div className='grid'>
            {all.filter((p) => p.category === c.slug).slice(0, PER_CATEGORY).map((p) => <ProductCard key={p.slug} p={p} eager />)}
          </div>
          {all.filter((p) => p.category === c.slug).length > PER_CATEGORY && (
            <p className='see-more'><Link href={`/${c.slug}`} className='link-arrow'>Xem tất cả {all.filter((p) => p.category === c.slug).length} mẫu {c.name.toLowerCase()}</Link></p>
          )}
        </section>
      ))}
    </div>
  )
}
