import type { ReviewRecord } from '@/lib/db'
import { ReviewForm } from './ReviewForm'

export function Stars({ value, label }: { value: number; label?: string }) {
  const full = Math.round(value)
  return (
    <span className='stars' role='img' aria-label={label || `${value.toFixed(1)} trên 5 sao`}>
      {'★★★★★'.slice(0, full)}
      <span className='stars-off'>{'★★★★★'.slice(full)}</span>
    </span>
  )
}

export function Reviews({
  reviews,
  stats,
  productSlug,
  title = 'Đánh giá của khách hàng'
}: {
  reviews: ReviewRecord[]
  stats?: { count: number; avg: number }
  productSlug?: string
  title?: string
}) {
  return (
    <section className='section reviews' aria-labelledby='reviews-h'>
      <h2 id='reviews-h'>{title}</h2>
      {stats && stats.count > 0 && (
        <p className='rating-summary'>
          <Stars value={stats.avg} /> <strong>{stats.avg.toFixed(1)}/5</strong> · {stats.count} đánh giá
        </p>
      )}
      {reviews.length === 0 ? (
        <p className='muted'>Chưa có đánh giá. Hãy là người đầu tiên chia sẻ cảm nhận!</p>
      ) : (
        <ul className='review-list'>
          {reviews.map((r) => (
            <li key={r.id}>
              <p className='review-head'>
                <strong>{r.name}</strong> <Stars value={r.rating} />{' '}
                <time className='muted' dateTime={new Date(r.created_at).toISOString()}>
                  {new Date(r.created_at).toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })}
                </time>
              </p>
              <p>{r.content}</p>
            </li>
          ))}
        </ul>
      )}
      <ReviewForm productSlug={productSlug} />
    </section>
  )
}
