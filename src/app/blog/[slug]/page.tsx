import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { findPost, getPosts, getSite } from '@/lib/content'
import { RichText } from '@/components/RichText'
import { postImage } from '@/lib/post-image'
import Link from 'next/link'
import { absoluteUrl, site } from '@/config/site'
import { getCategory } from '@/data/categories'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ProductCard } from '@/components/ProductCard'
import { getProducts } from '@/lib/catalog'
import { JsonLd } from '@/components/JsonLd'
import { floristId, pageMeta } from '@/lib/seo'

// dynamicParams mặc định (true): bài mới thêm trong trang quản trị hiện ngay, slug lạ -> notFound()
export const revalidate = 600

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const p = await findPost((await params).slug)
  if (!p) return {}
  const meta = pageMeta({ siteName: (await getSite()).name, title: p.title, description: p.description, path: `/blog/${p.slug}`, type: 'article' })
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: 'article', publishedTime: p.publishedAt, modifiedTime: p.updatedAt }
  }
}

export default async function PostPage({ params }: Props) {
  // Thông tin shop đã áp dụng bản chỉnh trong trang quản trị
  const site = await getSite()
  const [p, posts] = await Promise.all([findPost((await params).slug), getPosts()])
  if (!p) notFound()
  const url = absoluteUrl(`/blog/${p.slug}`)
  const all = await getProducts()
  const cover = postImage(p, all, 1200)
  const picks = p.related.flatMap((slug) => all.filter((x) => x.category === slug).slice(0, 2)).slice(0, 4)
  const more = posts.filter((x) => x.slug !== p.slug && x.related.some((r) => p.related.includes(r))).slice(0, 3)

  return (
    <div className='container'>
      <Breadcrumbs items={[{ name: 'Cẩm nang', path: '/blog' }, { name: p.title, path: `/blog/${p.slug}` }]} />
      <article className='section prose'>
        <p className='eyebrow'>Cẩm nang</p>
        <h1>{p.title}</h1>
        <p className='muted'>
          {site.name} · Cập nhật <time dateTime={p.updatedAt}>{new Date(p.updatedAt).toLocaleDateString('vi-VN')}</time>
        </p>
        {cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className='post-cover' src={cover} alt={p.title} width={900} height={560} fetchPriority='high' />
        )}
        <p><strong>{p.description}</strong></p>
        <RichText text={p.body} products={all} />
        <aside>
          <h2>Đặt hoa tại {site.name}</h2>
          <ul>
            {p.related.map((slug) => {
              const c = getCategory(slug)
              return c ? <li key={slug}><Link href={`/${c.slug}`}>{c.name} – xem mẫu và giá</Link></li> : null
            })}
          </ul>
        </aside>
      </article>
      {picks.length > 0 && (
        <section className='section' aria-labelledby='post-picks'>
          <h2 id='post-picks'>Mẫu hoa gợi ý</h2>
          <div className='grid'>{picks.map((x) => <ProductCard key={x.slug} p={x} />)}</div>
        </section>
      )}
      {more.length > 0 && (
        <nav className='section prose' aria-labelledby='post-more'>
          <h2 id='post-more'>Bài viết liên quan</h2>
          <ul>{more.map((x) => <li key={x.slug}><Link href={`/blog/${x.slug}`}>{x.title}</Link></li>)}</ul>
        </nav>
      )}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: p.title,
          description: p.description,
          datePublished: p.publishedAt,
          dateModified: p.updatedAt,
          mainEntityOfPage: url,
          url,
          inLanguage: 'vi-VN',
          image: cover ? absoluteUrl(cover) : absoluteUrl('/opengraph-image'),
          author: { '@type': 'Organization', name: site.name, url: absoluteUrl('/') },
          publisher: { '@id': floristId() }
        }}
      />
    </div>
  )
}
