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

export function AdminOrders() {
  const [token, setToken] = useState('')
  const [orders, setOrders] = useState<Order[] | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const load = async (e?: React.FormEvent) => {
    e?.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/orders', { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' })
      if (!res.ok) throw new Error(res.status === 401 ? 'Sai token' : 'Lỗi tải đơn hàng')
      setOrders((await res.json()).orders)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <form onSubmit={load} className='form inline'>
        <label className='field'>
          <span>Admin token</span>
          <input type='password' value={token} onChange={(e) => setToken(e.target.value)} autoComplete='off' />
        </label>
        <button className='btn btn-primary' disabled={!token || loading}>{loading ? 'Đang tải…' : 'Xem đơn'}</button>
      </form>
      {error && <p className='err' role='alert'>{error}</p>}
      {orders && orders.length === 0 && <p>Chưa có đơn hàng.</p>}
      {orders && orders.length > 0 && (
        <div className='table-wrap'>
          <table className='table'>
            <thead>
              <tr><th>Mã</th><th>Thời gian</th><th>Người đặt</th><th>Giao</th><th>Sản phẩm</th><th>Tổng</th></tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.code}>
                  <td>{o.code}</td>
                  <td>{new Date(o.created_at).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })}</td>
                  <td>{o.customer.name || '---'}<br />{o.customer.phone || '---'}</td>
                  <td>
                    {o.customer.recipientName || '---'} – {o.customer.recipientPhone || '---'}<br />
                    {o.customer.address}, {o.customer.district}<br />
                    {o.customer.deliveryDate} {o.customer.deliveryTime}
                    {o.customer.cardMessage && <><br /><i>Thiệp: {o.customer.cardMessage}</i></>}
                  </td>
                  <td>{o.items.map((i) => `${i.qty} × ${i.name}`).join(', ')}</td>
                  <td>{formatPrice(o.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
