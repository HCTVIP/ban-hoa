import Link from 'next/link'
import type { Metadata } from 'next'
import { getPosts, getSite } from '@/lib/content'
import { getProducts } from '@/lib/catalog'
import { getCategory } from '@/data/categories'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Icon } from '@/components/Icon'
import { postCovers } from '@/lib/post-image'
import { readingMinutes } from '@/lib/reading'
import { pageMeta } from '@/lib/seo'

export const revalidate = 600

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  return pageMeta({
    siteName: site.name,
    title: 'Cẩm nang hoa tươi Đà Nẵng: ý nghĩa, cách chọn, chăm sóc',
    description: `Cẩm nang từ ${site.name}: ý nghĩa các loài hoa, cách chọn hoa theo dịp, mẹo giữ hoa tươi lâu và chăm sóc hoa.`,
    path: '/blog'
  })
}

const dateText = (d: string) => new Date(d).toLocaleDateString('vi-VN')

export default async function BlogIndex() {
  const [posts, products] = await Promise.all([getPosts(), getProducts()])
  const covers = postCovers(posts, products, 900)
  const [first, ...rest] = posts
  const tag = (related: string[]) => getCategory(related[0])?.navName
  return (
    <div className='container bl'>
      <Breadcrumbs items={[{ name: 'Cẩm nang', path: '/blog' }]} />
      <header className='bl-head'>
        <p className='eyebrow'>Cẩm nang · {posts.length} bài viết</p>
        <h1>Cẩm nang <em>hoa tươi</em></h1>
        <p className='lead'>Ý nghĩa các loài hoa, cách chọn hoa theo dịp và mẹo giữ hoa tươi lâu – từ những người cắm hoa mỗi ngày.</p>
      </header>

      {first && (
        <article className='bl-feature' data-edit={`post:${first.slug}`}>
          <Link href={`/blog/${first.slug}`} className='bl-feature-img' tabIndex={-1} aria-hidden='true'>
            {covers[first.slug] && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={covers[first.slug]!} alt='' width={900} height={620} fetchPriority='high' />
            )}
            <span className='bl-flag'>Mới nhất</span>
          </Link>
          <div className='bl-feature-body'>
            <p className='bl-meta'>
              {tag(first.related) && <span className='bl-tag'>{tag(first.related)}</span>}
              <time dateTime={first.publishedAt}>{dateText(first.publishedAt)}</time> · {readingMinutes(first.body)} phút đọc
            </p>
            <h2><Link href={`/blog/${first.slug}`}>{first.title}</Link></h2>
            <p>{first.description}</p>
            <Link href={`/blog/${first.slug}`} className='btn btn-primary'>Đọc bài viết <Icon name='arrow' size={18} /></Link>
          </div>
        </article>
      )}

      {rest.length > 0 && (
        <ul className='bl-grid'>
          {rest.map((p) => (
            <li key={p.slug} data-edit={`post:${p.slug}`}>
              <article className='bl-card'>
                <Link href={`/blog/${p.slug}`} className='bl-card-img' tabIndex={-1} aria-hidden='true'>
                  {covers[p.slug] && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={covers[p.slug]!} alt='' width={600} height={450} loading='lazy' />
                  )}
                  {tag(p.related) && <span className='bl-tag bl-tag-on'>{tag(p.related)}</span>}
                </Link>
                <div className='bl-card-body'>
                  <p className='bl-meta'>
                    <time dateTime={p.publishedAt}>{dateText(p.publishedAt)}</time> · {readingMinutes(p.body)} phút đọc
                  </p>
                  <h2><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2>
                  <p className='bl-desc'>{p.description}</p>
                  <Link href={`/blog/${p.slug}`} className='bl-more'>Đọc tiếp <Icon name='arrow' size={16} /></Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
