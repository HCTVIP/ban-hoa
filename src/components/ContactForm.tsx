'use client'

import { useState } from 'react'

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const data = Object.fromEntries(fd.entries())
    const errs: Record<string, string> = {}
    for (const k of ['name', 'phone', 'message']) if (!String(data[k] || '').trim()) errs[k] = 'Vui lòng điền đầy đủ thông tin'
    setErrors(errs)
    if (Object.keys(errs).length) return
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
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

  if (status === 'done') return <p className='success' role='status'>Cảm ơn bạn! Shop sẽ liên hệ lại sớm.</p>

  return (
    <form onSubmit={onSubmit} noValidate className='form'>
      {(['name', 'phone'] as const).map((k) => (
        <label key={k} className='field'>
          <span>{k === 'name' ? 'Họ tên' : 'Số điện thoại'}<em aria-hidden='true'> *</em></span>
          <input name={k} type={k === 'phone' ? 'tel' : 'text'} aria-invalid={Boolean(errors[k])} />
          {errors[k] && <small className='err'>{errors[k]}</small>}
        </label>
      ))}
      <label className='field'>
        <span>Nội dung<em aria-hidden='true'> *</em></span>
        <textarea name='message' rows={4} maxLength={1000} aria-invalid={Boolean(errors.message)} />
        {errors.message && <small className='err'>{errors.message}</small>}
      </label>
      <input type='text' name='website' tabIndex={-1} autoComplete='off' className='hp' aria-hidden='true' />
      {status === 'error' && <p className='err' role='alert'>Gửi không thành công, vui lòng thử lại.</p>}
      <button type='submit' className='btn btn-primary' disabled={status === 'sending'}>
        {status === 'sending' ? 'Đang gửi…' : 'Gửi liên hệ'}
      </button>
    </form>
  )
}
