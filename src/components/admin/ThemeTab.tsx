'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { uploadedImage, type SiteContent } from '@/config/content'
import { defaultTheme, FONTS, RADII, THEME_PRESETS, themeVars, type FontKey, type RadiusKey, type Theme } from '@/config/theme'
import { adminFetch, isExpired } from './AdminApp'

const HEX = /^#[0-9a-f]{6}$/i

const COLORS: { key: 'brand' | 'navy' | 'text' | 'heading' | 'heroTitle' | 'nav' | 'topbar' | 'footer' | 'topbarBg' | 'footerBg' | 'ticker' | 'cta' | 'muted' | 'eyebrow' | 'buttonText' | 'teal' | 'yellow' | 'paper'; label: string; hint: string }[] = [
  { key: 'brand', label: 'Màu chủ đạo', hint: 'Nút chính, giá, điểm nhấn' },
  { key: 'text', label: 'Màu chữ nội dung', hint: 'Đoạn văn, mô tả, đường viền' },
  { key: 'heading', label: 'Màu tiêu đề', hint: 'Các tiêu đề lớn trong trang' },
  { key: 'heroTitle', label: 'Màu tiêu đề đầu trang chủ', hint: 'Dòng chữ lớn ở đầu trang chủ' },
  { key: 'nav', label: 'Màu chữ menu & tên shop', hint: 'Menu và tên shop ở đầu trang' },
  { key: 'topbarBg', label: 'Màu nền thanh trên cùng', hint: 'Dải mỏng trên cùng của trang' },
  { key: 'topbar', label: 'Màu chữ thanh trên cùng', hint: 'Dải chữ trên cùng của trang' },
  { key: 'footerBg', label: 'Màu nền chân trang', hint: 'Nền khối chân trang' },
  { key: 'footer', label: 'Màu chữ chân trang', hint: 'Chữ ở chân trang' },
  { key: 'cta', label: 'Màu chữ dải kêu gọi', hint: 'Dải "Đặt hoa hôm nay, giao tận nơi" cuối trang' },
  { key: 'muted', label: 'Màu chữ phụ', hint: 'Mô tả nhỏ, chú thích, đường dẫn' },
  { key: 'eyebrow', label: 'Màu nhãn nhỏ in hoa', hint: 'Chữ nhỏ phía trên các tiêu đề' },
  { key: 'buttonText', label: 'Màu chữ trên nút chính', hint: 'Chữ trong nút Đặt hoa, Chọn mẫu hoa…' },
  { key: 'ticker', label: 'Màu chữ dải chạy ngang', hint: 'Dải tên danh mục chạy ngang dưới đầu trang chủ' },
  { key: 'navy', label: 'Màu nút tối & dải chạy ngang', hint: 'Nền nút Giỏ hàng, nút tối, dải tên danh mục chạy ngang' },
  { key: 'teal', label: 'Màu nút phụ', hint: 'Nút Giỏ hàng, nút Thêm' },
  { key: 'yellow', label: 'Màu dải kêu gọi', hint: 'Dải "Đặt hoa hôm nay…" cuối trang' },
  { key: 'paper', label: 'Màu nền trang', hint: 'Nền các trang' }
]

export function ThemeTab({ onExpired }: { onExpired: () => void }) {
  const [content, setContent] = useState<SiteContent | null>(null)
  const [t, setT] = useState<Theme>(defaultTheme)
  const [dirty, setDirty] = useState(false)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [loadError, setLoadError] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const fail = useCallback(
    (err: unknown) => {
      if (isExpired(err)) return onExpired()
      setError((err as Error).message)
    },
    [onExpired]
  )

  const load = useCallback(async () => {
    setLoadError('')
    try {
      const j = await adminFetch<{ content: SiteContent }>('/api/admin/content')
      setContent(j.content)
      setT(j.content.theme)
      setDirty(false)
    } catch (err) {
      if (isExpired(err)) return onExpired()
      setLoadError((err as Error).message)
    }
  }, [onExpired])

  useEffect(() => {
    load()
  }, [load])

  useEffect(() => {
    if (!dirty) return
    const h = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', h)
    return () => window.removeEventListener('beforeunload', h)
  }, [dirty])

  const patch = (p: Partial<Theme>) => {
    setT((x) => ({ ...x, ...p }))
    setDirty(true)
    setNotice('')
  }

  const invalid = COLORS.filter((c) => !HEX.test(t[c.key]))

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content || invalid.length) return
    setError('')
    setNotice('')
    setSaving(true)
    try {
      const j = await adminFetch<{ content: SiteContent }>('/api/admin/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...content, theme: t })
      })
      setContent(j.content)
      setT(j.content.theme)
      setDirty(false)
      setNotice('Đã lưu. Giao diện mới hiện trên web sau vài giây (tải lại trang để thấy).')
    } catch (err) {
      fail(err)
    } finally {
      setSaving(false)
    }
  }

  const uploadBg = async (file?: File) => {
    if (!file) return
    setError('')
    setUploading(true)
    try {
      const fd = new FormData()
      fd.append('file', file)
      const j = await adminFetch<{ id: number }>('/api/admin/images?mode=bg', { method: 'POST', body: fd })
      patch({ bgImageId: j.id })
    } catch (err) {
      fail(err)
    } finally {
      setUploading(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  if (loadError) return <p className='err' role='alert'>{loadError} <button type='button' className='link-btn' onClick={load}>Thử lại</button></p>
  if (!content) return <p className='muted'>Đang tải giao diện…</p>

  const preview = {
    ...themeVars(t),
    fontFamily: 'var(--sans)',
    color: 'var(--ink)',
    background: 'var(--paper)'
  } as React.CSSProperties

  return (
    <form onSubmit={save} className='form' noValidate>
      <p className='muted'>
        Chỉnh màu, font chữ, bo góc và hình nền cho toàn bộ web. Xem thử ở khung <strong>Xem trước</strong> rồi bấm <strong>Lưu giao diện</strong>.
      </p>

      <fieldset>
        <legend>Bộ màu dựng sẵn</legend>
        <div className='preset-list'>
          {THEME_PRESETS.map((p) => (
            <button key={p.name} type='button' className='preset' onClick={() => patch({ ...p.colors, text: p.colors.navy, heading: p.colors.navy, ...(p.font ? { font: p.font } : {}), ...(p.radius ? { radius: p.radius } : {}) })}>
              <i style={{ background: p.colors.brand }} />
              <i style={{ background: p.colors.navy }} />
              <i style={{ background: p.colors.teal }} />
              <i style={{ background: p.colors.yellow }} />
              {p.name}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Màu sắc</legend>
        <div className='theme-grid'>
          {COLORS.map((c) => {
            const bad = !HEX.test(t[c.key])
            return (
              <div className='field' key={c.key}>
                <span>{c.label}</span>
                <div className='color-field'>
                  <input
                    type='color'
                    aria-label={`Chọn ${c.label}`}
                    value={HEX.test(t[c.key]) ? t[c.key] : '#000000'}
                    onChange={(e) => patch({ [c.key]: e.target.value })}
                  />
                  <input
                    type='text'
                    aria-label={`Mã màu ${c.label}`}
                    value={t[c.key]}
                    maxLength={7}
                    aria-invalid={bad}
                    onChange={(e) => patch({ [c.key]: e.target.value.trim() })}
                  />
                </div>
                {bad ? <small className='err'>Mã màu dạng #RRGGBB, ví dụ #ff7a22</small> : <small className='muted'>{c.hint}</small>}
              </div>
            )
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend>Font chữ</legend>
        <div className='font-list'>
          {(Object.keys(FONTS) as FontKey[]).map((k) => (
            <button key={k} type='button' className='choice' aria-pressed={t.font === k} onClick={() => patch({ font: k })}>
              <strong style={{ fontFamily: `${FONTS[k].css}, sans-serif` }}>Hoa tươi giao tận nơi</strong>
              <span>{FONTS[k].label}</span>
              <small>{FONTS[k].note}</small>
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Bo góc nút & thẻ</legend>
        <div className='radius-list'>
          {(Object.keys(RADII) as RadiusKey[]).map((k) => (
            <button key={k} type='button' className='choice' aria-pressed={t.radius === k} onClick={() => patch({ radius: k })}>
              <strong>{RADII[k].label}</strong>
              <small>Nút {RADII[k].sm}, thẻ {RADII[k].lg}</small>
              <span className='radius-demo' style={{ borderRadius: RADII[k].sm }} aria-hidden='true'>Nút</span>
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Hình nền trang</legend>
        <div className='bg-drop'>
          {t.bgImageId ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`${uploadedImage(t.bgImageId, 600).replace('.webp', '-nen.webp')}&fit=inside`} alt='Ảnh nền đang dùng' />
          ) : (
            <p className='muted'>Chưa dùng ảnh nền (chỉ dùng màu nền ở trên).</p>
          )}
        </div>
        <input ref={fileRef} type='file' accept='image/jpeg,image/png,image/webp' className='visually-hidden' tabIndex={-1} onChange={(e) => uploadBg(e.target.files?.[0])} />
        <div className='buy-actions'>
          <button type='button' className='btn btn-outline btn-sm' onClick={() => fileRef.current?.click()} disabled={uploading}>
            {uploading ? 'Đang tải ảnh…' : t.bgImageId ? 'Đổi ảnh nền' : 'Tải ảnh nền lên'}
          </button>
          {t.bgImageId && <button type='button' className='link-btn' onClick={() => patch({ bgImageId: null })}>Bỏ ảnh nền</button>}
        </div>
        <small className='muted'>JPG/PNG/WebP ≤ 10 MB, nên dùng ảnh ngang. Ảnh được nén WebP, giữ nguyên tỉ lệ.</small>
        {t.bgImageId && (
          <label className='field'>
            <span>Độ phủ màu nền lên ảnh: {t.bgVeil}%</span>
            <input type='range' min={40} max={95} step={1} value={t.bgVeil} onChange={(e) => patch({ bgVeil: Number(e.target.value) })} />
            <small className='muted'>Càng cao ảnh càng mờ, chữ càng dễ đọc.</small>
          </label>
        )}
      </fieldset>

      <fieldset>
        <legend>Xem trước</legend>
        <div className='theme-preview' style={preview}>
          <h2 style={{ margin: 0 }}>Hoa cắm <em style={{ fontStyle: 'normal', color: 'var(--brand)' }}>mỗi sáng</em>, giao tận tay</h2>
          <p style={{ margin: 0, color: 'var(--ink-2)' }}>Đặt online trong 1 phút, shop gọi xác nhận và gửi ảnh thật trước khi giao.</p>
          <div className='row'>
            <span className='btn btn-primary'>Chọn mẫu hoa</span>
            <span className='btn btn-teal'>Giỏ hàng</span>
            <span className='btn btn-outline'>Gọi ngay</span>
          </div>
          <div className='row'>
            <span style={{ background: 'var(--brand-soft)', color: 'var(--brand-dark)', padding: '6px 12px', borderRadius: 'var(--radius)', fontWeight: 600 }}>Nền nhạt</span>
            <span style={{ background: 'var(--navy)', color: '#fff', padding: '6px 12px', borderRadius: 'var(--radius)', fontWeight: 600 }}>Chân trang</span>
            <span style={{ background: 'var(--yellow)', color: 'var(--navy)', padding: '6px 12px', borderRadius: 'var(--radius)', fontWeight: 600 }}>Dải kêu gọi</span>
            <strong style={{ color: 'var(--brand)' }}>800.000₫</strong>
          </div>
        </div>
      </fieldset>

      {error && <p className='err' role='alert'>{error}</p>}
      {notice && <p className='ok' role='status'>{notice}</p>}
      <div className='buy-actions'>
        <button className='btn btn-primary' disabled={saving || invalid.length > 0}>{saving ? 'Đang lưu…' : 'Lưu giao diện'}</button>
        <button type='button' className='btn btn-outline' onClick={() => { setT(defaultTheme); setDirty(true); setNotice('') }}>Khôi phục giao diện mặc định</button>
      </div>
    </form>
  )
}
