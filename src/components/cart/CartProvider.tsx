'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

export interface CartItem {
  slug: string
  qty: number
}

interface CartCtx {
  items: CartItem[]
  count: number
  ready: boolean
  add: (slug: string, qty?: number) => void
  setQty: (slug: string, qty: number) => void
  remove: (slug: string) => void
  clear: () => void
  /** Bỏ khỏi giỏ các sản phẩm không còn bán (đã xoá/ẩn) */
  prune: (validSlugs: string[]) => void
}

const Ctx = createContext<CartCtx | null>(null)
const KEY = 'banhoa-cart-v1'

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [ready, setReady] = useState(false)

  const prune = useCallback((validSlugs: string[]) => {
    const ok = new Set(validSlugs)
    setItems((prev) => (prev.every((i) => ok.has(i.slug)) ? prev : prev.filter((i) => ok.has(i.slug))))
  }, [])

  useEffect(() => {
    let saved: CartItem[] = []
    try {
      const raw = localStorage.getItem(KEY)
      const parsed = raw ? JSON.parse(raw) : []
      if (Array.isArray(parsed)) {
        saved = parsed.filter((i): i is CartItem => typeof i?.slug === 'string' && Number.isFinite(i?.qty) && i.qty > 0)
      }
    } catch {
      /* bỏ qua: trình duyệt chặn storage hoặc dữ liệu hỏng */
    }
    setItems(saved)
    setReady(true)
    // Giỏ lưu trên trình duyệt có thể còn sản phẩm đã bị xoá/ẩn → kiểm tra lại để số trên biểu tượng giỏ luôn đúng
    if (saved.length) {
      fetch('/api/products')
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => j?.products && prune(j.products.map((p: { slug: string }) => p.slug)))
        .catch(() => {})
    }
  }, [prune])

  useEffect(() => {
    if (!ready) return
    try {
      localStorage.setItem(KEY, JSON.stringify(items))
    } catch {
      /* bỏ qua */
    }
  }, [items, ready])

  const add = useCallback((slug: string, qty = 1) => {
    setItems((prev) => {
      const found = prev.find((i) => i.slug === slug)
      if (found) return prev.map((i) => (i.slug === slug ? { ...i, qty: Math.min(20, i.qty + qty) } : i))
      return [...prev, { slug, qty }]
    })
  }, [])

  const setQty = useCallback((slug: string, qty: number) => {
    setItems((prev) => prev.map((i) => (i.slug === slug ? { ...i, qty: Math.max(1, Math.min(20, qty)) } : i)))
  }, [])

  const remove = useCallback((slug: string) => setItems((prev) => prev.filter((i) => i.slug !== slug)), [])
  const clear = useCallback(() => setItems([]), [])

  const value = useMemo(
    () => ({ items, ready, count: items.reduce((s, i) => s + i.qty, 0), add, setQty, remove, clear, prune }),
    [items, ready, add, setQty, remove, clear, prune]
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useCart() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
