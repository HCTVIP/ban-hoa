import Link from 'next/link'
import { site } from '@/config/site'
import { posts } from '@/data/posts'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Cẩm nang hoa tươi – Ý nghĩa, cách chọn và chăm sóc hoa',
  description: `Cẩm nang từ ${site.name}: ý nghĩa các loài hoa, cách chọn hoa theo dịp, mẹo giữ hoa tươi lâu và chăm sóc lan hồ điệp.`,
  path: '/blog'
})

export default function BlogIndex() {
  return (
    <div className='container'>
      <Breadcrumbs items={[{ name: 'Cẩm nang', path: '/blog' }]} />
      <div className='section prose'>
        <h1>Cẩm nang hoa tươi</h1>
        {posts.map((p) => (
          <article key={p.slug} style={{ marginBottom: 28 }}>
            <h2><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2>
            <p className='muted'>
              <time dateTime={p.publishedAt}>{new Date(p.publishedAt).toLocaleDateString('vi-VN')}</time>
            </p>
            <p>{p.description}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
