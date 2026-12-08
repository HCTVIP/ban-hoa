'use client'

import { createContext, useContext } from 'react'
import { site as defaultSite, type Site } from '@/config/site'

/** Thông tin shop (đã áp dụng bản chỉnh trong trang quản trị) cho các component phía trình duyệt */
const SiteContext = createContext<Site>(defaultSite)

export function SiteProvider({ value, children }: { value: Site; children: React.ReactNode }) {
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
}

export const useSite = () => useContext(SiteContext)
