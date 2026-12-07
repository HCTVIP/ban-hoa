import { notFound } from 'next/navigation'
import Link from 'next/link'
import { absoluteUrl, site } from '@/config/site'
import { getCategory } from '@/data/categories'
import { getPost, posts } from '@/data/posts'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { JsonLd } from '@/components/JsonLd'
import { floristId, pageMeta } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const p = getPost((await params).slug)
  if (!p) return {}
  const meta = pageMeta({ title: p.title, description: p.description, path: `/blog/${p.slug}`, type: 'article' })
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: 'article', publishedTime: p.publishedAt, modifiedTime: p.updatedAt }
  }
}

export default async function PostPage({ params }: Props) {
  const p = getPost((await params).slug)
  if (!p) notFound()
  const url = absoluteUrl(`/blog/${p.slug}`)

  return (
    <div className='container'>
      <Breadcrumbs items={[{ name: 'Cẩm nang', path: '/blog' }, { name: p.title, path: `/blog/${p.slug}` }]} />
      <article className='section prose'>
        <h1>{p.title}</h1>
        <p className='muted'>
          {site.name} · Cập nhật <time dateTime={p.updatedAt}>{new Date(p.updatedAt).toLocaleDateString('vi-VN')}</time>
        </p>
        <p><strong>{p.description}</strong></p>
        {p.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.paragraphs.map((t, i) => <p key={i}>{t}</p>)}
          </section>
        ))}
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
          image: absoluteUrl('/opengraph-image'),
          author: { '@type': 'Organization', name: site.name, url: absoluteUrl('/') },
          publisher: { '@id': floristId() }
        }}
      />
    </div>
  )
}
