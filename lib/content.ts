import { posts as staticPosts, getPostBySlug, type Post } from '@/lib/posts'
import { query } from '@/lib/db'
import redirectsList from '@/lib/redirects.json'

const retiredBlogSlugs = new Set(
  (redirectsList as { source: string }[])
    .filter(r => r.source.startsWith('/blog/'))
    .map(r => r.source.slice('/blog/'.length))
)

// Keep the original URLs available throughout gradual CMS migration.
// A database row for the same slug wins. Unpublished and archived rows
// suppress the bundled copy, but only when the database actually answers.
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
    date: row.date || '', category: row.category, readTime: row.read_time,
    content: row.content, updatedAt: row.updated_at ? new Date(row.updated_at).toISOString() : undefined,
  }
}

function pgCode(error: unknown): string | undefined {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    const code = (error as { code?: unknown }).code
    return typeof code === 'string' ? code : undefined
  }
  return undefined
}

let loggedReadFailure = false

function logReadFailure(error: unknown) {
  if (loggedReadFailure) return
  loggedReadFailure = true
  const code = pgCode(error)
  const message = error instanceof Error ? error.message : 'Unknown database error'
  console.error(
    `PostgreSQL read failed${code ? ` (${code})` : ''}. Public pages are using the bundled articles. ` +
    `In Vercel, set Production POSTGRES_URL to the pooled Neon or Vercel Postgres URL ` +
    `(sslmode=require or sslmode=verify-full; percent-encode reserved characters in the password), then redeploy. ${message}`
  )
}

const POST_COLUMNS = 'slug, title, description, date, category, read_time, content, published, archived, updated_at'
const LEGACY_POST_COLUMNS = 'slug, title, description, date, category, read_time, content, published, updated_at'

// null means the database could not be read. Callers fall back to bundled posts
// so a connection, SSL, or schema problem cannot 500 the public site.
async function selectPosts(whereSql: string, params: unknown[]): Promise<DbPost[] | null> {
  try {
    const result = await query(`SELECT ${POST_COLUMNS} FROM posts ${whereSql}`, params)
    return result.rows as DbPost[]
  } catch (error) {
    // Tables created before the archived column still store the public articles.
    if (pgCode(error) === '42703') {
      try {
        const result = await query(`SELECT ${LEGACY_POST_COLUMNS} FROM posts ${whereSql}`, params)
        return (result.rows as Omit<DbPost, 'archived'>[]).map(row => ({ ...row, archived: false }))
      } catch (retryError) {
        logReadFailure(retryError)
        return null
      }
    }
    // 42P01: the table has not been created yet. Anything else is a failed
    // connection or a bad URL. Either way the bundled guides stay on the page.
    if (pgCode(error) !== '42P01') logReadFailure(error)
    return null
  }
}

function mergeVisible(rows: DbPost[]): PublicPost[] {
  const persisted = new Map(rows.map(row => [row.slug, row]))
  const inherited = staticPosts.filter(
    post => !persisted.has(post.slug) && !retiredBlogSlugs.has(post.slug)
  )
  const published = rows
    .filter(row => row.published && !row.archived && !retiredBlogSlugs.has(row.slug))
    .map(toPost)
  return [...published, ...inherited].sort((a, b) => (b.date || '').localeCompare(a.date || ''))
}

export async function getVisiblePosts(): Promise<PublicPost[]> {
  const fallback = staticPosts.filter(p => !retiredBlogSlugs.has(p.slug))
  if (!hasDatabase()) return fallback
  const rows = await selectPosts('ORDER BY date DESC', [])
  if (!rows) return fallback
  return mergeVisible(rows)
}

export async function getVisiblePost(slug: string): Promise<PublicPost | null> {
  if (retiredBlogSlugs.has(slug)) return null
  if (!hasDatabase()) return getPostBySlug(slug) ?? null
  const rows = await selectPosts('WHERE slug = $1 LIMIT 1', [slug])
  if (!rows) return getPostBySlug(slug) ?? null
  const row = rows[0]
  if (row) return row.published && !row.archived ? toPost(row) : null
  return getPostBySlug(slug) ?? null
}
