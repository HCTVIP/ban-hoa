/**
 * Văn bản đơn giản nhập trong trang quản trị:
 *  - dòng bắt đầu bằng "## " là tiêu đề nhỏ
 *  - dòng bắt đầu bằng "- " là gạch đầu dòng
 *  - dòng bắt đầu bằng "### " là tiêu đề cấp nhỏ hơn
 *  - dòng "![mô tả](id)" chèn ảnh đã tải lên (id trong quản trị)
 *  - dòng "[[hinh:slug-danh-muc]]" chèn 3 ảnh sản phẩm của danh mục đó
 *  - các dòng còn lại là đoạn văn (cách nhau bằng dòng trống)
 */
export type Block =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'img'; id: number; alt: string }
  | { type: 'gallery'; category: string }
  | { type: 'p'; text: string } | { type: 'ul'; items: string[] }

export function parseBlocks(text: string): Block[] {
  const blocks: Block[] = []
  let para: string[] = []
  const flush = () => {
    if (para.length) blocks.push({ type: 'p', text: para.join(' ') })
    para = []
  }
  for (const raw of text.replace(/\r\n/g, '\n').split('\n')) {
    const line = raw.trim()
    if (!line) flush()
    else if (line.startsWith('### ')) {
      flush()
      blocks.push({ type: 'h3', text: line.slice(4).trim() })
    } else if (/^!\[[^\]]*\]\(\d+\)$/.test(line)) {
      flush()
      const m = /^!\[([^\]]*)\]\((\d+)\)$/.exec(line)!
      blocks.push({ type: 'img', id: Number(m[2]), alt: m[1] })
    } else if (/^\[\[hinh:[a-z0-9-]+\]\]$/.test(line)) {
      flush()
      blocks.push({ type: 'gallery', category: line.slice(7, -2) })
    } else if (line.startsWith('## ')) {
      flush()
      blocks.push({ type: 'h2', text: line.slice(3).trim() })
    } else if (line.startsWith('- ')) {
      flush()
      const last = blocks[blocks.length - 1]
      if (last?.type === 'ul') last.items.push(line.slice(2).trim())
      else blocks.push({ type: 'ul', items: [line.slice(2).trim()] })
    } else para.push(line)
  }
  flush()
  return blocks
}

/** Bài cẩm nang mặc định (tiêu đề + đoạn) → văn bản nhập */
export const sectionsToBody = (sections: { heading: string; paragraphs: string[] }[]) =>
  sections.map((s) => `## ${s.heading}\n\n${s.paragraphs.join('\n\n')}`).join('\n\n')

/** Tạo slug không dấu từ tiêu đề */
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
