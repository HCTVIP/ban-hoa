/** Số phút đọc ước tính (~200 từ/phút), tối thiểu 1 */
export const readingMinutes = (text: string) => Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 200))
