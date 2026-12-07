import type { Product } from '@/data/products'

/**
 * Ảnh minh hoạ SVG sinh tự động cho mỗi sản phẩm (placeholder).
 * Khi có ảnh chụp thật: đặt vào public/images/products/<slug>.jpg và đổi productImage() trong data/products.ts.
 */

function seeded(seedText: string) {
  let h = 2166136261
  for (let i = 0; i < seedText.length; i++) h = Math.imul(h ^ seedText.charCodeAt(i), 16777619)
  return () => {
    h += 0x6d2b79f5
    let t = h
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const n = (v: number) => Math.round(v * 10) / 10

function flower(cx: number, cy: number, r: number, color: string, rot: number, petals = 8) {
  const parts: string[] = []
  for (let i = 0; i < petals; i++) {
    const a = rot + (360 / petals) * i
    parts.push(
      `<ellipse cx="${n(cx)}" cy="${n(cy - r * 0.5)}" rx="${n(r * 0.34)}" ry="${n(r * 0.55)}" fill="${color}" stroke="rgba(0,0,0,.08)" transform="rotate(${n(a)} ${n(cx)} ${n(cy)})"/>`
    )
  }
  parts.push(`<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r * 0.32)}" fill="${color}" stroke="rgba(0,0,0,.12)"/>`)
  parts.push(`<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r * 0.14)}" fill="rgba(0,0,0,.18)"/>`)
  return parts.join('')
}

function leaf(x: number, y: number, rot: number, s = 1) {
  return `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(14 * s)}" ry="${n(34 * s)}" fill="#5a8f5a" opacity=".9" transform="rotate(${n(rot)} ${n(x)} ${n(y)})"/>`
}

function cluster(rand: () => number, colors: string[], cx: number, cy: number, radius: number, count: number, size: number) {
  const out: string[] = []
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI * 2 * i) / 8 + rand()
    out.push(leaf(cx + Math.cos(a) * radius * 0.95, cy + Math.sin(a) * radius * 0.95, (a * 180) / Math.PI + 90, 1.2))
  }
  for (let i = 0; i < count; i++) {
    const a = rand() * Math.PI * 2
    const d = Math.sqrt(rand()) * radius * 0.8
    out.push(flower(cx + Math.cos(a) * d, cy + Math.sin(a) * d, size * (0.8 + rand() * 0.4), colors[i % colors.length], rand() * 90, 7 + Math.floor(rand() * 4)))
  }
  return out.join('')
}

export function renderFlowerSvg(p: Pick<Product, 'slug' | 'name' | 'art'>) {
  const rand = seeded(p.slug)
  const { kind, colors, bg } = p.art
  const body: string[] = []

  switch (kind) {
    case 'bouquet':
      body.push(cluster(rand, colors, 300, 250, 140, 16, 46))
      body.push('<path d="M170 300 L300 560 L430 300 Z" fill="#e8d5c4" stroke="#c9a98c" stroke-width="3"/>')
      body.push('<path d="M300 430 q-60 -20 -70 20 q50 10 70 -20 q60 -20 70 20 q-50 10 -70 -20" fill="#e5989b"/>')
      break
    case 'box':
      body.push(cluster(rand, colors, 300, 300, 120, 18, 40))
      body.push('<rect x="170" y="340" width="260" height="180" rx="12" fill="#2b2d42"/>')
      body.push('<ellipse cx="300" cy="340" rx="130" ry="26" fill="#3d405b"/>')
      body.push('<rect x="170" y="420" width="260" height="16" fill="#e5989b"/>')
      break
    case 'basket':
      body.push('<path d="M190 330 Q300 120 410 330" fill="none" stroke="#a47148" stroke-width="12"/>')
      body.push(cluster(rand, colors, 300, 320, 130, 15, 44))
      body.push('<path d="M170 360 L430 360 L395 520 L205 520 Z" fill="#c69c6d" stroke="#a47148" stroke-width="4"/>')
      for (let y = 385; y < 520; y += 28) body.push(`<line x1="180" y1="${y}" x2="420" y2="${y}" stroke="#a47148" stroke-width="3"/>`)
      break
    case 'stand':
      body.push('<line x1="300" y1="380" x2="220" y2="585" stroke="#6c584c" stroke-width="10"/>')
      body.push('<line x1="300" y1="380" x2="380" y2="585" stroke="#6c584c" stroke-width="10"/>')
      body.push('<line x1="300" y1="380" x2="300" y2="590" stroke="#6c584c" stroke-width="10"/>')
      body.push(cluster(rand, colors, 300, 240, 160, 22, 44))
      body.push('<path d="M200 330 L230 330 L260 560 L232 560 Z" fill="#d62828" opacity=".85"/>')
      body.push('<path d="M400 330 L370 330 L340 560 L368 560 Z" fill="#d62828" opacity=".85"/>')
      break
    case 'wreath': {
      body.push('<line x1="300" y1="420" x2="230" y2="590" stroke="#6c584c" stroke-width="10"/>')
      body.push('<line x1="300" y1="420" x2="370" y2="590" stroke="#6c584c" stroke-width="10"/>')
      for (let i = 0; i < 22; i++) {
        const a = (Math.PI * 2 * i) / 22
        body.push(leaf(300 + Math.cos(a) * 165, 260 + Math.sin(a) * 165, (a * 180) / Math.PI, 1.1))
      }
      for (let i = 0; i < 20; i++) {
        const a = (Math.PI * 2 * i) / 20
        body.push(flower(300 + Math.cos(a) * 145, 260 + Math.sin(a) * 145, 36, colors[i % colors.length], rand() * 90))
      }
      body.push('<circle cx="300" cy="260" r="95" fill="#f8f9fa" stroke="#ced4da" stroke-width="3"/>')
      break
    }
    case 'orchid': {
      body.push('<path d="M220 440 L380 440 L360 560 L240 560 Z" fill="#f1f3f5" stroke="#adb5bd" stroke-width="4"/>')
      body.push('<ellipse cx="300" cy="440" rx="80" ry="14" fill="#6a994e"/>')
      const stems = 3
      for (let s = 0; s < stems; s++) {
        const dx = (s - 1) * 70
        body.push(`<path d="M${300 + dx * 0.3} 440 Q${300 + dx} 120 ${300 + dx * 2.2} 170" fill="none" stroke="#6a994e" stroke-width="5"/>`)
        for (let k = 0; k < 5; k++) {
          const t = 0.35 + k * 0.14
          const x = (1 - t) * (1 - t) * (300 + dx * 0.3) + 2 * (1 - t) * t * (300 + dx) + t * t * (300 + dx * 2.2)
          const y = (1 - t) * (1 - t) * 440 + 2 * (1 - t) * t * 120 + t * t * 170
          const c = colors[0]
          body.push(`<ellipse cx="${n(x - 16)}" cy="${n(y)}" rx="20" ry="16" fill="${c}" stroke="rgba(0,0,0,.1)"/>`)
          body.push(`<ellipse cx="${n(x + 16)}" cy="${n(y)}" rx="20" ry="16" fill="${c}" stroke="rgba(0,0,0,.1)"/>`)
          body.push(`<ellipse cx="${n(x)}" cy="${n(y - 14)}" rx="11" ry="15" fill="${colors[1] || c}"/>`)
          body.push(`<circle cx="${n(x)}" cy="${n(y + 4)}" r="6" fill="${colors[2] || '#ffd166'}"/>`)
        }
      }
      break
    }
  }

  const title = p.name.replace(/&/g, '&amp;').replace(/</g, '&lt;')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600" role="img" aria-label="${title}"><title>${title}</title><rect width="600" height="600" fill="${bg}"/>${body.join('')}</svg>`
}

export const flowerSvgDataUri = (p: Pick<Product, 'slug' | 'name' | 'art'>) =>
  `data:image/svg+xml;base64,${Buffer.from(renderFlowerSvg(p)).toString('base64')}`
