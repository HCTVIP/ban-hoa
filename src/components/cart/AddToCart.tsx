'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Icon } from '../Icon'
import { useCart } from './CartProvider'

export function AddToCart({ slug, compact = false, priceLabel }: { slug: string; compact?: boolean; priceLabel?: string }) {
  const { add } = useCart()
  const router = useRouter()
  const [added, setAdded] = useState(false)
  const actionsRef = useRef<HTMLDivElement>(null)
  // Thanh đặt hoa dính đáy màn hình (chỉ hiện trên điện thoại, khi nút chính đã cuộn khuất)
  const [showBar, setShowBar] = useState(false)

  useEffect(() => {
    if (compact || !priceLabel || !actionsRef.current) return
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 })
    io.observe(actionsRef.current)
    return () => io.disconnect()
  }, [compact, priceLabel])

  const onAdd = () => {
    add(slug)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }
  const orderNow = () => {
    add(slug)
    router.push('/gio-hang')
  }

  if (compact) {
    return (
      <button type='button' className={`add-btn${added ? ' is-added' : ''}`} onClick={onAdd} aria-label={added ? 'Đã thêm vào giỏ' : 'Thêm vào giỏ'}>
        <Icon name={added ? 'check' : 'bag'} size={18} />
        <span aria-live='polite'>{added ? 'Đã thêm' : 'Thêm vào giỏ'}</span>
      </button>
    )
  }

  return (
    <>
      <div className='buy-actions' ref={actionsRef}>
        <button type='button' className='btn btn-primary btn-lg' onClick={orderNow}>
          Đặt hoa ngay <Icon name='arrow' size={18} />
        </button>
        <button type='button' className='btn btn-outline btn-lg' onClick={onAdd} aria-live='polite'>
          <Icon name={added ? 'check' : 'bag'} size={18} /> {added ? 'Đã thêm vào giỏ' : 'Thêm vào giỏ'}
        </button>
      </div>
      {priceLabel && (
        <div className={`m-buybar${showBar ? ' is-shown' : ''}`} aria-hidden={!showBar}>
          <span className='m-buybar-price'>{priceLabel}</span>
          <button type='button' className='btn btn-outline' onClick={onAdd} aria-label='Thêm vào giỏ' tabIndex={showBar ? 0 : -1}>
            <Icon name={added ? 'check' : 'bag'} size={18} />
          </button>
          <button type='button' className='btn btn-primary' onClick={orderNow} tabIndex={showBar ? 0 : -1}>
            Đặt hoa ngay
          </button>
        </div>
      )}
    </>
  )
}
