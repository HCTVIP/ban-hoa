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
    pool = new Pool({ connectionString: url, max: 5, ssl: needSsl ? { rejectUnauthorized: false } : undefined })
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
