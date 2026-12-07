'use client'

import { useState } from 'react'
import { formatPrice } from '@/config/site'

interface Order {
  code: string
  customer: Record<string, string>
  items: { name: string; qty: number; price: number }[]
  total: number
  status: string
  created_at: string
}

interface Review {
  id: number
  product_slug: string | null
  name: string
  rating: number
  content: string
  approved: boolean
  created_at: string
}

const fmtTime = (s: string) => new Date(s).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })

export function AdminOrders() {
  const [token, setToken] = useState('')
  const [tab, setTab] = useState<'orders' | 'reviews'>('orders')
  const [orders, setOrders] = useState<Order[] | null>(null)
  const [reviews, setReviews] = useState<Review[] | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const auth = { Authorization: `Bearer ${token}` }

  const load = async (e?: React.FormEvent) => {
    e?.preventDefault()
    setError('')
    setLoading(true)
    try {
      const [o, r] = await Promise.all([
        fetch('/api/orders', { headers: auth, cache: 'no-store' }),
        fetch('/api/reviews?all=1', { headers: auth, cache: 'no-store' })
      ])
      if (o.status === 401 || r.status === 401) throw new Error('Sai token')
      if (!o.ok || !r.ok) throw new Error('Lỗi tải dữ liệu')
      setOrders((await o.json()).orders)
      setReviews((await r.json()).reviews)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  const act = async (id: number, method: 'PATCH' | 'DELETE', approved?: boolean) => {
    if (method === 'DELETE' && !confirm('Xoá đánh giá này?')) return
    const res = await fetch(`/api/reviews/${id}`, {
      method,
      headers: { ...auth, 'Content-Type': 'application/json' },
      body: method === 'PATCH' ? JSON.stringify({ approved }) : undefined
    })
    if (!res.ok) return setError('Thao tác thất bại')
    await load()
  }

  const pending = reviews?.filter((r) => !r.approved).length || 0

  return (
    <div>
      <form onSubmit={load} className='form inline'>
        <label className='field'>
          <span>Admin token</span>
          <input type='password' value={token} onChange={(e) => setToken(e.target.value)} autoComplete='off' />
        </label>
        <button className='btn btn-primary' disabled={!token || loading}>{loading ? 'Đang tải…' : 'Tải dữ liệu'}</button>
      </form>
      {error && <p className='err' role='alert'>{error}</p>}

      {orders && reviews && (
        <>
          <div className='tabs' role='tablist'>
            <button type='button' role='tab' aria-selected={tab === 'orders'} onClick={() => setTab('orders')}>Đơn hàng ({orders.length})</button>
            <button type='button' role='tab' aria-selected={tab === 'reviews'} onClick={() => setTab('reviews')}>Đánh giá ({pending} chờ duyệt)</button>
          </div>

          {tab === 'orders' && (orders.length === 0 ? <p>Chưa có đơn hàng.</p> : (
            <div className='table-wrap'>
              <table className='table'>
                <thead>
                  <tr><th>Mã</th><th>Thời gian</th><th>Người đặt</th><th>Giao</th><th>Sản phẩm</th><th>Tổng</th></tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.code}>
                      <td>{o.code}</td>
                      <td>{fmtTime(o.created_at)}</td>
                      <td>{o.customer.name || '---'}<br />{o.customer.phone || '---'}</td>
                      <td>
                        {o.customer.recipientName || '---'} – {o.customer.recipientPhone || '---'}<br />
                        {o.customer.address}, {o.customer.district}<br />
                        {o.customer.deliveryDate} {o.customer.deliveryTime}
                        {o.customer.cardMessage && <><br /><i>Thiệp: {o.customer.cardMessage}</i></>}
                        {o.customer.note && <><br /><i>Ghi chú: {o.customer.note}</i></>}
                      </td>
                      <td>{o.items.map((i) => `${i.qty} × ${i.name}`).join(', ')}</td>
                      <td>{formatPrice(o.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}

          {tab === 'reviews' && (reviews.length === 0 ? <p>Chưa có đánh giá.</p> : (
            <div className='table-wrap'>
              <table className='table'>
                <thead>
                  <tr><th>Trạng thái</th><th>Thời gian</th><th>Sản phẩm</th><th>Khách</th><th>Sao</th><th>Nội dung</th><th>Thao tác</th></tr>
                </thead>
                <tbody>
                  {reviews.map((r) => (
                    <tr key={r.id}>
                      <td>{r.approved ? '✅ Đã duyệt' : '⏳ Chờ duyệt'}</td>
                      <td>{fmtTime(r.created_at)}</td>
                      <td>{r.product_slug || '---'}</td>
                      <td>{r.name}</td>
                      <td>{r.rating}★</td>
                      <td>{r.content}</td>
                      <td>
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
          ))}
        </>
      )}
    </div>
  )
}
