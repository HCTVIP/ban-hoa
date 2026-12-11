import { cache } from 'react'
import { mergeContent, siteFrom, type SiteContent } from '@/config/content'
import { retryDuringBuild } from './build-retry'
import { dbGetContent, hasDb, isBuildPhase } from './db'

/**
 * Lúc `next build`: đọc DB (thử lại khi bị từ chối, xem retryDuringBuild); vẫn lỗi thì dùng nội dung mặc định,
 * trang tự làm mới từ DB khi chạy (ISR).
 */
let buildAttempt: Promise<unknown | null> | null = null
function loadStored(): Promise<unknown | null> {
  if (isBuildPhase() && hasDb()) {
    buildAttempt ??= retryDuringBuild<unknown | null>('nội dung trang', () => dbGetContent(), null)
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
