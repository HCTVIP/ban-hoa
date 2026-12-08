'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { formatPrice } from '@/config/site'
import { useSite } from '../SiteContext'
import { productImage, type Product } from '@/data/products'
import { ZaloSend } from '../ZaloSend'
import { useCart } from './CartProvider'

const TIME_SLOTS = ['07:00-09:00', '09:00-11:00', '11:00-13:00', '13:00-15:00', '15:00-17:00', '17:00-19:00', '19:00-21:00']

const todayVn = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date())

type Field =
  | 'name' | 'phone' | 'email' | 'recipientName' | 'recipientPhone' | 'address'
  | 'district' | 'deliveryDate' | 'deliveryTime' | 'cardMessage' | 'note'

const REQUIRED: Field[] = ['name', 'phone', 'recipientName', 'recipientPhone', 'address', 'district', 'deliveryDate', 'deliveryTime']

export function CartView() {
  const site = useSite()
  const { items, ready, setQty, remove, clear, prune } = useCart()
  const router = useRouter()
  const [form, setForm] = useState<Record<Field, string>>({
    name: '', phone: '', email: '', recipientName: '', recipientPhone: '', address: '',
    district: '', deliveryDate: todayVn(), deliveryTime: '', cardMessage: '', note: ''
  })
  const [sameAsSender, setSameAsSender] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState('')
  const [catalog, setCatalog] = useState<Product[] | null>(null)

  useEffect(() => {
    fetch('/api/products')
      .then((r) => r.json())
      .then((j) => {
        const list: Product[] = j.products || []
        setCatalog(list)
        prune(list.map((p) => p.slug))
      })
      .catch(() => setCatalog([]))
  }, [prune])

  const lines = useMemo(
    () =>
      items
        .map((i) => ({ ...i, product: catalog?.find((p) => p.slug === i.slug) }))
        .filter((l): l is typeof l & { product: NonNullable<typeof l.product> } => Boolean(l.product)),
    [items, catalog]
  )
  const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0)
  const shipping = subtotal >= site.shipping.freeFrom || subtotal === 0 ? 0 : site.shipping.fee

  /** Tin nhắn Zalo: toàn bộ giỏ hàng + thông tin khách đã điền (nếu có) */
  const zaloMessage = () => {
    const origin = typeof window === 'undefined' ? site.url : window.location.origin
    const rows = lines.map((l, i) => `${i + 1}. ${l.product.name} × ${l.qty} – ${formatPrice(l.product.price * l.qty)}\n   ${origin}/san-pham/${l.slug}`)
    const info = sameAsSender ? { ...form, recipientName: form.name, recipientPhone: form.phone } : form
    const extra = [
      info.name && `Người đặt: ${info.name}${info.phone ? ` – ${info.phone}` : ''}`,
      info.recipientName && `Người nhận: ${info.recipientName}${info.recipientPhone ? ` – ${info.recipientPhone}` : ''}`,
      info.address && `Địa chỉ: ${info.address}${info.district ? `, ${info.district}` : ''}`,
      info.deliveryTime && `Giao: ${info.deliveryDate} ${info.deliveryTime}`,
      info.cardMessage && `Lời nhắn thiệp: ${info.cardMessage}`,
      info.note && `Ghi chú: ${info.note}`
    ].filter(Boolean)
    return [
      `Chào ${site.name}, tôi muốn đặt ${lines.reduce((n, l) => n + l.qty, 0)} sản phẩm:`,
      ...rows,
      `Tạm tính: ${formatPrice(subtotal)} · Phí giao: ${shipping ? formatPrice(shipping) : 'Miễn phí'}`,
      `Tổng cộng: ${formatPrice(subtotal + shipping)}`,
      ...(extra.length ? ['', ...extra] : [])
    ].join('\n')
  }

  const set = (k: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setServerError('')
    const data = sameAsSender ? { ...form, recipientName: form.name, recipientPhone: form.phone } : form
    const errs: Record<string, string> = {}
    for (const k of REQUIRED) if (!data[k].trim()) errs[k] = 'Vui lòng điền đầy đủ thông tin'
    setErrors(errs)
    if (Object.keys(errs).length) return

    setSubmitting(true)
    try {
      const fd = new FormData(e.currentTarget)
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customer: data, items: lines.map(({ slug, qty }) => ({ slug, qty })), website: fd.get('website') })
      })
      const json = await res.json()
      if (!res.ok) {
        setErrors(json.errors || {})
        setServerError(json.error || 'Đặt hàng không thành công')
        return
      }
      clear()
      router.push(`/dat-hang-thanh-cong?ma=${encodeURIComponent(json.code)}`)
    } catch {
      setServerError(`Lỗi kết nối. Vui lòng thử lại hoặc gọi ${site.phone}`)
    } finally {
      setSubmitting(false)
    }
  }

  if (!ready || !catalog) return <p>Đang tải giỏ hàng…</p>

  if (!lines.length) {
    return (
      <div className='empty'>
        <p>Giỏ hàng của bạn đang trống.</p>
        <Link href='/san-pham' className='btn btn-primary'>Xem mẫu hoa</Link>
      </div>
    )
  }

  const input = (k: Field, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className='field'>
      <span>
        {label}
        {REQUIRED.includes(k) && <em aria-hidden='true'> *</em>}
      </span>
      <input
        name={k}
        value={form[k]}
        onChange={set(k)}
        aria-invalid={Boolean(errors[k])}
        aria-describedby={errors[k] ? `${k}-err` : undefined}
        {...props}
      />
      {errors[k] && <small id={`${k}-err`} className='err'>{errors[k]}</small>}
    </label>
  )

  return (
    <div className='cart-layout'>
      <section aria-labelledby='cart-items'>
        <h2 id='cart-items'>Sản phẩm ({lines.length})</h2>
        <ul className='cart-list'>
          {lines.map((l) => (
            <li key={l.slug}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={productImage(l.product, 160)} alt={l.product.name} width={80} height={80} />
              <div>
                <Link href={`/san-pham/${l.slug}`}>{l.product.name}</Link>
                <p className='price'>{formatPrice(l.product.price)}</p>
              </div>
              <div className='qty'>
                <button type='button' aria-label='Giảm số lượng' onClick={() => setQty(l.slug, l.qty - 1)}>−</button>
                <span aria-live='polite'>{l.qty}</span>
                <button type='button' aria-label='Tăng số lượng' onClick={() => setQty(l.slug, l.qty + 1)}>+</button>
              </div>
              <button type='button' className='link-btn' onClick={() => remove(l.slug)}>Xoá</button>
            </li>
          ))}
        </ul>
        <dl className='totals'>
          <div><dt>Tạm tính</dt><dd>{formatPrice(subtotal)}</dd></div>
          <div><dt>Phí giao hàng</dt><dd>{shipping ? formatPrice(shipping) : 'Miễn phí'}</dd></div>
          <div className='grand'><dt>Tổng cộng</dt><dd>{formatPrice(subtotal + shipping)}</dd></div>
        </dl>
        <p className='muted'>Miễn phí giao hàng cho đơn từ {formatPrice(site.shipping.freeFrom)} quanh Hà Lam; nơi xa shop báo phí khi xác nhận.</p>
        <div className='zalo-order'>
          <p><strong>Đặt nhanh qua Zalo</strong> – gửi cả giỏ hàng cho shop qua Zalo {site.zaloPhone}, shop tư vấn và chốt đơn trong chat.</p>
          <ZaloSend text={zaloMessage} label='Gửi giỏ hàng qua Zalo' className='btn btn-zalo btn-block' />
        </div>
      </section>

      <section aria-labelledby='checkout'>
        <h2 id='checkout'>Thông tin đặt hoa</h2>
        <form onSubmit={onSubmit} noValidate className='form'>
          <fieldset>
            <legend>Người đặt</legend>
            {input('name', 'Họ tên', { autoComplete: 'name' })}
            {input('phone', 'Số điện thoại', { type: 'tel', autoComplete: 'tel', inputMode: 'tel' })}
            {input('email', 'Email (không bắt buộc)', { type: 'email', autoComplete: 'email' })}
          </fieldset>
          <fieldset>
            <legend>Người nhận</legend>
            <label className='check'>
              <input type='checkbox' checked={sameAsSender} onChange={(e) => setSameAsSender(e.target.checked)} />
              Người nhận là tôi
            </label>
            {!sameAsSender && (
              <>
                {input('recipientName', 'Họ tên người nhận')}
                {input('recipientPhone', 'SĐT người nhận', { type: 'tel', inputMode: 'tel' })}
              </>
            )}
            {input('address', 'Địa chỉ giao', { autoComplete: 'street-address' })}
            <label className='field'>
              <span>Xã / khu vực<em aria-hidden='true'> *</em></span>
              <select name='district' value={form.district} onChange={set('district')} aria-invalid={Boolean(errors.district)}>
                <option value=''>-- Chọn khu vực --</option>
                {site.areaServed.map((d) => <option key={d} value={d}>{d}</option>)}
                <option value='Khác'>Khu vực khác (shop sẽ gọi báo phí)</option>
              </select>
              {errors.district && <small className='err'>{errors.district}</small>}
            </label>
            <div className='row2'>
              {input('deliveryDate', 'Ngày giao', { type: 'date', min: todayVn() })}
              <label className='field'>
                <span>Giờ giao<em aria-hidden='true'> *</em></span>
                <select name='deliveryTime' value={form.deliveryTime} onChange={set('deliveryTime')} aria-invalid={Boolean(errors.deliveryTime)}>
                  <option value=''>-- Chọn giờ --</option>
                  {TIME_SLOTS.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
                {errors.deliveryTime && <small className='err'>{errors.deliveryTime}</small>}
              </label>
            </div>
          </fieldset>
          <fieldset>
            <legend>Lời nhắn</legend>
            <label className='field'>
              <span>Nội dung thiệp / băng rôn</span>
              <textarea name='cardMessage' rows={3} value={form.cardMessage} onChange={set('cardMessage')} maxLength={500} />
            </label>
            <label className='field'>
              <span>Ghi chú cho shop</span>
              <textarea name='note' rows={2} value={form.note} onChange={set('note')} maxLength={500} />
            </label>
          </fieldset>
          <input type='text' name='website' tabIndex={-1} autoComplete='off' className='hp' aria-hidden='true' />
          {serverError && <p className='err' role='alert'>{serverError}</p>}
          <button type='submit' className='btn btn-primary btn-block' disabled={submitting}>
            {submitting ? 'Đang gửi…' : `Đặt hàng – ${formatPrice(subtotal + shipping)}`}
          </button>
          <p className='muted'>Thanh toán khi nhận hàng hoặc chuyển khoản. Shop sẽ gọi xác nhận đơn trong ít phút.</p>
        </form>
      </section>
    </div>
  )
}
