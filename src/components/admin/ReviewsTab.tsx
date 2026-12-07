'use client'

import { useCallback, useEffect, useState } from 'react'
import { adminFetch, fmtTime, isExpired } from './AdminApp'

interface Review {
  id: number
  product_slug: string | null
  name: string
  rating: number
  content: string
  approved: boolean
  created_at: string
}

export function ReviewsTab({ onExpired }: { onExpired: () => void }) {
  const [reviews, setReviews] = useState<Review[] | null>(null)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setError('')
    try {
      setReviews((await adminFetch<{ reviews: Review[] }>('/api/reviews?all=1')).reviews)
    } catch (err) {
      if (isExpired(err)) return onExpired()
      setError((err as Error).message)
    }
  }, [onExpired])

  useEffect(() => {
    load()
  }, [load])

  const act = async (id: number, method: 'PATCH' | 'DELETE', approved?: boolean) => {
    if (method === 'DELETE' && !window.confirm('Xoá vĩnh viễn đánh giá này? Không thể khôi phục.')) return
    try {
      await adminFetch(`/api/reviews/${id}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: method === 'PATCH' ? JSON.stringify({ approved }) : undefined
      })
      await load()
    } catch (err) {
      if (isExpired(err)) return onExpired()
      setError((err as Error).message)
    }
  }

  if (error) return <p className='err' role='alert'>{error} <button type='button' className='link-btn' onClick={load}>Thử lại</button></p>
  if (!reviews) return <p>Đang tải đánh giá…</p>
  if (!reviews.length) return <p className='empty'>Chưa có đánh giá.</p>

  const pending = reviews.filter((r) => !r.approved).length
  return (
    <section>
      <p className='muted'>{pending} đánh giá chờ duyệt. Chỉ đánh giá đã duyệt mới hiện trên web và trong dữ liệu Google.</p>
      <div className='table-wrap'>
        <table className='table'>
          <thead>
            <tr><th>Trạng thái</th><th>Thời gian</th><th>Sản phẩm</th><th>Khách</th><th>Sao</th><th>Nội dung</th><th>Thao tác</th></tr>
          </thead>
          <tbody>
            {reviews.map((r) => (
              <tr key={r.id}>
                <td data-label='Trạng thái'>{r.approved ? '✅ Đã duyệt' : '⏳ Chờ duyệt'}</td>
                <td data-label='Thời gian'>{fmtTime(r.created_at)}</td>
                <td data-label='Sản phẩm'>{r.product_slug ? <a href={`/san-pham/${r.product_slug}`} target='_blank' rel='noreferrer'>{r.product_slug}</a> : '---'}</td>
                <td data-label='Khách'>{r.name}</td>
                <td data-label='Sao'>{r.rating}★</td>
                <td data-label='Nội dung'>{r.content}</td>
                <td data-label='Thao tác' className='nowrap'>
                  <button type='button' className='btn btn-outline btn-sm' onClick={() => act(r.id, 'PATCH', !r.approved)}>
                    {r.approved ? 'Ẩn' : 'Duyệt'}
                  </button>{' '}
                  <button type='button' className='link-btn' onClick={() => act(r.id, 'DELETE')}>Xoá</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
