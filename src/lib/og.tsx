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
