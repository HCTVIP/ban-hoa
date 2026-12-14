'use client'

import { useState } from 'react'
import { ProductCard, type CardProduct } from './ProductCard'

const PAGE = 24

/** Lưới sản phẩm: hiện 24 mẫu đầu, bấm "Xem thêm" để hiện tiếp. Ảnh của các thẻ đang hiện tải ngay, không chờ cuộn tới. */
export function ProductGrid({ items }: { items: CardProduct[] }) {
  const [shown, setShown] = useState(PAGE)
  const left = items.length - shown
  return (
    <>
      <div className='grid'>
        {items.slice(0, shown).map((p, i) => <ProductCard key={p.slug} p={p} priority={i < 4} eager />)}
      </div>
      {left > 0 && (
        <p className='see-more' style={{ textAlign: 'center' }}>
          <button type='button' className='btn btn-outline' onClick={() => setShown((n) => n + PAGE)}>
            Xem thêm {Math.min(PAGE, left)} mẫu (còn {left})
          </button>
        </p>
      )}
    </>
  )
}
