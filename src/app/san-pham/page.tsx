import { site } from '@/config/site'
import { categories } from '@/data/categories'
import { getProducts } from '@/lib/catalog'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ProductCard } from '@/components/ProductCard'
import { pageMeta } from '@/lib/seo'
import Link from 'next/link'

export const metadata = pageMeta({
  title: `Tất cả mẫu hoa tươi – Bảng giá hoa ${site.city}`,
  description: `Xem tất cả mẫu hoa tươi tại ${site.name}: hoa sinh nhật, khai trương, tình yêu, hoa cưới, chia buồn, lan hồ điệp. Giá rõ ràng, giao nhanh 2 giờ.`,
  path: '/san-pham'
})

export const revalidate = 600

export default async function ProductsPage() {
  const all = await getProducts()
  return (
    <div className='container'>
      <Breadcrumbs items={[{ name: 'Tất cả mẫu hoa', path: '/san-pham' }]} />
      <h1 className='section' style={{ paddingBottom: 0 }}>Tất cả mẫu hoa tươi</h1>
      {categories.map((c) => (
        <section key={c.slug} className='section' aria-labelledby={`h-${c.slug}`}>
          <h2 id={`h-${c.slug}`}><Link href={`/${c.slug}`}>{c.name}</Link></h2>
          <div className='grid'>
            {all.filter((p) => p.category === c.slug).map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        </section>
      ))}
    </div>
  )
}
