import Link from 'next/link'
import type { Metadata } from 'next'
import { getPosts, getSite } from '@/lib/content'
import { getProducts } from '@/lib/catalog'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { postImage } from '@/lib/post-image'
import { pageMeta } from '@/lib/seo'

export const revalidate = 600

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  return pageMeta({
    siteName: site.name,
    title: 'Cẩm nang hoa tươi: ý nghĩa, cách chọn, chăm sóc',
    description: `Cẩm nang từ ${site.name}: ý nghĩa các loài hoa, cách chọn hoa theo dịp, mẹo giữ hoa tươi lâu và chăm sóc hoa.`,
    path: '/blog'
  })
}

export default async function BlogIndex() {
  const [posts, products] = await Promise.all([getPosts(), getProducts()])
  return (
    <div className='container'>
      <Breadcrumbs items={[{ name: 'Cẩm nang', path: '/blog' }]} />
      <header className='page-head'>
        <p className='eyebrow'>Cẩm nang · {posts.length} bài viết</p>
        <h1>Cẩm nang hoa tươi</h1>
        <p className='lead'>Ý nghĩa các loài hoa, cách chọn hoa theo dịp và mẹo giữ hoa tươi lâu.</p>
      </header>
      <div className='post-list'>
        {posts.map((p) => {
          const img = postImage(p, products, 480)
          return (
            <article key={p.slug} className={img ? 'has-thumb' : undefined} data-edit={`post:${p.slug}`}>
              {img && (
                <Link href={`/blog/${p.slug}`} className='post-thumb' tabIndex={-1} aria-hidden='true'>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt='' width={240} height={180} loading='lazy' />
                </Link>
              )}
              <div>
                <p className='post-meta'>
                  <time dateTime={p.publishedAt}>{new Date(p.publishedAt).toLocaleDateString('vi-VN')}</time>
                </p>
                <h2><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2>
                <p>{p.description}</p>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
