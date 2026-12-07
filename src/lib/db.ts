import { Pool } from 'pg'
import { promises as fs } from 'fs'
import path from 'path'

/**
 * Lớp lưu trữ:
 * - Có DATABASE_URL  -> PostgreSQL (production trên Render)
 * - Không có         -> file JSON trong .data/ (chỉ dùng khi dev local)
 */

let pool: Pool | null = null
let schemaReady: Promise<void> | null = null

function getPool() {
  const url = process.env.DATABASE_URL
  if (!url) return null
  if (!pool) {
    const needSsl = /sslmode=require/.test(url) || /\.render\.com|neon\.tech|supabase\.co/.test(url)
    pool = new Pool({ connectionString: url, max: 5, connectionTimeoutMillis: 8000, ssl: needSsl ? { rejectUnauthorized: false } : undefined })
  }
  return pool
}

async function ensureSchema(p: Pool) {
  if (!schemaReady) {
    schemaReady = p
      .query(`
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
        CREATE TABLE IF NOT EXISTS contacts (
          id          SERIAL PRIMARY KEY,
          name        TEXT NOT NULL,
          phone       TEXT NOT NULL,
          message     TEXT NOT NULL,
          created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
        );
      `)
      .then(() => undefined)
      .catch((e) => {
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
