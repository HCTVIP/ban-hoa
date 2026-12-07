'use client'

import { useState } from 'react'

export function ReviewForm({ productSlug }: { productSlug?: string }) {
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const data = { name: String(fd.get('name') || ''), content: String(fd.get('content') || ''), website: fd.get('website'), rating, product: productSlug }
    const errs: Record<string, string> = {}
    if (!data.name.trim()) errs.name = 'Vui lòng điền đầy đủ thông tin'
    if (!data.content.trim()) errs.content = 'Vui lòng điền đầy đủ thông tin'
    if (!rating) errs.rating = 'Vui lòng chọn số sao'
    setErrors(errs)
    if (Object.keys(errs).length) return
    setStatus('sending')
    try {
      const res = await fetch('/api/reviews', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      const json = await res.json()
      if (!res.ok) {
        setErrors(json.errors || {})
        setStatus('error')
        return
      }
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') {
    return <p className='success' role='status'>Cảm ơn bạn! Đánh giá sẽ hiển thị sau khi shop kiểm duyệt.</p>
  }

  return (
    <form onSubmit={onSubmit} noValidate className='form review-form'>
      <fieldset>
        <legend>Viết đánh giá</legend>
        <div className='field'>
          <span id='rating-label'>Chấm điểm<em aria-hidden='true'> *</em></span>
          <div className='star-input' role='radiogroup' aria-labelledby='rating-label' onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type='button'
                role='radio'
                aria-checked={rating === n}
                aria-label={`${n} sao`}
                className={(hover || rating) >= n ? 'on' : ''}
                onMouseEnter={() => setHover(n)}
                onClick={() => setRating(n)}
              >
                ★
              </button>
            ))}
          </div>
          {errors.rating && <small className='err'>{errors.rating}</small>}
        </div>
        <label className='field'>
          <span>Tên của bạn<em aria-hidden='true'> *</em></span>
          <input name='name' maxLength={60} aria-invalid={Boolean(errors.name)} />
          {errors.name && <small className='err'>{errors.name}</small>}
        </label>
        <label className='field'>
          <span>Nhận xét<em aria-hidden='true'> *</em></span>
          <textarea name='content' rows={3} maxLength={1000} aria-invalid={Boolean(errors.content)} />
          {errors.content && <small className='err'>{errors.content}</small>}
        </label>
        <input type='text' name='website' tabIndex={-1} autoComplete='off' className='hp' aria-hidden='true' />
        {status === 'error' && !Object.keys(errors).length && <p className='err' role='alert'>Gửi không thành công, vui lòng thử lại.</p>}
        <button type='submit' className='btn btn-primary' disabled={status === 'sending'}>
          {status === 'sending' ? 'Đang gửi…' : 'Gửi đánh giá'}
        </button>
      </fieldset>
    </form>
  )
}
