import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getSite } from '@/lib/content'
import { getCategory } from '@/data/categories'
import { productsByCategory } from '@/lib/catalog'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ProductCard } from '@/components/ProductCard'
import { Pagination } from '@/components/Pagination'
import { JsonLd } from '@/components/JsonLd'
import { itemListJsonLd, pageMeta } from '@/lib/seo'
import { pageCount, slicePage } from '@/lib/paging'

// Trang 2, 3… của danh mục: dựng khi có người/Google vào lần đầu rồi làm mới mỗi 10 phút
export const revalidate = 600

type Props = { params: Promise<{ category: string; page: string }> }

export function generateStaticParams() {
  return []
}

async function load(params: Props['params']) {
  const { category, page } = await params
  const c = getCategory(category)
  const n = Number(page)
  if (!c || !Number.isInteger(n) || n < 2) return null
  const items = await productsByCategory(c.slug)
  const pages = pageCount(items.length)
  if (n > pages) return null
  return { c, n, items, pages }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = await load(params)
  if (!d) return {}
  const siteName = (await getSite()).name
  return pageMeta({
    siteName,
    title: `${d.c.name} – trang ${d.n}/${d.pages}`,
    description: `${d.c.name}: xem các mẫu hoa ở trang ${d.n}/${d.pages}. ${d.c.metaDescription}`.slice(0, 160),
    path: `/${d.c.slug}/trang/${d.n}`
  })
}

export default async function CategoryPagePaged({ params }: Props) {
  const d = await load(params)
  if (!d) notFound()
  const { c, n, items, pages } = d
  const shown = slicePage(items, n)
  return (
    <div className='container'>
      <Breadcrumbs
        items={[
          { name: c.name, path: `/${c.slug}` },
          { name: `Trang ${n}`, path: `/${c.slug}/trang/${n}` }
        ]}
      />
      <header className='page-head prose'>
        <p className='eyebrow'>Danh mục · {items.length} mẫu</p>
        <h1>{c.name} – trang {n}</h1>
      </header>
      <div className='grid'>
        {shown.map((p, i) => <ProductCard key={p.slug} p={p} priority={i < 4} eager={i < 8} />)}
      </div>
      <Pagination basePath={`/${c.slug}`} page={n} pages={pages} />
      <JsonLd data={itemListJsonLd(shown)} />
    </div>
  )
}
