import { Pool } from 'pg'
import { promises as fs } from 'fs'
import path from 'path'
import { retiredSampleSlugs, seedProducts, type Product } from '@/data/products'

/**
 * Lớp lưu trữ:
 * - Có DATABASE_URL  -> PostgreSQL (production trên Render)
 * - Không có         -> file JSON trong .data/ (chỉ dùng khi dev local)
 */

let pool: Pool | null = null
let schemaReady: Promise<void> | null = null

/**
 * Chuỗi kết nối hợp lệ -> dùng nguyên. Mật khẩu có ký tự đặc biệt chưa mã hoá (# / ? [ ] ...) làm
 * `new URL` của pg báo "Invalid URL" -> tự tách: mật khẩu là phần giữa ':' sau user và '@' cuối cùng.
 */
function connectionConfig(url: string) {
  try {
    new URL(url)
    return { connectionString: url }
  } catch {
    const m = /^postgres(?:ql)?:\/\/([^:@/]+):(.*)@([^@:/?#]+)(?::(\d+))?\/([^?#]*)/.exec(url.trim())
    if (!m) throw new Error('DATABASE_URL không đúng dạng postgresql://user:matkhau@host:cong/db')
    const decode = (v: string) => { try { return decodeURIComponent(v) } catch { return v } }
    const [, user, rawPw, host, port = '5432', database] = m
    return { user, host, port: Number(port), database: decode(database || 'postgres'), password: /%[0-9A-Fa-f]{2}/.test(rawPw) ? decode(rawPw) : rawPw }
  }
}

function getPool() {
  const url = process.env.DATABASE_URL
  if (!url) return null
  if (!pool) {
    const needSsl = /sslmode=require/.test(url) || /\.render\.com|neon\.tech|supabase\.co/.test(url)
    // Lúc build Next chạy nhiều worker song song, mỗi worker 1 pool -> giới hạn 1 kết nối và nhả ngay khi rảnh,
    // tránh vượt số kết nối của Supabase Session pooler ("too many clients" / "max clients reached").
    const building = isBuildPhase()
    pool = new Pool({
      ...connectionConfig(url),
      max: building ? 1 : 5,
      idleTimeoutMillis: building ? 200 : 10000,
      allowExitOnIdle: building,
      connectionTimeoutMillis: 8000,
      ssl: needSsl ? { rejectUnauthorized: false } : undefined
    })
  }
  return pool
}

const TABLES = ['orders', 'reviews', 'products', 'images', 'image_variants', 'settings', 'contacts']

async function ensureSchema(p: Pool) {
  if (!schemaReady) {
    schemaReady = (async () => {
      // Bảng đã có đủ thì không chạy CREATE (CREATE ... IF NOT EXISTS vẫn lỗi khi DB chỉ cho đọc)
      const { rows } = await p.query<{ n: number }>(
        'SELECT count(*)::int AS n FROM pg_tables WHERE schemaname = current_schema() AND tablename = ANY($1::text[])',
        [TABLES]
      )
      if (rows[0].n < TABLES.length) await p.query(`
        CREATE TABLE IF NOT EXISTS orders (
          id            SERIAL PRIMARY KEY,
          code          TEXT UNIQUE NOT NULL,
          customer      JSONB NOT NULL,
          items         JSONB NOT NULL,
          subtotal      INTEGER NOT NULL,
          shipping_fee  INTEGER NOT NULL,
          total         INTEGER NOT NULL,
          status        TEXT NOT NULL DEFAULT 'new',
          created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
        );
        CREATE TABLE IF NOT EXISTS reviews (
          id            SERIAL PRIMARY KEY,
          product_slug  TEXT,
          name          TEXT NOT NULL,
          rating        SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
          content       TEXT NOT NULL,
          approved      BOOLEAN NOT NULL DEFAULT false,
          created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
        );
        CREATE INDEX IF NOT EXISTS reviews_product_idx ON reviews (product_slug, approved);
        CREATE TABLE IF NOT EXISTS products (
          slug        TEXT PRIMARY KEY,
          name        TEXT NOT NULL,
          category    TEXT NOT NULL,
          price       INTEGER NOT NULL,
          old_price   INTEGER,
          short       TEXT NOT NULL DEFAULT '',
          details     TEXT NOT NULL DEFAULT '',
          flowers     JSONB NOT NULL DEFAULT '[]'::jsonb,
          size        TEXT NOT NULL DEFAULT '',
          photo       TEXT,
          image_id    INTEGER,
          featured    BOOLEAN NOT NULL DEFAULT false,
          active      BOOLEAN NOT NULL DEFAULT true,
          sort        INTEGER NOT NULL DEFAULT 0,
          updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
        );
        CREATE INDEX IF NOT EXISTS products_category_idx ON products (category, active);
        CREATE TABLE IF NOT EXISTS images (
          id          SERIAL PRIMARY KEY,
          mime        TEXT NOT NULL,
          data        BYTEA NOT NULL,
          width       INTEGER,
          height      INTEGER,
          created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
        );
        CREATE TABLE IF NOT EXISTS image_variants (
          image_id    INTEGER NOT NULL,
          kind        TEXT NOT NULL,
          data        BYTEA NOT NULL,
          PRIMARY KEY (image_id, kind)
        );
        CREATE TABLE IF NOT EXISTS settings (
          key    TEXT PRIMARY KEY,
          value  TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS contacts (
          id          SERIAL PRIMARY KEY,
          name        TEXT NOT NULL,
          phone       TEXT NOT NULL,
          message     TEXT NOT NULL,
          created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
        );
      `)
      try {
        await seedOnce(p)
      } catch (e) {
        // Nạp mẫu lỗi không được chặn việc đọc/ghi dữ liệu
        console.error('seedOnce failed', e)
      }
    })().catch((e) => {
      schemaReady = null
      throw e
    })
  }
  return schemaReady
}

const dataDir = path.join(process.cwd(), '.data')

async function readJson<T>(file: string): Promise<T[]> {
  try {
    return JSON.parse(await fs.readFile(path.join(dataDir, file), 'utf8')) as T[]
  } catch {
    return []
  }
}

async function writeJson<T>(file: string, rows: T[]) {
  await fs.mkdir(dataDir, { recursive: true })
  await fs.writeFile(path.join(dataDir, file), JSON.stringify(rows, null, 2), "utf8")
}

async function appendJson<T>(file: string, row: T) {
  await fs.mkdir(dataDir, { recursive: true })
  const rows = await readJson<T>(file)
  rows.unshift(row)
  await fs.writeFile(path.join(dataDir, file), JSON.stringify(rows, null, 2), 'utf8')
}

export interface OrderRecord {
  code: string
  customer: Record<string, string>
  items: { slug: string; name: string; price: number; qty: number }[]
  subtotal: number
  shipping_fee: number
  total: number
  status: string
  created_at: string
}

export async function insertOrder(o: Omit<OrderRecord, 'status' | 'created_at'>) {
  const p = getPool()
  if (!p) {
    await appendJson<OrderRecord>('orders.json', { ...o, status: 'new', created_at: new Date().toISOString() })
    return
  }
  await ensureSchema(p)
  await p.query(
    'INSERT INTO orders (code, customer, items, subtotal, shipping_fee, total) VALUES ($1, $2, $3, $4, $5, $6)',
    [o.code, JSON.stringify(o.customer), JSON.stringify(o.items), o.subtotal, o.shipping_fee, o.total]
  )
}

export async function listOrders(limit = 200): Promise<OrderRecord[]> {
  const p = getPool()
  if (!p) return (await readJson<OrderRecord>('orders.json')).slice(0, limit)
  await ensureSchema(p)
  const { rows } = await p.query(
    'SELECT code, customer, items, subtotal, shipping_fee, total, status, created_at FROM orders ORDER BY created_at DESC LIMIT $1',
    [limit]
  )
  return rows
}

export async function insertContact(c: { name: string; phone: string; message: string }) {
  const p = getPool()
  if (!p) return appendJson('contacts.json', { ...c, created_at: new Date().toISOString() })
  await ensureSchema(p)
  await p.query('INSERT INTO contacts (name, phone, message) VALUES ($1, $2, $3)', [c.name, c.phone, c.message])
}

export async function dbHealth() {
  const p = getPool()
  if (!p) return 'file'
  await p.query('SELECT 1')
  return 'postgres'
}

// ---------------- Đánh giá khách hàng ----------------

export interface ReviewRecord {
  id: number
  product_slug: string | null
  name: string
  rating: number
  content: string
  approved: boolean
  created_at: string
}

/** Khi next build đang prerender thì không gọi DB (Render build không chắc truy cập được DB) */
const isBuild = () => process.env.NEXT_PHASE === "phase-production-build"

export async function insertReview(r: { product_slug: string | null; name: string; rating: number; content: string }) {
  const p = getPool()
  if (!p) {
    const rows = await readJson<ReviewRecord>("reviews.json")
    const id = rows.reduce((m, x) => Math.max(m, x.id), 0) + 1
    await appendJson<ReviewRecord>("reviews.json", { ...r, id, approved: false, created_at: new Date().toISOString() })
    return
  }
  await ensureSchema(p)
  await p.query("INSERT INTO reviews (product_slug, name, rating, content) VALUES ($1, $2, $3, $4)", [r.product_slug, r.name, r.rating, r.content])
}

/** Đánh giá đã duyệt (productSlug = undefined: tất cả) */
export async function approvedReviews(productSlug?: string, limit = 20): Promise<ReviewRecord[]> {
  if (isBuild()) return []
  try {
    const p = getPool()
    if (!p) {
      return (await readJson<ReviewRecord>("reviews.json"))
        .filter((r) => r.approved && (productSlug === undefined || r.product_slug === productSlug))
        .slice(0, limit)
    }
    await ensureSchema(p)
    const { rows } = productSlug === undefined
      ? await p.query("SELECT * FROM reviews WHERE approved ORDER BY created_at DESC LIMIT $1", [limit])
      : await p.query("SELECT * FROM reviews WHERE approved AND product_slug = $1 ORDER BY created_at DESC LIMIT $2", [productSlug, limit])
    return rows
  } catch (e) {
    console.error("approvedReviews failed", e)
    return []
  }
}

export async function reviewStats(productSlug: string): Promise<{ count: number; avg: number }> {
  if (isBuild()) return { count: 0, avg: 0 }
  try {
    const p = getPool()
    if (!p) {
      const rows = (await readJson<ReviewRecord>("reviews.json")).filter((r) => r.approved && r.product_slug === productSlug)
      return { count: rows.length, avg: rows.length ? rows.reduce((s, r) => s + r.rating, 0) / rows.length : 0 }
    }
    await ensureSchema(p)
    const { rows } = await p.query("SELECT COUNT(*)::int AS count, COALESCE(AVG(rating), 0)::float AS avg FROM reviews WHERE approved AND product_slug = $1", [productSlug])
    return rows[0]
  } catch (e) {
    console.error("reviewStats failed", e)
    return { count: 0, avg: 0 }
  }
}

export async function allReviews(limit = 300): Promise<ReviewRecord[]> {
  const p = getPool()
  if (!p) return (await readJson<ReviewRecord>("reviews.json")).slice(0, limit)
  await ensureSchema(p)
  const { rows } = await p.query("SELECT * FROM reviews ORDER BY approved ASC, created_at DESC LIMIT $1", [limit])
  return rows
}

export async function setReviewApproved(id: number, approved: boolean) {
  const p = getPool()
  if (!p) {
    const rows = await readJson<ReviewRecord>("reviews.json")
    await writeJson("reviews.json", rows.map((r) => (r.id === id ? { ...r, approved } : r)))
    return
  }
  await ensureSchema(p)
  await p.query("UPDATE reviews SET approved = $2 WHERE id = $1", [id, approved])
}

export async function deleteReview(id: number) {
  const p = getPool()
  if (!p) {
    const rows = await readJson<ReviewRecord>("reviews.json")
    await writeJson("reviews.json", rows.filter((r) => r.id !== id))
    return
  }
  await ensureSchema(p)
  await p.query("DELETE FROM reviews WHERE id = $1", [id])
}

// ---------------- Sản phẩm & ảnh ----------------

/**
 * Nạp sản phẩm vào DB, mỗi phiên bản dữ liệu đúng 1 lần (xoá sản phẩm sau đó sẽ không bị nạp lại).
 * v2: thêm sản phẩm thật của shop, ẩn (không xoá) sản phẩm mẫu đã thay thế.
 * v3: thêm bánh sinh nhật, mâm quả cưới (chỉ nạp 2 danh mục mới nếu DB đã có v2).
 */
const SEED_VERSION = 'products_seeded_v3'
const V3_CATEGORIES = ['banh-sinh-nhat', 'mam-qua-cuoi']
const hasSetting = async (p: Pool, key: string) => Boolean((await p.query('SELECT 1 FROM settings WHERE key = $1', [key])).rowCount)
async function seedOnce(p: Pool) {
  if (await hasSetting(p, SEED_VERSION)) return
  const hadV1 = await hasSetting(p, 'products_seeded')
  const hadV2 = await hasSetting(p, 'products_seeded_v2')
  if (hadV1 && !hadV2) {
    await p.query('UPDATE products SET active = false WHERE slug = ANY($1::text[])', [retiredSampleSlugs])
  }
  const toInsert = hadV2 ? seedProducts.filter((x) => V3_CATEGORIES.includes(x.category)) : seedProducts
  for (const x of toInsert) {
    const i = seedProducts.indexOf(x)
    await p.query(
      `INSERT INTO products (slug, name, category, price, old_price, short, details, flowers, size, photo, featured, active, sort, updated_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,true,$12,$13) ON CONFLICT (slug) DO NOTHING`,
      [x.slug, x.name, x.category, x.price, x.oldPrice ?? null, x.short, x.details, JSON.stringify(x.flowers), x.size, x.photo ?? null, Boolean(x.featured), i, x.updatedAt]
    )
  }
  await p.query("INSERT INTO settings (key, value) VALUES ('products_seeded', now()::text) ON CONFLICT DO NOTHING")
  for (const key of ['products_seeded_v2', SEED_VERSION]) {
    await p.query('INSERT INTO settings (key, value) VALUES ($1, now()::text) ON CONFLICT DO NOTHING', [key])
  }
}

interface ProductRow {
  slug: string; name: string; category: string; price: number; old_price: number | null; short: string; details: string
  flowers: string[]; size: string; photo: string | null; image_id: number | null; featured: boolean; active: boolean; sort: number; updated_at: string | Date
}

const toProduct = (r: ProductRow): Product => ({
  slug: r.slug,
  name: r.name,
  category: r.category as Product["category"],
  price: r.price,
  oldPrice: r.old_price ?? undefined,
  short: r.short,
  details: r.details,
  flowers: r.flowers || [],
  size: r.size,
  photo: r.photo ?? undefined,
  imageId: r.image_id ?? undefined,
  featured: r.featured,
  active: r.active,
  sort: r.sort,
  updatedAt: new Date(r.updated_at).toISOString().slice(0, 10)
})

/** File dự phòng khi dev local không có DB */
async function fileProducts(): Promise<Product[]> {
  const rows = await readJson<Product>("products.json")
  if (rows.length) return rows
  const seeded = seedProducts.map((x, i) => ({ ...x, active: true, sort: i }))
  await writeJson("products.json", seeded)
  return seeded
}

export const isBuildPhase = () => process.env.NEXT_PHASE === "phase-production-build"
export const hasDb = () => Boolean(process.env.DATABASE_URL)

export async function dbListProducts(includeInactive = false): Promise<Product[]> {
  const p = getPool()
  const list = p
    ? (await ensureSchema(p), (await p.query<ProductRow>("SELECT * FROM products ORDER BY sort ASC, updated_at DESC")).rows.map(toProduct))
    : (await fileProducts()).slice().sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0))
  return includeInactive ? list : list.filter((x) => x.active !== false)
}

export async function dbSaveProduct(x: Product, originalSlug?: string) {
  const p = getPool()
  const now = new Date().toISOString()
  if (!p) {
    const rows = await fileProducts()
    const key = originalSlug || x.slug
    const idx = rows.findIndex((r) => r.slug === key)
    const next = { ...x, updatedAt: now.slice(0, 10) }
    if (idx >= 0) rows[idx] = next
    else rows.unshift(next)
    await writeJson("products.json", rows)
    return
  }
  await ensureSchema(p)
  const vals = [x.slug, x.name, x.category, x.price, x.oldPrice ?? null, x.short, x.details, JSON.stringify(x.flowers), x.size, x.photo ?? null, x.imageId ?? null, Boolean(x.featured), x.active !== false, x.sort ?? 0]
  if (originalSlug) {
    await p.query(
      `UPDATE products SET slug=$1, name=$2, category=$3, price=$4, old_price=$5, short=$6, details=$7, flowers=$8, size=$9, photo=$10,
       image_id=$11, featured=$12, active=$13, sort=$14, updated_at=now() WHERE slug=$15`,
      [...vals, originalSlug]
    )
  } else {
    await p.query(
      `INSERT INTO products (slug, name, category, price, old_price, short, details, flowers, size, photo, image_id, featured, active, sort)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
      vals
    )
  }
}

export async function dbDeleteProduct(slug: string) {
  const p = getPool()
  if (!p) {
    await writeJson("products.json", (await fileProducts()).filter((r) => r.slug !== slug))
    return
  }
  await ensureSchema(p)
  await p.query("DELETE FROM products WHERE slug = $1", [slug])
}

export async function dbInsertImage(img: { mime: string; data: Buffer; width?: number; height?: number }): Promise<number> {
  const p = getPool()
  if (!p) {
    const meta = await readJson<{ id: number; mime: string }>("images.json")
    const id = meta.reduce((m, x) => Math.max(m, x.id), 0) + 1
    await fs.mkdir(path.join(dataDir, "images"), { recursive: true })
    await fs.writeFile(path.join(dataDir, "images", `${id}.bin`), img.data)
    await appendJson("images.json", { id, mime: img.mime })
    return id
  }
  await ensureSchema(p)
  const { rows } = await p.query("INSERT INTO images (mime, data, width, height) VALUES ($1, $2, $3, $4) RETURNING id", [img.mime, img.data, img.width ?? null, img.height ?? null])
  return rows[0].id
}

export async function dbGetImage(id: number): Promise<{ mime: string; data: Buffer } | null> {
  const p = getPool()
  if (!p) {
    const meta = (await readJson<{ id: number; mime: string }>("images.json")).find((x) => x.id === id)
    if (!meta) return null
    return { mime: meta.mime, data: await fs.readFile(path.join(dataDir, "images", `${id}.bin`)) }
  }
  await ensureSchema(p)
  const { rows } = await p.query("SELECT mime, data FROM images WHERE id = $1", [id])
  return rows[0] || null
}

/** Bản đã co nhỏ (vd. '300:c') lưu sẵn trong DB: lần sau không phải co lại bằng sharp nữa, kể cả sau khi server khởi động lại */
export async function dbGetImageVariant(id: number, kind: string): Promise<Buffer | null> {
  const p = getPool()
  if (!p) return null
  await ensureSchema(p)
  const { rows } = await p.query<{ data: Buffer }>('SELECT data FROM image_variants WHERE image_id = $1 AND kind = $2', [id, kind])
  return rows[0]?.data ?? null
}

export async function dbSaveImageVariant(id: number, kind: string, data: Buffer) {
  const p = getPool()
  if (!p) return
  await ensureSchema(p)
  await p.query('INSERT INTO image_variants (image_id, kind, data) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING', [id, kind, data])
}

export const ORDER_STATUSES = ["new", "confirmed", "delivering", "done", "cancelled"] as const

export async function updateOrderStatus(code: string, status: string) {
  const p = getPool()
  if (!p) {
    const rows = await readJson<OrderRecord>("orders.json")
    await writeJson("orders.json", rows.map((r) => (r.code === code ? { ...r, status } : r)))
    return
  }
  await ensureSchema(p)
  await p.query("UPDATE orders SET status = $2 WHERE code = $1", [code, status])
}

// ---------------- Nội dung trang chủ (chỉnh trong trang quản trị) ----------------

const CONTENT_KEY = 'site_content'

/** Nội dung đã lưu (JSON thô) hoặc null nếu chưa chỉnh lần nào */
export async function dbGetContent(): Promise<unknown | null> {
  const p = getPool()
  if (!p) {
    try {
      return JSON.parse(await fs.readFile(path.join(dataDir, 'content.json'), 'utf8'))
    } catch {
      return null
    }
  }
  await ensureSchema(p)
  const { rows } = await p.query('SELECT value FROM settings WHERE key = $1', [CONTENT_KEY])
  return rows[0] ? JSON.parse(rows[0].value) : null
}

/** Lưu nội dung; null = xoá bản chỉnh, quay về mặc định */
export async function dbSaveContent(content: unknown | null) {
  const p = getPool()
  if (!p) {
    await fs.mkdir(dataDir, { recursive: true })
    if (content === null) await fs.rm(path.join(dataDir, 'content.json'), { force: true })
    else await fs.writeFile(path.join(dataDir, 'content.json'), JSON.stringify(content, null, 2), 'utf8')
    return
  }
  await ensureSchema(p)
  if (content === null) await p.query('DELETE FROM settings WHERE key = $1', [CONTENT_KEY])
  else
    await p.query('INSERT INTO settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value', [
      CONTENT_KEY,
      JSON.stringify(content)
    ])
}
