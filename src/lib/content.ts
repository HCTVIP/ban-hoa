import { cache } from 'react'
import { mergeContent, siteFrom, type SiteContent } from '@/config/content'
import { dbGetContent, hasDb, isBuildPhase } from './db'

/**
 * Lúc `next build` có thể không kết nối được DB: thử đúng 1 lần (tối đa 4 giây) cho cả quá trình build,
 * không được thì dùng nội dung mặc định – trang sẽ tự làm mới từ DB khi chạy (ISR).
 */
let buildAttempt: Promise<unknown | null> | null = null
function loadStored(): Promise<unknown | null> {
  if (isBuildPhase() && hasDb()) {
    buildAttempt ??= Promise.race([dbGetContent(), new Promise<null>((r) => setTimeout(() => r(null), 4000))]).catch(() => null)
    return buildAttempt
  }
  return dbGetContent().catch((e) => {
    console.error('getContent failed, dùng nội dung mặc định', e)
    return null
  })
}

export const getContent = cache(async (): Promise<SiteContent> => mergeContent(await loadStored()))

/** Thông tin shop (tên, SĐT, Zalo, email, địa chỉ, giờ mở cửa, phí giao) đã áp dụng bản chỉnh sửa */
export const getSite = cache(async () => siteFrom(await getContent()))
