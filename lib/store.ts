import { appendFile, mkdir, readFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'

/**
 * Append-only JSONL storage. Good for local + single-server deployments.
 * At scale (100k+ visitors/day) point the tracker at GA4/PostHog and the
 * demo form at your CRM instead. Interfaces stay the same.
 */
/** Serverless hosts (Vercel) only allow writes to the temp folder, which is wiped between instances. */
export const EPHEMERAL = Boolean(process.env.VERCEL) && !process.env.ZEPHRA_DATA_DIR
const DATA_DIR =
  process.env.ZEPHRA_DATA_DIR || (EPHEMERAL ? path.join(os.tmpdir(), 'zephra') : path.join(/*turbopackIgnore: true*/ process.cwd(), '.data'))

/** Never throws: a storage problem must not break a visitor's request. */
export async function appendRecord(file: string, record: unknown) {
  try {
    await mkdir(DATA_DIR, { recursive: true })
    await appendFile(path.join(DATA_DIR, file), JSON.stringify(record) + '\n', 'utf8')
    return true
  } catch (err) {
    console.error(`[store] could not write ${file}:`, err instanceof Error ? err.message : err)
    return false
  }
}

export async function readRecords<T>(file: string): Promise<T[]> {
  try {
    const text = await readFile(path.join(DATA_DIR, file), 'utf8')
    return text
      .split('\n')
      .filter(Boolean)
      .flatMap((line) => {
        try {
          return [JSON.parse(line) as T]
        } catch {
          return []
        }
      })
  } catch {
    return []
  }
}

export function isAdmin(request: Request): boolean {
  const token = process.env.ZEPHRA_ADMIN_TOKEN
  if (!token) return false
  const header = request.headers.get('authorization') ?? ''
  const query = new URL(request.url).searchParams.get('token') ?? ''
  return header === `Bearer ${token}` || query === token
}

export const clip = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
