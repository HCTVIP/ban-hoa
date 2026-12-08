'use client'

import { useState } from 'react'
import { useSite } from './SiteContext'
import { Icon } from './Icon'

/**
 * Nút "Gửi qua Zalo": sao chép sẵn nội dung rồi mở khung chat Zalo của shop.
 * Link zalo.me không cho điền sẵn tin nhắn, nên khách chỉ cần dán (giữ ô chat → Dán) và bấm gửi.
 */
export function ZaloSend({
  text,
  label = 'Gửi qua Zalo',
  className = 'btn btn-zalo',
  onBeforeSend
}: {
  /** Nội dung gửi; dùng hàm khi nội dung phụ thuộc dữ liệu lúc bấm */
  text: string | (() => string)
  label?: string
  className?: string
  /** Trả về false để huỷ (ví dụ thiếu thông tin) */
  onBeforeSend?: () => boolean
}) {
  const site = useSite()
  const [status, setStatus] = useState<'' | 'copied' | 'manual'>('')
  const [manualText, setManualText] = useState('')

  const onClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onBeforeSend && !onBeforeSend()) {
      e.preventDefault()
      return
    }
    const content = typeof text === 'function' ? text() : text
    e.preventDefault()
    // Bắt đầu sao chép khi trang còn focus, rồi mở Zalo ngay trong sự kiện click (để không bị chặn cửa sổ mới)
    const copying = navigator.clipboard?.writeText(content) ?? Promise.reject(new Error('no clipboard'))
    // Không dùng tham số 'noopener' vì khi đó window.open luôn trả về null; cắt opener thủ công
    const win = window.open(site.zalo, '_blank')
    if (win) win.opener = null
    try {
      await copying
      setStatus('copied')
    } catch {
      setManualText(content)
      setStatus('manual')
      return
    }
    if (!win) window.location.href = site.zalo
  }

  return (
    <div className='zalo-send'>
      <a className={className} href={site.zalo} target='_blank' rel='noopener noreferrer' onClick={onClick}>
        <Icon name='chat' size={18} /> {label}
      </a>
      <p className='zalo-hint' aria-live='polite'>
        {status === 'copied' && <>Đã sao chép nội dung. Trong Zalo, giữ ô chat → <strong>Dán</strong> rồi bấm gửi cho shop ({site.zaloPhone}).</>}
        {status === 'manual' && <>Trình duyệt không cho sao chép tự động. Hãy chép nội dung dưới đây và gửi Zalo {site.zaloPhone}:</>}
      </p>
      {status === 'manual' && <textarea className='zalo-text' readOnly rows={6} value={manualText} onFocus={(e) => e.currentTarget.select()} aria-label='Nội dung gửi Zalo' />}
    </div>
  )
}
