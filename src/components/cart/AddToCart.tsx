'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Icon } from '../Icon'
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
      <button type='button' className={`add-btn${added ? ' is-added' : ''}`} onClick={onAdd} aria-label={added ? 'Đã thêm vào giỏ' : 'Thêm vào giỏ'}>
        <Icon name={added ? 'check' : 'bag'} size={18} />
        <span aria-live='polite'>{added ? 'Đã thêm' : 'Thêm'}</span>
      </button>
    )
  }

  return (
    <div className='buy-actions'>
      <button
        type='button'
        className='btn btn-primary btn-lg'
        onClick={() => {
          add(slug)
          router.push('/gio-hang')
        }}
      >
        Đặt hoa ngay <Icon name='arrow' size={18} />
      </button>
      <button type='button' className='btn btn-outline btn-lg' onClick={onAdd} aria-live='polite'>
        <Icon name={added ? 'check' : 'bag'} size={18} /> {added ? 'Đã thêm vào giỏ' : 'Thêm vào giỏ'}
      </button>
    </div>
  )
}
