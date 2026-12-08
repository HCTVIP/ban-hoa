import Link from 'next/link'
import { site } from '@/config/site'
import { posts } from '@/data/posts'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Cẩm nang hoa tươi: ý nghĩa, cách chọn, chăm sóc',
  description: `Cẩm nang từ ${site.name}: ý nghĩa các loài hoa, cách chọn hoa theo dịp, mẹo giữ hoa tươi lâu và chăm sóc lan hồ điệp.`,
  path: '/blog'
})

export default function BlogIndex() {
  return (
    <div className='container'>
      <Breadcrumbs items={[{ name: 'Cẩm nang', path: '/blog' }]} />
      <header className='page-head'>
        <p className='eyebrow'>Cẩm nang · {posts.length} bài viết</p>
        <h1>Cẩm nang hoa tươi</h1>
        <p className='lead'>Ý nghĩa các loài hoa, cách chọn hoa theo dịp và mẹo giữ hoa tươi lâu.</p>
      </header>
      <div className='post-list'>
        {posts.map((p) => (
          <article key={p.slug}>
            <p className='post-meta'>
              <time dateTime={p.publishedAt}>{new Date(p.publishedAt).toLocaleDateString('vi-VN')}</time>
            </p>
            <h2><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2>
            <p>{p.description}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
