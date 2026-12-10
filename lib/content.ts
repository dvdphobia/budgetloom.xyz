import { posts as staticPosts, getPostBySlug, type Post } from '@/lib/posts'
import { query } from '@/lib/db'

// Keep the original URLs available throughout gradual CMS migration.
// Explicitly unpublished/archived database rows suppress the static version.
export interface PublicPost extends Post {
  updatedAt?: string
}

function hasDatabase(): boolean {
  return Boolean(
    process.env.POSTGRES_URL || process.env.NEON_POSTGRES_URL ||
    process.env.DATABASE_URL || process.env.NEON_DATABASE_URL ||
    process.env.POSTGRES_PRISMA_URL || process.env.NEON_POSTGRES_PRISMA_URL ||
    process.env.POSTGRES_URL_NON_POOLING || process.env.NEON_POSTGRES_URL_NON_POOLING
  )
}

type DbPost = {
  slug: string
  title: string
  description: string
  date: string
  category: string
  read_time: string
  content: string
  published: boolean
  archived: boolean
  updated_at: string | Date | null
}

function toPost(row: DbPost): PublicPost {
  return {
    slug: row.slug, title: row.title, description: row.description,
    date: row.date, category: row.category, readTime: row.read_time,
    content: row.content, updatedAt: row.updated_at ? new Date(row.updated_at).toISOString() : undefined,
  }
}

function errorCode(error: unknown): string | undefined {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    const code = (error as { code?: unknown }).code
    return typeof code === 'string' ? code : undefined
  }
  return undefined
}

function logDbReadError(error: unknown) {
  const code = errorCode(error)
  const message = error instanceof Error ? error.message.split('\n')[0].slice(0, 300) : 'unknown database error'
  console.error(`BudgetLoom could not read posts${code ? ` (${code})` : ''}: ${message}`)
}

// Public pages must keep serving the reviewed static library when Postgres is
// unreachable, the schema predates the archived column, or the connection
// string cannot be used. A successful read still hides unpublished and archived rows.
async function selectPosts(clause: string, params: unknown[] = []): Promise<DbPost[] | null> {
  const columns = 'slug, title, description, date, category, read_time, content, published, archived, updated_at'
  const legacyColumns = 'slug, title, description, date, category, read_time, content, published, updated_at'
  try {
    const result = await query(`SELECT ${columns} FROM posts ${clause}`, params)
    return result.rows as DbPost[]
  } catch (error) {
    if (errorCode(error) === '42703') {
      try {
        const result = await query(`SELECT ${legacyColumns} FROM posts ${clause}`, params)
        return (result.rows as Array<Omit<DbPost, 'archived'>>).map(row => ({ ...row, archived: false }))
      } catch (retryError) {
        logDbReadError(retryError)
        return null
      }
    }
    logDbReadError(error)
    return null
  }
}

function mergeVisible(rows: DbPost[]): PublicPost[] {
  const persisted = new Map(rows.map(row => [row.slug, row]))
  const inherited = staticPosts.filter(post => !persisted.has(post.slug))
  const published = rows.filter(row => row.published && !row.archived).map(toPost)
  return [...published, ...inherited].sort((a, b) => b.date.localeCompare(a.date))
}

export async function getVisiblePosts(): Promise<PublicPost[]> {
  if (!hasDatabase()) return staticPosts
  const rows = await selectPosts('ORDER BY date DESC')
  if (!rows) return staticPosts
  return mergeVisible(rows)
}

export async function getVisiblePost(slug: string): Promise<PublicPost | null> {
  if (!hasDatabase()) return getPostBySlug(slug) ?? null
  const rows = await selectPosts('WHERE slug = $1 LIMIT 1', [slug])
  if (!rows) return getPostBySlug(slug) ?? null
  const row = rows[0]
  if (row) return row.published && !row.archived ? toPost(row) : null
  return getPostBySlug(slug) ?? null
}
