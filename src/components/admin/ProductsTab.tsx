'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { formatPrice } from '@/config/site'
import { categories } from '@/data/categories'
import { isLocalPhoto, productImage, type Product } from '@/data/products'
import { slugify } from '@/lib/product-input'
import { adminFetch, isExpired } from './AdminApp'

type Form = {
  name: string
  slug: string
  category: string
  price: string
  oldPrice: string
  short: string
  details: string
  flowers: string
  size: string
  imageId: number | null
  photo?: string
  featured: boolean
  active: boolean
  sort: string
}

const empty: Form = {
  name: '', slug: '', category: categories[0].slug, price: '', oldPrice: '', short: '', details: '',
  flowers: '', size: '', imageId: null, featured: false, active: true, sort: '0'
}

const toForm = (p: Product): Form => ({
  name: p.name, slug: p.slug, category: p.category, price: String(p.price), oldPrice: p.oldPrice ? String(p.oldPrice) : '',
  short: p.short, details: p.details, flowers: p.flowers.join(', '), size: p.size, imageId: p.imageId ?? null, photo: p.photo,
  featured: Boolean(p.featured), active: p.active !== false, sort: String(p.sort ?? 0)
})

const toBody = (f: Form) => ({ ...f, price: f.price.replace(/\D/g, ''), oldPrice: f.oldPrice.replace(/\D/g, '') })

const catName = (slug: string) => categories.find((c) => c.slug === slug)?.name || '---'

export function ProductsTab({ onExpired }: { onExpired: () => void }) {
  const [products, setProducts] = useState<Product[] | null>(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('')
  const [editing, setEditing] = useState<{ original: string | null; form: Form } | null>(null)

  const fail = useCallback((err: unknown) => {
    if (isExpired(err)) return onExpired()
    setError((err as Error).message)
  }, [onExpired])

  const load = useCallback(async () => {
    setError('')
    try {
      setProducts((await adminFetch<{ products: Product[] }>('/api/admin/products')).products)
    } catch (err) {
      fail(err)
    }
  }, [fail])

  useEffect(() => {
    load()
  }, [load])

  const list = useMemo(() => {
    const key = slugify(q)
    return (products || []).filter((p) => (!cat || p.category === cat) && (!key || slugify(p.name).includes(key) || p.slug.includes(key)))
  }, [products, q, cat])

  const toggleActive = async (p: Product) => {
    try {
      await adminFetch(`/api/admin/products/${p.slug}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(toBody({ ...toForm(p), active: p.active === false }))
      })
      await load()
    } catch (err) {
      fail(err)
    }
  }

  const remove = async (p: Product) => {
    if (!window.confirm(`Xoá vĩnh viễn "${p.name}"? Không thể khôi phục. Nếu chỉ muốn tạm ngừng bán, hãy bấm "Ẩn".`)) return
    try {
      await adminFetch(`/api/admin/products/${p.slug}`, { method: 'DELETE' })
      setNotice(`Đã xoá "${p.name}"`)
      await load()
    } catch (err) {
      fail(err)
    }
  }

  if (editing) {
    return (
      <ProductForm
        original={editing.original}
        initial={editing.form}
        onCancel={() => setEditing(null)}
        onExpired={onExpired}
        onSaved={async (name) => {
          setEditing(null)
          setNotice(`Đã lưu "${name}". Trang web cập nhật sau vài giây.`)
          await load()
        }}
      />
    )
  }

  return (
    <section>
      <div className='admin-toolbar'>
        <label className='field grow'>
          <span>Tìm sản phẩm</span>
          <input type='search' value={q} onChange={(e) => setQ(e.target.value)} placeholder='Tên hoặc đường dẫn…' />
        </label>
        <label className='field'>
          <span>Danh mục</span>
          <select value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value=''>Tất cả</option>
            {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
        </label>
        <button type='button' className='btn btn-primary' onClick={() => { setNotice(''); setEditing({ original: null, form: { ...empty, category: cat || empty.category } }) }}>
          + Thêm sản phẩm
        </button>
      </div>
      {notice && <p className='ok' role='status'>{notice}</p>}
      {error && <p className='err' role='alert'>{error} <button type='button' className='link-btn' onClick={load}>Thử lại</button></p>}
      {!products ? (
        <p>Đang tải sản phẩm…</p>
      ) : list.length === 0 ? (
        <p className='empty'>{q || cat ? 'Không có sản phẩm phù hợp bộ lọc.' : 'Chưa có sản phẩm. Bấm "Thêm sản phẩm" để bắt đầu.'}</p>
      ) : (
        <div className='table-wrap'>
          <table className='table admin-products'>
            <thead>
              <tr><th>Ảnh</th><th>Tên</th><th>Danh mục</th><th>Giá</th><th>Hiển thị</th><th>Thao tác</th></tr>
            </thead>
            <tbody>
              {list.map((p) => (
                <tr key={p.slug} className={p.active === false ? 'inactive' : undefined}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <td data-label='Ảnh'><img src={productImage(p, 160)} alt='' width={56} height={56} loading='lazy' /></td>
                  <td data-label='Tên'>
                    <a href={`/san-pham/${p.slug}`} target='_blank' rel='noreferrer'>{p.name}</a>
                    {p.featured && <span className='tag'>Nổi bật</span>}
                    {!p.imageId && !isLocalPhoto(p.photo) && <span className='tag tag-muted'>Ảnh minh hoạ</span>}
                  </td>
                  <td data-label='Danh mục'>{catName(p.category)}</td>
                  <td data-label='Giá' className='nowrap'>
                    {formatPrice(p.price)}
                    {p.oldPrice && <><br /><del className='muted'>{formatPrice(p.oldPrice)}</del></>}
                  </td>
                  <td data-label='Hiển thị'>{p.active === false ? 'Đang ẩn' : 'Đang bán'}</td>
                  <td data-label='Thao tác' className='nowrap'>
                    <button type='button' className='btn btn-outline btn-sm' onClick={() => { setNotice(''); setEditing({ original: p.slug, form: toForm(p) }) }}>Sửa</button>{' '}
                    <button type='button' className='btn btn-outline btn-sm' onClick={() => toggleActive(p)}>{p.active === false ? 'Hiện' : 'Ẩn'}</button>{' '}
                    <button type='button' className='link-btn' onClick={() => remove(p)}>Xoá</button>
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

function ProductForm({
  original,
  initial,
  onCancel,
  onSaved,
  onExpired
}: {
  original: string | null
  initial: Form
  onCancel: () => void
  onSaved: (name: string) => void
  onExpired: () => void
}) {
  const [f, setF] = useState<Form>(initial)
  const [slugTouched, setSlugTouched] = useState(Boolean(original))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [serverError, setServerError] = useState('')
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((x) => ({ ...x, [k]: v }))

  const onName = (name: string) => setF((x) => ({ ...x, name, slug: slugTouched ? x.slug : slugify(name) }))

  const upload = async (file?: File) => {
    if (!file) return
    setErrors((e) => ({ ...e, imageId: '' }))
    setUploading(true)
    try {
      const fd = new FormData()
      fd.append('file', file)
      const j = await adminFetch<{ id: number }>('/api/admin/images', { method: 'POST', body: fd })
      set('imageId', j.id)
    } catch (err) {
      if (isExpired(err)) return onExpired()
      setErrors((e) => ({ ...e, imageId: (err as Error).message }))
    } finally {
      setUploading(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setServerError('')
    const req: Record<string, string> = {}
    for (const k of ['name', 'category', 'price', 'short'] as const) if (!String(f[k]).trim()) req[k] = 'Vui lòng điền đầy đủ thông tin'
    setErrors(req)
    if (Object.keys(req).length) return
    setSaving(true)
    try {
      await adminFetch(original ? `/api/admin/products/${original}` : '/api/admin/products', {
        method: original ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(toBody(f))
      })
      onSaved(f.name)
    } catch (err) {
      if (isExpired(err)) return onExpired()
      const x = err as Error & { errors?: Record<string, string> }
      setErrors(x.errors || {})
      setServerError(x.message)
    } finally {
      setSaving(false)
    }
  }

  const field = (k: keyof Form, label: string, input: React.ReactNode, required = false, hint?: string) => (
    <label className='field'>
      <span>{label}{required && <em aria-hidden='true'> *</em>}</span>
      {input}
      {hint && !errors[k] && <small className='muted'>{hint}</small>}
      {errors[k] && <small id={`${k}-err`} className='err'>{errors[k]}</small>}
    </label>
  )
  const aria = (k: keyof Form) => ({ 'aria-invalid': Boolean(errors[k]), 'aria-describedby': errors[k] ? `${k}-err` : undefined })
  const preview = f.imageId ? `/anh/${f.imageId}-${f.slug || 'anh'}.webp?w=300` : f.photo ? productImage({ slug: f.slug, photo: f.photo }, 300) : ''

  return (
    <form onSubmit={submit} className='form admin-form' noValidate>
      <h2>{original ? `Sửa: ${initial.name}` : 'Thêm sản phẩm mới'}</h2>
      <div className='admin-form-grid'>
        <div>
          {field('name', 'Tên sản phẩm', <input value={f.name} onChange={(e) => onName(e.target.value)} maxLength={120} {...aria('name')} />, true)}
          {field(
            'slug',
            'Đường dẫn (URL)',
            <input value={f.slug} onChange={(e) => { setSlugTouched(true); set('slug', slugify(e.target.value)) }} maxLength={80} {...aria('slug')} />,
            false,
            `/san-pham/${f.slug || '…'}${original && f.slug !== original ? ' — đổi URL sẽ làm mất thứ hạng Google của URL cũ' : ''}`
          )}
          {field('category', 'Danh mục', (
            <select value={f.category} onChange={(e) => set('category', e.target.value)} {...aria('category')}>
              {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          ), true)}
          <div className='row2'>
            {field('price', 'Giá bán (VNĐ)', <input inputMode='numeric' value={f.price} onChange={(e) => set('price', e.target.value.replace(/\D/g, ''))} {...aria('price')} />, true, f.price ? formatPrice(Number(f.price)) : undefined)}
            {field('oldPrice', 'Giá gốc (nếu đang giảm)', <input inputMode='numeric' value={f.oldPrice} onChange={(e) => set('oldPrice', e.target.value.replace(/\D/g, ''))} {...aria('oldPrice')} />, false, f.oldPrice ? formatPrice(Number(f.oldPrice)) : 'Để trống nếu không giảm giá')}
          </div>
          {field('short', 'Mô tả ngắn', <textarea rows={2} value={f.short} onChange={(e) => set('short', e.target.value)} maxLength={300} {...aria('short')} />, true, 'Hiện ở thẻ sản phẩm và mô tả Google (≤ 160 ký tự là đẹp nhất)')}
          {field('details', 'Mô tả chi tiết', <textarea rows={5} value={f.details} onChange={(e) => set('details', e.target.value)} maxLength={5000} />, false, 'Viết tự nhiên, nêu dịp tặng, ý nghĩa hoa — tốt cho SEO')}
          <div className='row2'>
            {field('flowers', 'Thành phần hoa', <input value={f.flowers} onChange={(e) => set('flowers', e.target.value)} placeholder='Hồng đỏ, baby trắng' />, false, 'Cách nhau bằng dấu phẩy')}
            {field('size', 'Kích thước', <input value={f.size} onChange={(e) => set('size', e.target.value)} placeholder='Cao 50cm, rộng 35cm' maxLength={120} />)}
          </div>
        </div>
        <div>
          <div className='field'>
            <span>Ảnh sản phẩm</span>
            <div className='img-drop'>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {preview ? <img src={preview} alt='Ảnh xem trước' width={300} height={300} /> : <p className='muted'>Chưa có ảnh</p>}
            </div>
            <input ref={fileRef} type='file' accept='image/jpeg,image/png,image/webp' className='visually-hidden' id='pf-file' onChange={(e) => upload(e.target.files?.[0])} />
            <div className='buy-actions'>
              <button type='button' className='btn btn-outline btn-sm' onClick={() => fileRef.current?.click()} disabled={uploading}>
                {uploading ? 'Đang tải ảnh…' : f.imageId ? 'Đổi ảnh' : 'Tải ảnh lên'}
              </button>
              {f.imageId && <button type='button' className='link-btn' onClick={() => set('imageId', null)}>Bỏ ảnh tải lên</button>}
            </div>
            <small className='muted'>JPG/PNG/WebP ≤ 10 MB. Ảnh tự cắt vuông, nén WebP 1200px.</small>
            {errors.imageId && <small className='err' role='alert'>{errors.imageId}</small>}
          </div>
          <label className='check'><input type='checkbox' checked={f.active} onChange={(e) => set('active', e.target.checked)} /> Đang bán (hiện trên web)</label>
          <label className='check'><input type='checkbox' checked={f.featured} onChange={(e) => set('featured', e.target.checked)} /> Nổi bật (hiện ở trang chủ)</label>
          {field('sort', 'Thứ tự hiển thị', <input inputMode='numeric' value={f.sort} onChange={(e) => set('sort', e.target.value.replace(/[^\d-]/g, ''))} />, false, 'Số nhỏ hiện trước')}
        </div>
      </div>
      {serverError && <p className='err' role='alert'>{serverError}</p>}
      <div className='buy-actions'>
        <button className='btn btn-primary' disabled={saving || uploading}>{saving ? 'Đang lưu…' : 'Lưu sản phẩm'}</button>
        <button type='button' className='btn btn-outline' onClick={onCancel} disabled={saving}>Huỷ</button>
      </div>
    </form>
  )
}
