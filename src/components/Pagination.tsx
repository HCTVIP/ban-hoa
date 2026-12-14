import Link from 'next/link'

/** Phân trang bằng link thật (<a href>): người xem bấm được, Google dò được mọi sản phẩm của danh mục */
export function Pagination({ basePath, page, pages }: { basePath: string; page: number; pages: number }) {
  if (pages <= 1) return null
  const href = (n: number) => (n === 1 ? basePath : `${basePath}/trang/${n}`)
  const nums = Array.from({ length: pages }, (_, i) => i + 1).filter((n) => n === 1 || n === pages || Math.abs(n - page) <= 2)
  return (
    <nav aria-label='Phân trang' className='pager'>
      {page > 1 && <Link href={href(page - 1)} rel='prev'>← Trước</Link>}
      {nums.map((n, i) => (
        <span key={n} className='pager-item'>
          {i > 0 && n - nums[i - 1] > 1 && <span className='pager-gap'>…</span>}
          {n === page ? <span aria-current='page' className='pager-cur'>{n}</span> : <Link href={href(n)}>{n}</Link>}
        </span>
      ))}
      {page < pages && <Link href={href(page + 1)} rel='next'>Sau →</Link>}
    </nav>
  )
}
