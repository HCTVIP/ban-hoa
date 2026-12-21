/** Từ khoá của một sản phẩm: chọn cố định theo slug trong danh sách từ khoá của danh mục (cùng một mẫu luôn ra cùng một từ khoá) */
export function keywordFor(slug: string, list: string[] | undefined): string {
  if (!list?.length) return ''
  const hash = [...slug].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7)
  return list[hash % list.length]
}

/** Từ khoá bổ sung theo danh mục (gợi ý thêm ngoài 100 từ khoá shop cung cấp) */
export const EXTRA_KEYWORDS: Record<string, string[]> = {
  'hoa-khai-truong': ['hoa tươi Đà Nẵng', 'shop hoa tươi Đà Nẵng', 'điện hoa Đà Nẵng', 'đặt hoa online Đà Nẵng'],
  'hoa-chia-buon': ['hoa tươi Đà Nẵng', 'shop hoa tươi Đà Nẵng', 'điện hoa Đà Nẵng', 'hoa tang lễ giao trong ngày Đà Nẵng'],
  'hoa-sinh-nhat': ['hoa tươi Đà Nẵng', 'shop hoa tươi Đà Nẵng', 'điện hoa Đà Nẵng', 'hoa tặng 8/3 Đà Nẵng', 'hoa 20/10 Đà Nẵng'],
  'gio-trai-cay': ['giỏ trái cây nhập khẩu Đà Nẵng', 'giỏ trái cây quà tặng Đà Nẵng', 'giỏ trái cây cao cấp Đà Nẵng', 'giỏ trái cây thăm bệnh Đà Nẵng', 'giỏ trái cây biếu tặng Đà Nẵng']
}
