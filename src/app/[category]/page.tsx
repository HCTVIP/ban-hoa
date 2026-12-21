import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { findArea, getContent, getPosts, getSite } from '@/lib/content'
import { EXTRA_KEYWORDS } from '@/lib/keywords'
import Link from 'next/link'
import { categories, getCategory } from '@/data/categories'
import { getProducts, productsByCategory } from '@/lib/catalog'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ProductCard } from '@/components/ProductCard'
import { Pagination } from '@/components/Pagination'
import { pageCount, slicePage } from '@/lib/paging'
import { JsonLd } from '@/components/JsonLd'
import { faqJsonLd, itemListJsonLd, pageMeta } from '@/lib/seo'
import { areaPath, areas } from '@/data/areas'
import { AreaPage } from '@/components/AreaPage'
import { approvedReviews } from '@/lib/db'
import { site } from '@/config/site'

// dynamicParams mặc định (true): slug lạ -> notFound(). Không dùng false vì lỗi NoFallbackError khi revalidatePath (Next 15)
export const revalidate = 600

export function generateStaticParams() {
  return [
    ...categories.map((c) => ({ category: c.slug })),
    ...areas.map((a) => ({ category: areaPath(a).slice(1) }))
  ]
}

type Props = { params: Promise<{ category: string }> }

export async function generateMetadata({ params }: Props) {
  const param = (await params).category
  const area = await findArea(param)
  if (area) {
    return pageMeta({ siteName: (await getSite()).name,
      title: area.eta ? `Shop hoa tươi ${area.name} – Giao hoa nhanh ${area.eta}` : `Shop hoa tươi ${area.name} – Giao hoa tận nơi`,
      description: `Shop hoa tươi ${area.name}, ${site.city}: ${area.popular.slice(0, 3).map((c) => getCategory(c)?.name.toLowerCase()).join(', ')}. Giao tận nơi${area.eta ? ` ${area.eta}` : ''}, gửi ảnh thật trước khi giao.`,
      path: areaPath(area)
    })
  }
  const c = getCategory(param)
  if (!c) return {}
  const kws = [...((await getContent()).keywords[c.slug] ?? []).slice(0, 12), ...(EXTRA_KEYWORDS[c.slug] ?? [])]
  return { ...pageMeta({ siteName: (await getSite()).name, title: c.seoTitle, description: c.metaDescription, path: `/${c.slug}` }), keywords: kws }
}

export default async function CategoryPage({ params }: Props) {
  const param = (await params).category
  const area = await findArea(param)
  if (area) return <AreaPage area={area} reviews={await approvedReviews(undefined, 6)} products={await getProducts()} />
  const c = getCategory(param)
  if (!c) notFound()
  const items = await productsByCategory(c.slug)
  const related = (await getPosts()).filter((p) => p.related.includes(c.slug))

  return (
    <div className='container'>
      <Breadcrumbs items={[{ name: c.name, path: `/${c.slug}` }]} />
      <header className='page-head prose'>
        <p className='eyebrow'>Danh mục · {items.length} mẫu</p>
        <h1>{c.heading ?? c.name}</h1>
        <p>{c.intro}</p>
      </header>

      <div className='grid'>
        {slicePage(items, 1).map((p, i) => <ProductCard key={p.slug} p={p} priority={i < 4} eager={i < 8} />)}
      </div>
      <Pagination basePath={`/${c.slug}`} page={1} pages={pageCount(items.length)} />

      <section className='section prose'>
        {c.guide.map((g) => (
          <div key={g.heading}>
            <h2>{g.heading}</h2>
            <p>{g.body}</p>
          </div>
        ))}
        {related.length > 0 && (
          <>
            <h2>Bài viết hữu ích</h2>
            <ul>
              {related.map((p) => <li key={p.slug}><Link href={`/blog/${p.slug}`}>{p.title}</Link></li>)}
            </ul>
          </>
        )}
      </section>

      <section className='section prose faq' aria-labelledby='faq'>
        <h2 id='faq'>Hỏi đáp về {c.name.toLowerCase()}</h2>
        {c.faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>
      <JsonLd data={[itemListJsonLd(slicePage(items, 1)), faqJsonLd(c.faqs)]} />
    </div>
  )
}
