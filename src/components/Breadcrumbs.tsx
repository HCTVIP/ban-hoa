import Link from 'next/link'
import { JsonLd } from './JsonLd'
import { breadcrumbJsonLd } from '@/lib/seo'

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: 'Trang chủ', path: '/' }, ...items]
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(all)} />
      <nav aria-label='Breadcrumb' className='breadcrumbs'>
        <ol>
          {all.map((it, i) => (
            <li key={it.path}>
              {i < all.length - 1 ? <Link href={it.path}>{it.name}</Link> : <span aria-current='page'>{it.name}</span>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}
