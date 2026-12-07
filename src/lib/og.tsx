import { promises as fs } from 'fs'
import path from 'path'

/** Font Be Vietnam Pro (hỗ trợ tiếng Việt) cho ảnh Open Graph sinh bằng next/og */
export async function ogFonts() {
  const dir = path.join(process.cwd(), 'node_modules/@fontsource/be-vietnam-pro/files')
  const subsets = ['latin', 'latin-ext', 'vietnamese']
  const load = (weight: 400 | 700) =>
    Promise.all(
      subsets.map(async (s) => ({
        name: 'Be Vietnam Pro',
        data: await fs.readFile(path.join(dir, `be-vietnam-pro-${s}-${weight}-normal.woff`)),
        weight,
        style: 'normal' as const
      }))
    )
  return [...(await load(700)), ...(await load(400))]
}

export const ogSize = { width: 1200, height: 630 }

/** Ảnh JPEG cho satori (không hỗ trợ WebP/AVIF) */
export const ogPhoto = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&fm=jpg&q=70`

/** Ảnh sản phẩm cho satori: ảnh tải lên → JPEG data URI; ảnh Unsplash → URL JPEG */
export async function ogProductImage(
  p: { photo?: string; imageId?: number } | undefined,
  w: number,
  h: number
): Promise<string> {
  if (p?.imageId) {
    try {
      const { dbGetImage } = await import('@/lib/db')
      const img = await dbGetImage(p.imageId)
      if (img) {
        const sharp = (await import('sharp')).default
        const jpg = await sharp(img.data).resize(w, h, { fit: 'cover' }).jpeg({ quality: 75 }).toBuffer()
        return `data:image/jpeg;base64,${jpg.toString('base64')}`
      }
    } catch (e) {
      console.error('ogProductImage failed', e)
    }
  }
  if (p?.photo?.startsWith('/')) {
    try {
      const sharp = (await import('sharp')).default
      const file = path.join(process.cwd(), 'public', `${p.photo}-${w > 600 || h > 600 ? 1200 : 600}.webp`)
      const jpg = await sharp(await fs.readFile(file)).resize(w, h, { fit: 'cover' }).jpeg({ quality: 75 }).toBuffer()
      return `data:image/jpeg;base64,${jpg.toString('base64')}`
    } catch (e) {
      console.error('ogProductImage local failed', e)
    }
  }
  return ogPhoto(p?.photo && !p.photo.startsWith('/') ? p.photo : '1494336956603-39a3641efa1c', w, h)
}
