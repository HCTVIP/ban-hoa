'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { SiteContent } from '@/config/content'
import { themeVars, type Theme } from '@/config/theme'
import { adminFetch, isExpired } from './AdminApp'
import { ImagePick } from './ContentTab'

const HEX = /^#[0-9a-f]{6}$/i

type F =
  | { t: 'text'; path: string; label: string; area?: boolean; hint?: string }
  | { t: 'color'; key: string; label: string }
  | { t: 'image'; path: string; label: string }
  | { t: 'lines'; path: string; label: string; hint?: string }
  | { t: 'select'; path: string; label: string; options: [string, string][] }
  | { t: 'branches' }
  | { t: 'note'; text: string }

const SECTIONS: Record<string, Def> = {
  topbar: {
    title: 'Thanh trên cùng',
    label: 'Sửa thanh trên',
    fields: [
      { t: 'text', path: 'shop.topbarLeft', label: 'Chữ bên trái' },
      { t: 'text', path: 'shop.topbarMid', label: 'Chữ ở giữa', hint: '{freeFrom} = mức miễn phí giao' },
      { t: 'text', path: 'shop.phone', label: 'Hotline' },
      { t: 'text', path: 'shop.messenger', label: 'Liên kết Messenger (nút nổi)', hint: 'https://m.me/tên-trang. Để trống = ẩn nút' },
      { t: 'color', key: 'topbarBg', label: 'Màu nền' },
      { t: 'color', key: 'topbar', label: 'Màu chữ' }
    ]
  },
  header: {
    title: 'Đầu trang (logo & menu)',
    label: 'Sửa đầu trang',
    fields: [
      { t: 'text', path: 'shop.name', label: 'Tên shop' },
      { t: 'text', path: 'shop.logoSub', label: 'Dòng nhỏ dưới tên' },
      { t: 'color', key: 'nav', label: 'Màu chữ menu & tên shop' }
    ]
  },
  hero: {
    title: 'Banner đầu trang',
    label: 'Sửa banner',
    fields: [
      { t: 'text', path: 'hero.title', label: 'Tiêu đề lớn', hint: 'Dùng dấu " - " để tách 2 dòng so le (trái / phải); dấu gạch không hiện ra' },
      { t: 'text', path: 'hero.highlight', label: 'Cụm từ tô màu trong tiêu đề' },
      { t: 'text', path: 'hero.lead', label: 'Mô tả', area: true },
      { t: 'text', path: 'hero.ctaLabel', label: 'Chữ nút chính' },
      { t: 'text', path: 'shop.zaloPhone', label: 'Số Zalo (thẻ liên hệ)' },
      { t: 'image', path: 'hero.imageId', label: 'Ảnh banner' },
      { t: 'color', key: 'heroTitle', label: 'Màu tiêu đề banner' },
      { t: 'color', key: 'brand', label: 'Màu chủ đạo (nút, điểm nhấn)' },
      { t: 'color', key: 'buttonText', label: 'Màu chữ trên nút' }
    ]
  },
  ticker: {
    title: 'Dải chữ chạy ngang',
    label: 'Sửa dải chạy',
    fields: [
      { t: 'note', text: 'Nội dung dải lấy từ tên các danh mục. Ở đây chỉ đổi màu.' },
      { t: 'color', key: 'navy', label: 'Màu nền dải' },
      { t: 'color', key: 'ticker', label: 'Màu chữ' }
    ]
  },
  products: {
    title: 'Hàng sản phẩm theo danh mục',
    label: 'Sửa mục này',
    fields: [
      { t: 'note', text: 'Tên, giá, ảnh sản phẩm sửa ở tab "Sản phẩm". Ở đây chỉnh màu chữ và từ khoá.' },
      { t: 'lines', path: 'keywords.hoa-khai-truong', label: 'Từ khoá – Hoa khai trương', hint: 'Mỗi dòng một từ khoá, gắn lần lượt dưới giá từng ảnh' },
      { t: 'lines', path: 'keywords.hoa-chia-buon', label: 'Từ khoá – Hoa tang' },
      { t: 'lines', path: 'keywords.hoa-sinh-nhat', label: 'Từ khoá – Hoa sinh nhật' },
      { t: 'lines', path: 'keywords.gio-trai-cay', label: 'Từ khoá – Giỏ trái cây' },
      { t: 'color', key: 'heading', label: 'Màu tiêu đề' },
      { t: 'color', key: 'text', label: 'Màu chữ nội dung' },
      { t: 'color', key: 'eyebrow', label: 'Màu nhãn nhỏ' }
    ]
  },
  cta: {
    title: 'Dải kêu gọi đặt hoa',
    label: 'Sửa dải kêu gọi',
    fields: [
      { t: 'text', path: 'sections.ctaTitle', label: 'Tiêu đề' },
      { t: 'text', path: 'sections.ctaText', label: 'Mô tả', area: true },
      { t: 'color', key: 'yellow', label: 'Màu nền dải' },
      { t: 'color', key: 'cta', label: 'Màu chữ' }
    ]
  },
  footer: {
    title: 'Chân trang',
    label: 'Sửa chân trang',
    fields: [
      { t: 'text', path: 'shop.footerQuote', label: 'Đoạn chữ bên trái', area: true },
      { t: 'text', path: 'shop.footerTitle', label: 'Tiêu đề cột địa chỉ (bên phải)', hint: 'Để trống = ẩn' },
      { t: 'text', path: 'shop.footerCopyright', label: 'Dòng bản quyền (cuối trang)', hint: '{year} = năm, {name} = tên shop, {city} = tỉnh/thành phố. Để trống = dùng mẫu mặc định' },
      { t: 'select', path: 'shop.footerSize', label: 'Cỡ chữ chân trang', options: [['0.85', 'Nhỏ'], ['0.95', 'Vừa'], ['1', 'Lớn'], ['1.1', 'Rất lớn']] },
      { t: 'select', path: 'shop.footerWeight', label: 'Độ đậm chữ', options: [['400', 'Thường'], ['500', 'Vừa'], ['700', 'Đậm']] },
      { t: 'text', path: 'shop.street', label: 'Địa chỉ chính (thôn, đường)' },
      { t: 'text', path: 'shop.district', label: 'Huyện / thị xã' },
      { t: 'text', path: 'shop.city', label: 'Tỉnh / thành phố' },
      { t: 'branches' },
      { t: 'color', key: 'footerBg', label: 'Màu nền' },
      { t: 'color', key: 'footer', label: 'Màu chữ' }
    ]
  }
}

type Def = { title: string; label: string; fields: F[] }

export const PAGES = [
  { href: '/', label: 'Trang chủ' },
  { href: '/khu-vuc-giao-hoa', label: 'Khu vực giao' },
  { href: '/blog', label: 'Cẩm nang' },
  { href: '/gioi-thieu', label: 'Giới thiệu' },
  { href: '/lien-he', label: 'Liên hệ' }
]

const PAGE_SECTIONS: Record<string, Def> = {
  'areas-head': {
    title: 'Khu vực giao – đầu trang',
    label: 'Sửa đầu trang',
    fields: [
      { t: 'image', path: 'areasPage.image', label: 'Ảnh đầu trang' },
      { t: 'text', path: 'areasPage.title', label: 'Tiêu đề lớn' },
      { t: 'text', path: 'areasPage.intro', label: 'Đoạn giới thiệu', area: true, hint: 'Dòng trống tách đoạn' }
    ]
  },
  'areas-list': {
    title: 'Khu vực giao – danh sách',
    label: 'Sửa tiêu đề danh sách',
    fields: [
      { t: 'text', path: 'areasPage.listTitle', label: 'Tiêu đề' },
      { t: 'text', path: 'areasPage.listLead', label: 'Mô tả', area: true },
      { t: 'note', text: 'Từng thẻ khu vực có nút sửa riêng.' }
    ]
  },
  otherareas: {
    title: 'Các xã, khu vực khác',
    label: 'Sửa phần này',
    fields: [
      { t: 'text', path: 'areasPage.otherTitle', label: 'Tiêu đề' },
      { t: 'text', path: 'areasPage.otherLead', label: 'Câu dẫn', area: true },
      { t: 'lines', path: 'otherAreas', label: 'Danh sách (mỗi dòng một khu vực)' },
      { t: 'text', path: 'areasPage.otherNote', label: 'Ghi chú cuối', area: true }
    ]
  },
  contactbox: {
    title: 'Khung "Đặt hoa nhanh"',
    label: 'Sửa khung liên hệ',
    fields: [
      { t: 'text', path: 'sections.boxEyebrow', label: 'Nhãn nhỏ phía trên', hint: 'Để trống = ẩn' },
      { t: 'text', path: 'sections.boxTitle', label: 'Tiêu đề', hint: '{area} = "giao <tên khu vực>" ở trang khu vực, để trống ở trang khác' },
      { t: 'text', path: 'shop.street', label: 'Địa chỉ (thôn, đường)' },
      { t: 'text', path: 'shop.district', label: 'Huyện / thị xã' },
      { t: 'text', path: 'shop.city', label: 'Tỉnh / thành phố' },
      { t: 'text', path: 'shop.hoursDays', label: 'Ngày mở cửa' },
      { t: 'text', path: 'shop.opens', label: 'Giờ mở (07:00)' },
      { t: 'text', path: 'shop.closes', label: 'Giờ đóng (23:00)' },
      { t: 'text', path: 'shop.phone', label: 'Hotline' },
      { t: 'text', path: 'shop.zaloPhone', label: 'Số Zalo' }
    ]
  },
  'areas-bottom': {
    title: 'Khu vực giao – nội dung cuối trang',
    label: 'Sửa nội dung cuối',
    fields: [{ t: 'text', path: 'areasPage.bottom', label: 'Nội dung', area: true, hint: '"## " = tiêu đề; "- " = gạch đầu dòng; dòng trống tách đoạn' }]
  },
  'about-top': {
    title: 'Giới thiệu – đầu trang',
    label: 'Sửa đầu trang',
    fields: [
      { t: 'text', path: 'about.title', label: 'Tiêu đề' },
      { t: 'text', path: 'about.lead', label: 'Mô tả ngắn', area: true },
      { t: 'image', path: 'about.image1', label: 'Ảnh 1' },
      { t: 'image', path: 'about.image2', label: 'Ảnh 2' }
    ]
  },
  'about-wide': { title: 'Giới thiệu – ảnh rộng', label: 'Đổi ảnh', fields: [{ t: 'image', path: 'about.imageWide', label: 'Ảnh rộng' }] },
  'about-story': {
    title: 'Giới thiệu – câu chuyện',
    label: 'Sửa câu chuyện',
    fields: [
      { t: 'text', path: 'about.storyTitle', label: 'Tiêu đề' },
      { t: 'text', path: 'about.storyBody', label: 'Nội dung', area: true, hint: 'Dòng trống tách đoạn; "## " = tiêu đề nhỏ; "- " = gạch đầu dòng' },
      { t: 'text', path: 'about.ctaLabel', label: 'Chữ nút' }
    ]
  },
  'about-features': {
    title: 'Giới thiệu – 4 điểm nổi bật',
    label: 'Sửa 4 điểm',
    fields: [0, 1, 2, 3].flatMap((i): F[] => [
      { t: 'text', path: `about.features.${i}.title`, label: `Điểm ${i + 1} – tiêu đề` },
      { t: 'text', path: `about.features.${i}.desc`, label: `Điểm ${i + 1} – mô tả`, area: true }
    ])
  },
  contact: {
    title: 'Liên hệ',
    label: 'Sửa liên hệ',
    fields: [
      { t: 'text', path: 'contact.intro', label: 'Lời giới thiệu', area: true },
      { t: 'text', path: 'shop.street', label: 'Địa chỉ (thôn, đường)' },
      { t: 'text', path: 'shop.district', label: 'Huyện / thị xã' },
      { t: 'text', path: 'shop.city', label: 'Tỉnh / thành phố' },
      { t: 'text', path: 'shop.phone', label: 'Hotline' },
      { t: 'text', path: 'shop.zaloPhone', label: 'Số Zalo' },
      { t: 'text', path: 'shop.email', label: 'Email' },
      { t: 'text', path: 'shop.hoursDays', label: 'Ngày mở cửa' },
      { t: 'text', path: 'shop.opens', label: 'Giờ mở (07:00)' },
      { t: 'text', path: 'shop.closes', label: 'Giờ đóng (23:00)' },
      { t: 'note', text: 'Chi nhánh sửa ở cụm Chân trang.' }
    ]
  }
}

/** Cụm có chỉ số theo mã bài/khu vực (data-edit="area:<slug>" / "post:<slug>") */
function defFor(name: string, c: SiteContent): Def | null {
  if (SECTIONS[name]) return SECTIONS[name]
  if (PAGE_SECTIONS[name]) return PAGE_SECTIONS[name]
  const [kind, slug] = name.split(':')
  if (kind === 'area') {
    const i = c.areas.findIndex((a) => a.slug === slug)
    if (i < 0) return null
    const p = `areas.${i}.`
    return {
      title: `Khu vực: ${c.areas[i].name}`,
      label: 'Sửa khu vực',
      fields: [
        { t: 'image', path: p + 'imageId', label: 'Ảnh thẻ khu vực' },
        { t: 'text', path: p + 'cardTitle', label: 'Tiêu đề thẻ' },
        { t: 'text', path: p + 'cardDesc', label: 'Mô tả thẻ', area: true },
        { t: 'text', path: p + 'name', label: 'Tên khu vực' },
        { t: 'text', path: p + 'eta', label: 'Thời gian giao dự kiến' },
        { t: 'text', path: p + 'highlight', label: 'Điểm nhấn' },
        { t: 'text', path: p + 'intro', label: 'Giới thiệu', area: true },
        { t: 'text', path: p + 'tip', label: 'Lưu ý', area: true },
        { t: 'lines', path: p + 'places', label: 'Địa điểm giao (mỗi dòng một nơi)' }
      ]
    }
  }
  if (kind === 'post') {
    const i = c.posts.findIndex((a) => a.slug === slug)
    if (i < 0) return null
    const p = `posts.${i}.`
    return {
      title: `Bài: ${c.posts[i].title}`,
      label: 'Sửa bài',
      fields: [
        { t: 'text', path: p + 'title', label: 'Tiêu đề' },
        { t: 'text', path: p + 'description', label: 'Mô tả ngắn', area: true },
        { t: 'image', path: p + 'imageId', label: 'Ảnh bìa' },
        { t: 'text', path: p + 'body', label: 'Nội dung', area: true, hint: 'Dòng trống tách đoạn; "## " / "### " = tiêu đề; "- " = gạch đầu dòng; ![mô tả](số-ảnh) = chèn ảnh đã tải lên; [[hinh:hoa-sinh-nhat]] = chèn 3 ảnh sản phẩm' }
      ]
    }
  }
  return null
}

const getPath = (o: unknown, path: string): unknown => path.split('.').reduce<unknown>((a, k) => (a == null ? a : (a as Record<string, unknown>)[k]), o)
const setPath = (o: SiteContent, path: string, v: unknown): SiteContent => {
  const copy = structuredClone(o) as unknown as Record<string, unknown>
  const keys = path.split('.')
  let cur = copy
  for (const k of keys.slice(0, -1)) cur = cur[k] as Record<string, unknown>
  cur[keys[keys.length - 1]] = v
  return copy as unknown as SiteContent
}

const OVERLAY_CSS = `
[data-edit]{position:relative}
[data-edit]:hover{outline:2px dashed #e11d48;outline-offset:-2px}
[data-edit].ve-active{outline:3px solid #e11d48;outline-offset:-3px}
.ve-btn{position:absolute;top:8px;right:8px;z-index:9999;background:#e11d48;color:#fff;border:0;border-radius:999px;padding:7px 14px;font:600 13px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.3);opacity:.92}
.ve-btn:hover{opacity:1}
.header-bar[data-edit] .ve-btn,.topbar[data-edit] .ve-btn{top:50%;transform:translateY(-50%);right:6px}
.float-call,.float-msg,.float-zalo{display:none!important}
`

export function VisualEditor({ onExpired, openTab, page, onPage }: { onExpired: () => void; openTab: (t: 'products' | 'pages') => void; page: string; onPage: (href: string) => void }) {
  const [content, setContent] = useState<SiteContent | null>(null)
  const [saved, setSaved] = useState<SiteContent | null>(null)
  const [active, setActive] = useState<string | null>(null)
  const [mobile, setMobile] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [stamp, setStamp] = useState(0)
  const src = `${page}?_=${stamp}`
  const frame = useRef<HTMLIFrameElement>(null)
  const contentRef = useRef<SiteContent | null>(null)
  contentRef.current = content

  const dirty = Boolean(content && saved && JSON.stringify(content) !== JSON.stringify(saved))

  useEffect(() => {
    adminFetch<{ content: SiteContent }>('/api/admin/content')
      .then((j) => {
        setContent(j.content)
        setSaved(j.content)
      })
      .catch((err) => (isExpired(err) ? onExpired() : setError((err as Error).message)))
  }, [onExpired])

  useEffect(() => {
    if (!dirty) return
    const h = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', h)
    return () => window.removeEventListener('beforeunload', h)
  }, [dirty])

  const applyTheme = useCallback((c: SiteContent | null) => {
    const doc = frame.current?.contentDocument
    if (!doc || !c) return
    for (const [k, v] of Object.entries(themeVars(c.theme))) if (v) doc.documentElement.style.setProperty(k, v)
  }, [])

  const markActive = useCallback((name: string | null) => {
    const doc = frame.current?.contentDocument
    if (!doc) return
    doc.querySelectorAll('.ve-active').forEach((e) => e.classList.remove('ve-active'))
    if (name) doc.querySelectorAll(`[data-edit="${name}"]`).forEach((e) => e.classList.add('ve-active'))
  }, [])

  const onLoad = () => {
    const doc = frame.current?.contentDocument
    if (!doc) return
    const hydrated = (el: HTMLElement) => Object.keys(el).some((k) => k.startsWith('__reactFiber') || k.startsWith('__reactProps'))
    /** Gắn nút "Sửa" vào các cụm còn thiếu. Chỉ gắn sau khi trang đã hydrate xong: gắn sớm sẽ bị React xoá mất (lúc có lúc không). */
    const inject = () => {
      if (!doc.getElementById('ve-style')) {
        const st = doc.createElement('style')
        st.id = 've-style'
        st.textContent = OVERLAY_CSS
        doc.head.appendChild(st)
      }
      doc.querySelectorAll<HTMLElement>('[data-edit]').forEach((el) => {
        if (el.querySelector(':scope > .ve-btn') || !hydrated(el)) return
        const name = el.dataset.edit as string
        const def = contentRef.current ? defFor(name, contentRef.current) : null
        if (!def) return
        const b = doc.createElement('button')
        b.type = 'button'
        b.className = 've-btn'
        b.textContent = `✎ ${def.label}`
        b.addEventListener('click', (e) => {
          e.preventDefault()
          e.stopPropagation()
          setActive(name)
          markActive(name)
        })
        el.appendChild(b)
      })
    }
    // Thử lại đến khi trang hydrate xong; sau đó theo dõi để gắn lại nếu React vẽ lại làm mất nút
    let tries = 0
    const timer = window.setInterval(() => {
      if (frame.current?.contentDocument !== doc || ++tries > 40) return window.clearInterval(timer)
      inject()
    }, 250)
    let raf = 0
    new MutationObserver(() => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(inject)
    }).observe(doc.body, { childList: true, subtree: true })
    inject()
    doc.addEventListener(
      'click',
      (e) => {
        const a = (e.target as HTMLElement).closest('a,button:not(.ve-btn)')
        if (a) {
          e.preventDefault()
          e.stopPropagation()
          const href = a.getAttribute('href')
          const path = href ? new URL(href, 'http://x').pathname.replace(/\/$/, '') || '/' : ''
          const hit = PAGES.find((p) => p.href === path)
          if (hit) goPage(hit.href)
        }
      },
      true
    )
    applyTheme(contentRef.current)
  }

  const goPage = onPage
  useEffect(() => {
    setActive(null)
  }, [page])

  const change = (path: string, v: unknown) => {
    setNotice('')
    setContent((c) => (c ? setPath(c, path, v) : c))
  }
  const color = (key: string, v: string) => {
    setNotice('')
    setContent((c) => {
      if (!c) return c
      const n = { ...c, theme: { ...c.theme, [key]: v } }
      if (HEX.test(v)) applyTheme(n)
      return n
    })
  }

  const save = async () => {
    if (!content) return
    setError('')
    setSaving(true)
    try {
      const j = await adminFetch<{ content: SiteContent }>('/api/admin/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content)
      })
      setContent(j.content)
      setSaved(j.content)
      setNotice('Đã lưu. Trang bên trái đã tải lại bản mới.')
      setStamp(Date.now())
    } catch (err) {
      if (isExpired(err)) return onExpired()
      setError((err as Error).message)
    } finally {
      setSaving(false)
    }
  }

  const discard = () => {
    setContent(saved)
    setNotice('')
    setError('')
    setStamp(Date.now())
  }

  if (!content) return <p>{error || 'Đang tải…'}</p>
  const def = active ? defFor(active, content) : null

  return (
    <div className='ve'>
      <div className='ve-stage'>
        <div className='ve-toolbar'>
          <span className='muted'>Chọn trang ở trên, rồi bấm nút đỏ “✎ Sửa …” trên từng cụm.</span>
          <span>
            <button type='button' className={`btn btn-sm ${mobile ? 'btn-outline' : 'btn-primary'}`} onClick={() => setMobile(false)}>Máy tính</button>{' '}
            <button type='button' className={`btn btn-sm ${mobile ? 'btn-primary' : 'btn-outline'}`} onClick={() => setMobile(true)}>Điện thoại</button>
          </span>
        </div>
        <div className='ve-frame-wrap'>
          <iframe
            ref={frame}
            key={src}
            src={src}
            title='Xem trước trang chủ'
            onLoad={onLoad}
            className='ve-frame'
            style={{ width: mobile ? 390 : '100%' }}
          />
        </div>
      </div>
      <aside className='ve-panel'>
        <h2>{def ? def.title : 'Chọn một cụm để sửa'}</h2>
        {!def && <p className='muted'>Di chuột lên trang bên trái: mỗi cụm có viền đứt và nút “✎ Sửa”. Bấm vào để chỉnh ở đây.</p>}
        {def &&
          def.fields.map((f, i) => {
            if (f.t === 'note') return <p key={i} className='muted'>{f.text}</p>
            if (f.t === 'text') {
              const v = String(getPath(content, f.path) ?? '')
              return (
                <label className='field' key={f.path}>
                  <span>{f.label}</span>
                  {f.area ? <textarea rows={3} value={v} onChange={(e) => change(f.path, e.target.value)} /> : <input value={v} onChange={(e) => change(f.path, e.target.value)} />}
                  {f.hint && <small className='muted'>{f.hint}</small>}
                </label>
              )
            }
            if (f.t === 'select') {
              return (
                <label className='field' key={f.path}>
                  <span>{f.label}</span>
                  <select value={String(getPath(content, f.path) ?? '')} onChange={(e) => change(f.path, e.target.value)}>
                    {f.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </label>
              )
            }
            if (f.t === 'branches') {
              return (
                <div className='field' key='branches'>
                  <span>Chi nhánh khác (hiện ở chân trang)</span>
                  {content.branches.map((b, i) => (
                    <div className='ve-branch' key={i}>
                      {(['name', 'street', 'district', 'city', 'phone'] as const).map((k) => (
                        <label className='field' key={k}>
                          <span>{{ name: 'Tên chi nhánh', street: 'Địa chỉ (thôn, đường)', district: 'Huyện / thị xã', city: 'Tỉnh / thành phố', phone: 'Điện thoại riêng' }[k]}</span>
                          <input value={b[k] ?? ''} onChange={(e) => change(`branches.${i}.${k}`, e.target.value)} />
                        </label>
                      ))}
                      <button type='button' className='link-btn danger' onClick={() => change('branches', content.branches.filter((_, j) => j !== i))}>Xoá chi nhánh</button>
                    </div>
                  ))}
                  {content.branches.length < 10 && (
                    <button type='button' className='btn btn-outline btn-sm' onClick={() => change('branches', [...content.branches, { name: '', street: '', district: '', city: '', phone: '' }])}>+ Thêm chi nhánh</button>
                  )}
                  <small className='muted'>Chi nhánh để trống địa chỉ sẽ bị bỏ khi lưu.</small>
                </div>
              )
            }
            if (f.t === 'lines') {
              const arr = (getPath(content, f.path) as string[] | undefined) ?? []
              return (
                <label className='field' key={f.path}>
                  <span>{f.label}</span>
                  <textarea rows={6} value={arr.join('\n')} onChange={(e) => change(f.path, e.target.value.split('\n'))} />
                </label>
              )
            }
            if (f.t === 'image') {
              return <ImagePick key={f.path} label={f.label} value={(getPath(content, f.path) as number | null) ?? null} onChange={(id) => change(f.path, id)} onExpired={onExpired} />
            }
            const cur = (content.theme as unknown as Record<string, string>)[f.key] ?? '#000000'
            return (
              <div className='field' key={f.key}>
                <span>{f.label}</span>
                <div className='color-field'>
                  <input type='color' aria-label={f.label} value={HEX.test(cur) ? cur : '#000000'} onChange={(e) => color(f.key, e.target.value)} />
                  <input type='text' aria-label={`Mã ${f.label}`} value={cur} maxLength={7} aria-invalid={!HEX.test(cur)} onChange={(e) => color(f.key, e.target.value.trim())} />
                </div>
              </div>
            )
          })}
        {active === 'products' && (
          <button type='button' className='btn btn-outline btn-sm' onClick={() => openTab('products')}>Mở tab Sản phẩm</button>
        )}
        {page === '/blog' && (
          <button type='button' className='btn btn-outline btn-sm' onClick={() => openTab('pages')}>Thêm / xoá / sắp xếp bài viết</button>
        )}
        <div className='ve-save'>
          {error && <p className='err' role='alert'>{error}</p>}
          {notice && <p className='muted' role='status'>{notice}</p>}
          {dirty && <p className='muted'>● Có thay đổi chưa lưu</p>}
          <button type='button' className='btn btn-primary btn-block' disabled={!dirty || saving} onClick={save}>{saving ? 'Đang lưu…' : 'Lưu thay đổi'}</button>
          {dirty && <button type='button' className='link-btn' onClick={discard}>Bỏ thay đổi</button>}
        </div>
      </aside>
    </div>
  )
}
