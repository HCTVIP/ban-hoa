'use client'

import { useCallback, useEffect, useState } from 'react'
import { formatPrice } from '@/config/site'
import { adminFetch, fmtTime, isExpired } from './AdminApp'

interface Order {
  code: string
  customer: Record<string, string>
  items: { name: string; qty: number; price: number }[]
  total: number
  status: string
  created_at: string
}

const STATUS: Record<string, string> = {
  new: 'Mới',
  confirmed: 'Đã xác nhận',
  delivering: 'Đang giao',
  done: 'Hoàn thành',
  cancelled: 'Đã huỷ'
}

const show = (v?: string) => (v && v.trim() ? v : '---')

export function OrdersTab({ onExpired }: { onExpired: () => void }) {
  const [orders, setOrders] = useState<Order[] | null>(null)
  const [filter, setFilter] = useState('')
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setError('')
    try {
      setOrders((await adminFetch<{ orders: Order[] }>('/api/orders')).orders)
    } catch (err) {
      if (isExpired(err)) return onExpired()
      setError((err as Error).message)
    }
  }, [onExpired])

  useEffect(() => {
    load()
  }, [load])

  const setStatus = async (code: string, status: string) => {
    try {
      await adminFetch(`/api/orders/${encodeURIComponent(code)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      })
      setOrders((list) => list?.map((o) => (o.code === code ? { ...o, status } : o)) ?? null)
    } catch (err) {
      if (isExpired(err)) return onExpired()
      setError((err as Error).message)
    }
  }

  if (error) return <p className='err' role='alert'>{error} <button type='button' className='link-btn' onClick={load}>Thử lại</button></p>
  if (!orders) return <p>Đang tải đơn hàng…</p>

  const list = filter ? orders.filter((o) => (o.status || 'new') === filter) : orders
  return (
    <section>
      <div className='admin-toolbar'>
        <label className='field'>
          <span>Trạng thái</span>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value=''>Tất cả ({orders.length})</option>
            {Object.entries(STATUS).map(([k, v]) => (
              <option key={k} value={k}>{v} ({orders.filter((o) => (o.status || 'new') === k).length})</option>
            ))}
          </select>
        </label>
        <button type='button' className='btn btn-outline btn-sm' onClick={load}>Tải lại</button>
      </div>
      {list.length === 0 ? (
        <p className='empty'>{filter ? 'Không có đơn ở trạng thái này.' : 'Chưa có đơn hàng.'}</p>
      ) : (
        <div className='table-wrap'>
          <table className='table'>
            <thead>
              <tr><th>Mã</th><th>Thời gian</th><th>Người đặt</th><th>Giao</th><th>Sản phẩm</th><th>Tổng</th><th>Trạng thái</th></tr>
            </thead>
            <tbody>
              {list.map((o) => (
                <tr key={o.code}>
                  <td data-label='Mã'>{o.code}</td>
                  <td data-label='Thời gian'>{fmtTime(o.created_at)}</td>
                  <td data-label='Người đặt'>{show(o.customer.name)}<br /><a href={`tel:${o.customer.phone}`}>{show(o.customer.phone)}</a></td>
                  <td data-label='Giao'>
                    {show(o.customer.recipientName)} – {show(o.customer.recipientPhone)}<br />
                    {show(o.customer.address)}, {show(o.customer.district)}<br />
                    {show(o.customer.deliveryDate)} {o.customer.deliveryTime}
                    {o.customer.cardMessage && <><br /><i>Thiệp: {o.customer.cardMessage}</i></>}
                    {o.customer.note && <><br /><i>Ghi chú: {o.customer.note}</i></>}
                  </td>
                  <td data-label='Sản phẩm'>{o.items.map((i) => `${i.qty} × ${i.name}`).join(', ')}</td>
                  <td data-label='Tổng'>{formatPrice(o.total)}</td>
                  <td data-label='Trạng thái'>
                    <select aria-label={`Trạng thái đơn ${o.code}`} value={o.status || 'new'} onChange={(e) => setStatus(o.code, e.target.value)} className={`status status-${o.status || 'new'}`}>
                      {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
