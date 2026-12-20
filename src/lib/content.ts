import { cache } from 'react'
import { mergeContent, siteFrom, type SiteContent } from '@/config/content'
import { retryDuringBuild } from './build-retry'
import { dbGetContent, hasDb, isBuildPhase } from './db'
import { AREA_PREFIX, areas as defaultAreas, type Area } from '@/data/areas'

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

/** Khu vực giao: dữ liệu cố định (danh mục hay đặt, khu vực lân cận) + phần chữ đã chỉnh trong trang quản trị */
export const getAreas = cache(async (): Promise<Area[]> => {
  const c = await getContent()
  return defaultAreas.map((a) => ({ ...a, ...(c.areas.find((x) => x.slug === a.slug) ?? {}) }))
})

export async function findArea(param: string) {
  return param.startsWith(AREA_PREFIX) ? (await getAreas()).find((a) => a.slug === param.slice(AREA_PREFIX.length)) : undefined
}

/** Bài cẩm nang đã áp dụng chỉnh sửa (mới nhất trước) */
export const getPosts = cache(async () => [...(await getContent()).posts].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1)))

export async function findPost(slug: string) {
  return (await getPosts()).find((p) => p.slug === slug)
}
