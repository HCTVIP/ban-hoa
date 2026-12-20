'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { uploadedImage, type SiteContent } from '@/config/content'
import { adminFetch, isExpired } from './AdminApp'

type Errors = Record<string, string>

/** Đọc / ghi giá trị theo đường dẫn "shop.name", "hero.facts.0.value" */
const getAt = (o: unknown, path: string): unknown => path.split('.').reduce<unknown>((x, k) => (x as Record<string, unknown> | undefined)?.[k], o)
function setAt<T>(o: T, path: string, v: unknown): T {
  const [k, ...rest] = path.split('.')
  const src = o as Record<string, unknown> | unknown[]
  const copy = (Array.isArray(src) ? [...src] : { ...src }) as Record<string, unknown>
  copy[k] = rest.length ? setAt(copy[k], rest.join('.'), v) : v
  return copy as T
}

const USP_LABELS = ['Giao nhanh', 'Phí giao', 'Thiệp & băng rôn', 'Ảnh thực tế', 'Hoa tươi', 'Thanh toán']

export function ContentTab({ onExpired }: { onExpired: () => void }) {
  const [c, setC] = useState<SiteContent | null>(null)
  const [defaults, setDefaults] = useState<SiteContent | null>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [loadError, setLoadError] = useState('')
  const [serverError, setServerError] = useState('')
  const [notice, setNotice] = useState('')
  const [saving, setSaving] = useState(false)
  const [dirty, setDirty] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)

  const fail = useCallback(
    (err: unknown, setter: (m: string) => void) => {
      if (isExpired(err)) return onExpired()
      setter((err as Error).message)
    },
    [onExpired]
  )

  const load = useCallback(async () => {
    setLoadError('')
    try {
      const j = await adminFetch<{ content: SiteContent; defaults: SiteContent }>('/api/admin/content')
      setC(j.content)
      setDefaults(j.defaults)
      setDirty(false)
    } catch (err) {
      fail(err, setLoadError)
    }
  }, [fail])

  useEffect(() => {
    load()
  }, [load])

  // Cảnh báo khi rời trang mà chưa lưu
  useEffect(() => {
    if (!dirty) return
    const h = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', h)
    return () => window.removeEventListener('beforeunload', h)
  }, [dirty])

  const set = (path: string, v: unknown) => {
    setC((x) => (x ? setAt(x, path, v) : x))
    setDirty(true)
    setNotice('')
    if (errors[path]) setErrors((e) => ({ ...e, [path]: '' }))
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!c) return
    setServerError('')
    setNotice('')
    // Trường bắt buộc: báo ngay dưới ô (quy ước chung của web)
    const req: Errors = {}
    for (const p of ['shop.name', 'shop.phone', 'shop.zaloPhone', 'shop.street', 'shop.city', 'hero.title'])
      if (!String(getAt(c, p) ?? '').trim()) req[p] = 'Vui lòng điền đầy đủ thông tin'
    setErrors(req)
    if (Object.keys(req).length) return focusFirstError()
    setSaving(true)
    try {
      const j = await adminFetch<{ content: SiteContent }>('/api/admin/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(c)
      })
      setC(j.content)
      setDirty(false)
      setNotice('Đã lưu. Trang chủ và các trang khác cập nhật sau vài giây.')
    } catch (err) {
      const x = err as Error & { errors?: Errors }
      if (x.errors) {
        setErrors(x.errors)
        focusFirstError()
      }
      fail(err, setServerError)
    } finally {
      setSaving(false)
    }
  }

  const reset = async () => {
    setServerError('')
    setSaving(true)
    try {
      await adminFetch('/api/admin/content', { method: 'DELETE' })
      await load()
      setErrors({})
      setNotice('Đã khôi phục nội dung mặc định.')
    } catch (err) {
      fail(err, setServerError)
    } finally {
      setSaving(false)
      setConfirmReset(false)
    }
  }

  if (loadError) return <p className='err' role='alert'>{loadError} <button type='button' className='link-btn' onClick={load}>Thử lại</button></p>
  if (!c || !defaults) return <p className='muted'>Đang tải nội dung…</p>

  const field = (path: string, label: string, opts: { required?: boolean; long?: boolean; hint?: string; inputMode?: 'numeric' | 'tel' | 'email'; type?: string } = {}) => {
    const id = `ct-${path.replace(/\./g, '-')}`
    const err = errors[path]
    const value = String(getAt(c, path) ?? '')
    const placeholder = String(getAt(defaults, path) ?? '')
    const common = {
      id,
      value,
      placeholder,
      'aria-invalid': Boolean(err),
      'aria-describedby': err ? `${id}-err` : opts.hint ? `${id}-hint` : undefined,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        set(path, opts.inputMode === 'numeric' ? Number(e.target.value.replace(/\D/g, '') || 0) : e.target.value)
    }
    return (
      <label className='field' htmlFor={id}>
        <span>{label}{opts.required && <em aria-hidden='true'> *</em>}</span>
        {opts.long ? <textarea rows={3} {...common} /> : <input type={opts.type || 'text'} inputMode={opts.inputMode} {...common} />}
        {opts.hint && !err && <small id={`${id}-hint`} className='muted'>{opts.hint}</small>}
        {err && <small id={`${id}-err`} className='err'>{err}</small>}
      </label>
    )
  }

  return (
    <form onSubmit={save} className='form content-form' noValidate>
      <p className='muted'>
        Sửa nội dung rồi bấm <strong>Lưu nội dung</strong>. Ô để trống phần không bắt buộc sẽ ẩn mục đó trên trang (chữ mờ trong ô là nội dung mặc định).
      </p>

      <fieldset>
        <legend>Thông tin shop</legend>
        <p className='muted'>Hiện ở đầu trang, chân trang, trang Liên hệ, giỏ hàng và dữ liệu Google trên mọi trang.</p>
        <div className='content-grid'>
          {field('shop.name', 'Tên shop', { required: true })}
          {field('shop.logoSub', 'Dòng nhỏ dưới tên (logo)')}
          {field('shop.phone', 'Hotline', { required: true, inputMode: 'tel' })}
          {field('shop.zaloPhone', 'Số Zalo nhận đơn', { required: true, inputMode: 'tel' })}
          {field('shop.email', 'Email', { inputMode: 'email', type: 'email' })}
          {field('shop.street', 'Địa chỉ (thôn, đường)', { required: true })}
          {field('shop.district', 'Huyện / thị xã')}
          {field('shop.city', 'Tỉnh / thành phố', { required: true })}
          {field('shop.hoursDays', 'Ngày mở cửa')}
          <div className='row2'>
            {field('shop.opens', 'Mở cửa', { hint: 'Dạng 07:00' })}
            {field('shop.closes', 'Đóng cửa', { hint: 'Dạng 21:00' })}
          </div>
          {field('shop.shippingFee', 'Phí giao (₫)', { inputMode: 'numeric' })}
          {field('shop.freeFrom', 'Miễn phí giao cho đơn từ (₫)', { inputMode: 'numeric' })}
        </div>
        {field('shop.footerQuote', 'Câu trích ở chân trang', { long: true })}
      </fieldset>

      <fieldset>
        <legend>Chi nhánh / địa chỉ khác</legend>
        <p className='muted'>Ngoài địa chỉ chính ở trên. Hiện ở chân trang, trang Liên hệ và dữ liệu Google. Dòng không có địa chỉ sẽ bị bỏ khi lưu. Tối đa 10.</p>
        {c.branches.length === 0 && <p className='muted'>Chưa có chi nhánh nào.</p>}
        <ol className='content-faqs'>
          {c.branches.map((_, i) => (
            <li key={i}>
              <div className='content-grid'>
                {field(`branches.${i}.name`, `Chi nhánh ${i + 1} – tên`)}
                {field(`branches.${i}.phone`, 'Số điện thoại riêng', { inputMode: 'tel', hint: 'Để trống = dùng hotline chung' })}
                {field(`branches.${i}.street`, 'Địa chỉ (thôn, đường)')}
                {field(`branches.${i}.district`, 'Huyện / thị xã')}
                {field(`branches.${i}.city`, 'Tỉnh / thành phố')}
              </div>
              <div className='content-faq-actions'>
                <button type='button' className='link-btn' disabled={i === 0} onClick={() => set('branches', move(c.branches, i, i - 1))}>Lên</button>
                <button type='button' className='link-btn' disabled={i === c.branches.length - 1} onClick={() => set('branches', move(c.branches, i, i + 1))}>Xuống</button>
                <button type='button' className='link-btn danger' onClick={() => set('branches', c.branches.filter((__, k) => k !== i))}>Xoá chi nhánh</button>
              </div>
            </li>
          ))}
        </ol>
        {c.branches.length < 10 && (
          <button type='button' className='btn btn-outline btn-sm' onClick={() => set('branches', [...c.branches, { name: '', street: '', district: '', city: '', phone: '' }])}>+ Thêm chi nhánh</button>
        )}
      </fieldset>

      <fieldset>
        <legend>Đầu trang chủ (hero)</legend>
        <div className='content-grid content-grid-img'>
          <div>
            {field('hero.kicker', 'Dòng nhỏ phía trên tiêu đề')}
            {field('hero.title', 'Tiêu đề lớn', { required: true })}
            {field('hero.highlight', 'Cụm từ in nghiêng trong tiêu đề', { hint: 'Phải nằm trong tiêu đề, ví dụ: mỗi sáng' })}
            {field('hero.lead', 'Đoạn giới thiệu', { long: true })}
            {field('hero.ctaLabel', 'Chữ trên nút chính')}
          </div>
          <ImagePick label='Ảnh lớn đầu trang' value={c.hero.imageId} onChange={(id) => set('hero.imageId', id)} onExpired={onExpired} />
        </div>
        <p className='content-sub'>3 số liệu dưới nút</p>
        <div className='content-grid content-grid-3'>
          {c.hero.facts.map((_, i) => (
            <div key={i} className='content-pair'>
              {field(`hero.facts.${i}.value`, `Số liệu ${i + 1}`)}
              {field(`hero.facts.${i}.label`, 'Chú thích')}
            </div>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Tiêu đề các khối</legend>
        <p className='muted'>Nhãn nhỏ (chữ in hoa phía trên) để trống thì ẩn.</p>
        <div className='content-grid'>
          {field('sections.catsEyebrow', 'Danh mục – nhãn nhỏ')}
          {field('sections.catsTitle', 'Danh mục – tiêu đề')}
          {field('sections.featuredEyebrow', 'Mẫu nổi bật – nhãn nhỏ')}
          {field('sections.featuredTitle', 'Mẫu nổi bật – tiêu đề')}
          {field('sections.uspEyebrow', 'Lời hứa – nhãn nhỏ')}
          {field('sections.uspTitle', 'Lời hứa – tiêu đề')}
          {field('sections.areasEyebrow', 'Khu vực giao – nhãn nhỏ')}
          {field('sections.areasTitle', 'Khu vực giao – tiêu đề')}
          {field('sections.blogEyebrow', 'Cẩm nang – nhãn nhỏ')}
          {field('sections.blogTitle', 'Cẩm nang – tiêu đề')}
          {field('sections.faqEyebrow', 'Hỏi đáp – nhãn nhỏ')}
          {field('sections.faqTitle', 'Hỏi đáp – tiêu đề')}
        </div>
        {field('sections.faqNote', 'Hỏi đáp – dòng gợi ý (số hotline tự thêm phía sau)')}
      </fieldset>

      <fieldset>
        <legend>Lời hứa của tiệm (6 ô)</legend>
        <p className='muted'>Hiện ở trang chủ và các trang khu vực giao.</p>
        <div className='content-grid content-grid-3'>
          {c.usps.map((_, i) => (
            <div key={i} className='content-pair'>
              {field(`usps.${i}.title`, `Ô ${i + 1}: ${USP_LABELS[i]}`)}
              {field(`usps.${i}.desc`, 'Mô tả', { long: true })}
            </div>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Về tiệm</legend>
        <div className='content-grid content-grid-img'>
          <div>
            {field('story.eyebrow', 'Nhãn nhỏ')}
            {field('story.title', 'Tiêu đề')}
            {field('story.quote', 'Câu trích (in nghiêng)', { long: true })}
            {field('story.body1', 'Đoạn 1', { long: true })}
            {field('story.body2', 'Đoạn 2', { long: true, hint: 'Đoạn này ẩn trên điện thoại cho gọn' })}
          </div>
          <ImagePick label='Ảnh khối Về tiệm' value={c.story.imageId} onChange={(id) => set('story.imageId', id)} onExpired={onExpired} emptyText='Đang dùng ảnh một mẫu hoa' />
        </div>
      </fieldset>

      <fieldset>
        <legend>Câu hỏi thường gặp</legend>
        {c.faqs.length === 0 && <p className='muted'>Chưa có câu hỏi – khối Hỏi đáp chỉ còn tiêu đề.</p>}
        <ol className='content-faqs'>
          {c.faqs.map((_, i) => (
            <li key={i}>
              {field(`faqs.${i}.q`, `Câu hỏi ${i + 1}`)}
              {field(`faqs.${i}.a`, 'Trả lời', { long: true })}
              <div className='content-faq-actions'>
                <button type='button' className='link-btn' disabled={i === 0} onClick={() => set('faqs', move(c.faqs, i, i - 1))}>Lên</button>
                <button type='button' className='link-btn' disabled={i === c.faqs.length - 1} onClick={() => set('faqs', move(c.faqs, i, i + 1))}>Xuống</button>
                <button type='button' className='link-btn danger' onClick={() => set('faqs', c.faqs.filter((__, k) => k !== i))}>Xoá câu này</button>
              </div>
            </li>
          ))}
        </ol>
        {c.faqs.length < 12 && (
          <button type='button' className='btn btn-outline btn-sm' onClick={() => set('faqs', [...c.faqs, { q: '', a: '' }])}>+ Thêm câu hỏi</button>
        )}
        <small className='muted content-faq-note'>Câu hỏi để trống sẽ bị bỏ khi lưu. Tối đa 12 câu.</small>
      </fieldset>

      <div className='content-savebar'>
        <div className='content-savebar-msg' aria-live='polite'>
          {serverError && <span className='err' role='alert'>{serverError}</span>}
          {!serverError && notice && <span className='ok'>{notice}</span>}
          {!serverError && !notice && dirty && <span className='muted'>Có thay đổi chưa lưu</span>}
        </div>
        {confirmReset ? (
          <span className='content-reset-confirm'>
            Xoá mọi chỉnh sửa, quay về mặc định?{' '}
            <button type='button' className='link-btn danger' onClick={reset} disabled={saving}>Đồng ý</button>{' '}
            <button type='button' className='link-btn' onClick={() => setConfirmReset(false)}>Huỷ</button>
          </span>
        ) : (
          <button type='button' className='link-btn' onClick={() => setConfirmReset(true)} disabled={saving}>Khôi phục mặc định</button>
        )}
        <a className='btn btn-outline' href='/' target='_blank' rel='noopener'>Xem trang chủ</a>
        <button className='btn btn-primary' disabled={saving}>{saving ? 'Đang lưu…' : 'Lưu nội dung'}</button>
      </div>
    </form>
  )
}

/** Đưa con trỏ tới ô lỗi đầu tiên (sau khi React vẽ lại) */
function focusFirstError() {
  requestAnimationFrame(() => (document.querySelector<HTMLElement>('.content-form [aria-invalid="true"]'))?.focus())
}

function move<T>(arr: T[], from: number, to: number) {
  const copy = [...arr]
  const [x] = copy.splice(from, 1)
  copy.splice(to, 0, x)
  return copy
}

function ImagePick({
  label,
  value,
  onChange,
  onExpired,
  emptyText = 'Đang dùng ảnh mặc định'
}: {
  label: string
  value: number | null
  onChange: (id: number | null) => void
  onExpired: () => void
  emptyText?: string
}) {
  const fileRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  const upload = async (file?: File) => {
    if (!file) return
    setError('')
    setUploading(true)
    try {
      const fd = new FormData()
      fd.append('file', file)
      const j = await adminFetch<{ id: number }>('/api/admin/images', { method: 'POST', body: fd })
      onChange(j.id)
    } catch (err) {
      if (isExpired(err)) return onExpired()
      setError((err as Error).message)
    } finally {
      setUploading(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  return (
    <div className='field'>
      <span>{label}</span>
      <div className='img-drop'>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {value ? <img src={uploadedImage(value, 600)} alt='Ảnh xem trước' width={300} height={300} /> : <p className='muted'>{emptyText}</p>}
      </div>
      <input ref={fileRef} type='file' accept='image/jpeg,image/png,image/webp' className='visually-hidden' tabIndex={-1} onChange={(e) => upload(e.target.files?.[0])} />
      <div className='buy-actions'>
        <button type='button' className='btn btn-outline btn-sm' onClick={() => fileRef.current?.click()} disabled={uploading}>
          {uploading ? 'Đang tải ảnh…' : value ? 'Đổi ảnh' : 'Tải ảnh lên'}
        </button>
        {value && <button type='button' className='link-btn' onClick={() => onChange(null)}>Dùng ảnh mặc định</button>}
      </div>
      <small className='muted'>JPG/PNG/WebP ≤ 10 MB. Ảnh tự cắt vuông, nén WebP.</small>
      {error && <small className='err' role='alert'>{error}</small>}
    </div>
  )
}
