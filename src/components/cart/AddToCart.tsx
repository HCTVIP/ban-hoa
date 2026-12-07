'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from './CartProvider'

export function AddToCart({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const { add } = useCart()
  const router = useRouter()
  const [added, setAdded] = useState(false)

  const onAdd = () => {
    add(slug)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  if (compact) {
    return (
      <button type='button' className='btn btn-outline btn-sm' onClick={onAdd} aria-live='polite'>
        {added ? '✓ Đã thêm' : 'Thêm vào giỏ'}
      </button>
    )
  }

  return (
    <div className='buy-actions'>
      <button
        type='button'
        className='btn btn-primary'
        onClick={() => {
          add(slug)
          router.push('/gio-hang')
        }}
      >
        Đặt hoa ngay
      </button>
      <button type='button' className='btn btn-outline' onClick={onAdd} aria-live='polite'>
        {added ? '✓ Đã thêm vào giỏ' : 'Thêm vào giỏ'}
      </button>
    </div>
  )
}
