'use client'

import { useCallback, useEffect, useState } from 'react'
import { ProductsTab } from './ProductsTab'
import { OrdersTab } from './OrdersTab'
import { ReviewsTab } from './ReviewsTab'
import { ContentTab } from './ContentTab'
import { ThemeTab } from './ThemeTab'
import { PAGES, VisualEditor } from './VisualEditor'

type Tab = 'visual' | 'content' | 'pages' | 'theme' | 'products' | 'orders' | 'reviews'

/** fetch cho trang quản trị: gửi cookie phiên, ném lỗi có thông điệp tiếng Việt */
export async function adminFetch<T = Record<string, unknown>>(url: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(url, { cache: 'no-store', credentials: 'same-origin', ...init })
  const json = await res.json().catch(() => ({}))
  if (!res.ok) {
    const err = new Error(json.error || 'Thao tác thất bại') as Error & { status?: number; errors?: Record<string, string> }
    err.status = res.status
    err.errors = json.errors
    throw err
  }
  return json as T
}

export function AdminApp() {
  const [state, setState] = useState<'checking' | 'login' | 'in'>('checking')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [tab, setTab] = useState<Tab>('visual')
  const [page, setPage] = useState('/')

  useEffect(() => {
    adminFetch<{ admin: boolean }>('/api/admin/me')
      .then((j) => setState(j.admin ? 'in' : 'login'))
      .catch(() => setState('login'))
  }, [])

  const onExpired = useCallback(() => {
    setState('login')
    setError('Phiên đăng nhập đã hết, vui lòng đăng nhập lại')
  }, [])

  const login = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!password) return setError('Vui lòng điền đầy đủ thông tin')
    setBusy(true)
    try {
      await adminFetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      })
      setPassword('')
      setState('in')
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const logout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' })
    setState('login')
  }

  if (state === 'checking') return <div className='admin-wrap'><p>Đang kiểm tra đăng nhập…</p></div>

  if (state === 'login') {
    return (
      <div className='admin-wrap'>
      <a href='/' className='admin-back'>← Về trang web</a>
      <form onSubmit={login} className='form admin-login' noValidate>
        <h1>Đăng nhập quản trị</h1>
        <label className='field'>
          <span>Mật khẩu quản trị<em aria-hidden='true'> *</em></span>
          <input
            type='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete='current-password'
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'login-err' : undefined}
            autoFocus
          />
          {error && <small id='login-err' className='err' role='alert'>{error}</small>}
        </label>
        <button className='btn btn-primary btn-block' disabled={busy}>{busy ? 'Đang đăng nhập…' : 'Đăng nhập'}</button>
        <p className='muted'>Mật khẩu là biến môi trường <code>PASSWORD</code> trên Render.</p>
      </form>
      </div>
    )
  }

  return (
    <div>
      <div className='admin-bar'>
        <div className='admin-bar-in'>
          <strong className='admin-bar-title'>Quản trị cửa hàng</strong>
          <span className='admin-bar-actions'>
            <a href='/' className='btn btn-outline btn-sm'>Xem trang web ↗</a>
            <button type='button' className='btn btn-outline btn-sm' onClick={logout}>Đăng xuất</button>
          </span>
        </div>
      </div>
      <div className='admin-wrap'>
      <div className='tabs' role='tablist'>
        {PAGES.map((p) => (
          <button key={p.href} type='button' role='tab' aria-selected={tab === 'visual' && page === p.href} onClick={() => { setPage(p.href); setTab('visual') }}>{p.label}</button>
        ))}
        <button type='button' role='tab' aria-selected={tab === 'theme'} onClick={() => setTab('theme')}>Giao diện</button>
        <button type='button' role='tab' aria-selected={tab === 'products'} onClick={() => setTab('products')}>Sản phẩm</button>
        <button type='button' role='tab' aria-selected={tab === 'orders'} onClick={() => setTab('orders')}>Đơn hàng</button>
        <button type='button' role='tab' aria-selected={tab === 'reviews'} onClick={() => setTab('reviews')}>Đánh giá</button>
      </div>
      {(tab === 'content' || tab === 'pages') && (
        <p><button type='button' className='link-btn' onClick={() => setTab('visual')}>← Quay lại sửa trực tiếp</button></p>
      )}
      {tab === 'visual' && <VisualEditor onExpired={onExpired} openTab={setTab} page={page} onPage={setPage} />}
      {tab === 'content' && <ContentTab onExpired={onExpired} />}
      {tab === 'pages' && <ContentTab onExpired={onExpired} section='pages' />}
      {tab === 'theme' && <ThemeTab onExpired={onExpired} />}
      {tab === 'products' && <ProductsTab onExpired={onExpired} />}
      {tab === 'orders' && <OrdersTab onExpired={onExpired} />}
      {tab === 'reviews' && <ReviewsTab onExpired={onExpired} />}
      </div>
    </div>
  )
}

export const isExpired = (err: unknown) => (err as { status?: number }).status === 401
export const fmtTime = (s: string) => new Date(s).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })
