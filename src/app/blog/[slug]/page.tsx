import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { findPost, getPosts, getSite } from '@/lib/content'
import { RichText } from '@/components/RichText'
import { postCovers } from '@/lib/post-image'
import { rankProducts } from '@/lib/best-images'
import { readingMinutes } from '@/lib/reading'
import { Icon } from '@/components/Icon'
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

/** Bài chưa có ảnh nào trong nội dung: tự chèn ảnh mẫu hoa của danh mục liên quan trước tiêu đề thứ 2 và thứ 4 */
function withGalleries(body: string, cats: string[]) {
  if (!cats.length || /\[\[hinh:|^!\[/m.test(body)) return body
  const parts = body.replace(/\r\n/g, '\n').split('\n\n')
  const h2 = parts.map((t, i) => (t.startsWith('## ') ? i : -1)).filter((i) => i >= 0)
  const at = [h2[1], h2[3]]
  let out = parts.slice()
  let n = 0
  for (const i of at.filter((x): x is number => x !== undefined).reverse()) {
    const cat = cats[(at.indexOf(i) === 0 ? 0 : 1) % cats.length]
    out.splice(i, 0, `[[hinh:${cat}${cats.length === 1 && at.indexOf(i) === 1 ? ':3' : ''}]]`)
    n++
  }
  return n ? out.join('\n\n') : body
}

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
  const covers = postCovers(posts, all, 1200)
  const cover = covers[p.slug]
  const picks = p.related.flatMap((slug) => rankProducts(all, [slug]).slice(0, 2)).slice(0, 4)
  const more = posts.filter((x) => x.slug !== p.slug).sort((x, y) => Number(y.related.some((r) => p.related.includes(r))) - Number(x.related.some((r) => p.related.includes(r)))).slice(0, 3)
  const cats = p.related.map((slug) => getCategory(slug)).filter((c): c is NonNullable<typeof c> => Boolean(c))
  const body = withGalleries(p.body, p.related.filter((c) => all.some((x) => x.category === c)))

  return (
    <div className='container ps'>
      <Breadcrumbs items={[{ name: 'Cẩm nang', path: '/blog' }, { name: p.title, path: `/blog/${p.slug}` }]} />
      <header className='ps-hero'>
        <div className='ps-hero-copy'>
          <p className='ps-tags'>
            <Link href='/blog'>Cẩm nang</Link>
            {cats.map((c) => <Link key={c.slug} href={`/${c.slug}`}>{c.navName}</Link>)}
          </p>
          <h1>{p.title}</h1>
          <p className='ps-lead'>{p.description}</p>
          <p className='ps-meta'>
            <span>{site.name}</span>
            <span>Cập nhật <time dateTime={p.updatedAt}>{new Date(p.updatedAt).toLocaleDateString('vi-VN')}</time></span>
            <span>{readingMinutes(p.body)} phút đọc</span>
          </p>
        </div>
        {cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className='ps-cover' src={cover} alt={p.title} width={900} height={640} fetchPriority='high' />
        )}
      </header>

      <div className='ps-layout'>
        <article className='ps-body prose'>
          <RichText text={body} products={all} />
        </article>
        <aside className='ps-aside'>
          <div className='ps-card'>
            <p className='eyebrow'>Đặt hoa tại {site.name}</p>
            <p>Nhắn Zalo để được tư vấn mẫu hoa phù hợp dịp và ngân sách, giao tận nơi.</p>
            <a className='btn btn-primary' href={site.zalo} target='_blank' rel='noopener noreferrer'>Nhắn Zalo <Icon name='chat' size={18} /></a>
            <a className='btn btn-outline' href={`tel:${site.phoneE164}`}><Icon name='phone' size={18} /> {site.phone}</a>
            <ul>
              {cats.map((c) => <li key={c.slug}><Link href={`/${c.slug}`}>{c.name} – xem mẫu và giá <Icon name='arrow' size={14} /></Link></li>)}
            </ul>
          </div>
        </aside>
      </div>

      {picks.length > 0 && (
        <section className='section' aria-labelledby='post-picks'>
          <h2 id='post-picks'>Mẫu hoa gợi ý</h2>
          <div className='grid'>{picks.map((x) => <ProductCard key={x.slug} p={x} />)}</div>
        </section>
      )}
      {more.length > 0 && (
        <section className='section' aria-labelledby='post-more'>
          <h2 id='post-more'>Bài viết khác</h2>
          <ul className='bl-grid'>
            {more.map((x) => (
              <li key={x.slug}>
                <article className='bl-card'>
                  <Link href={`/blog/${x.slug}`} className='bl-card-img' tabIndex={-1} aria-hidden='true'>
                    {covers[x.slug] && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={covers[x.slug]!} alt='' width={600} height={450} loading='lazy' />
                    )}
                  </Link>
                  <div className='bl-card-body'>
                    <h3><Link href={`/blog/${x.slug}`}>{x.title}</Link></h3>
                    <Link href={`/blog/${x.slug}`} className='bl-more'>Đọc tiếp <Icon name='arrow' size={16} /></Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>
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
