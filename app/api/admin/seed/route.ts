import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { query } from '@/lib/db'
import { verifyToken } from '@/lib/auth'
import { posts as staticPosts } from '@/lib/posts'
import { printables as staticPrintables } from '@/lib/printables'
import redirectsList from '@/lib/redirects.json'

export async function POST(request: NextRequest) {
  if (!(await verifyToken(request))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let body: { mode?: string } = {}
  try {
    body = await request.json()
  } catch {
    body = {}
  }
  const mode = body?.mode === 'sync' ? 'sync' : 'seed'

  try {
    if (mode === 'sync') {
      let postsSynced = 0
      for (const post of staticPosts) {
        const updatedIso = post.updated ? `${post.updated}T12:00:00Z` : null
        await query(
          `INSERT INTO posts (slug, title, description, date, category, read_time, content, published, archived, updated_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, true, false, COALESCE($8::timestamptz, NOW()))
           ON CONFLICT (slug) DO UPDATE SET
             title = EXCLUDED.title,
             description = EXCLUDED.description,
             date = EXCLUDED.date,
             category = EXCLUDED.category,
             read_time = EXCLUDED.read_time,
             content = EXCLUDED.content,
             published = true,
             archived = false,
             updated_at = COALESCE($8::timestamptz, NOW())`,
          [
            post.slug,
            post.title,
            post.description,
            post.date,
            post.category,
            post.readTime,
            post.content,
            updatedIso,
          ]
        )
        postsSynced++
      }

      const retiredSlugs = (redirectsList as { source: string }[])
        .filter(r => r.source.startsWith('/blog/'))
        .map(r => r.source.slice('/blog/'.length))

      let postsArchived = 0
      if (retiredSlugs.length > 0) {
        const res = await query(
          'UPDATE posts SET archived = true, published = false, updated_at = NOW() WHERE slug = ANY($1::text[])',
          [retiredSlugs]
        )
        postsArchived = res.rowCount ?? 0
      }

      revalidatePath('/')
      revalidatePath('/blog')
      revalidatePath('/blog/[slug]', 'page')
      revalidatePath('/sitemap.xml')

      return NextResponse.json({ success: true, mode: 'sync', postsSynced, postsArchived })
    }

    let postsCount = 0
    let printablesCount = 0

    for (const post of staticPosts) {
      const existing = await query('SELECT id FROM posts WHERE slug = $1', [post.slug])
      if (existing.rows.length === 0) {
        await query(
          `INSERT INTO posts (slug, title, description, date, category, read_time, content, published)
           VALUES ($1, $2, $3, $4, $5, $6, $7, true)`,
          [post.slug, post.title, post.description, post.date, post.category, post.readTime, post.content]
        )
        postsCount++
      }
    }

    for (const p of staticPrintables) {
      const existing = await query('SELECT id FROM printables WHERE slug = $1', [p.slug])
      if (existing.rows.length === 0) {
        await query(
          `INSERT INTO printables (slug, title, description, price, pages, includes, file_url)
           VALUES ($1, $2, $3, $4, $5, $6, $7)`,
          [p.slug, p.title, p.description, p.price, p.pages, p.includes, '/printables/' + p.slug + '.pdf']
        )
        printablesCount++
      }
    }

    return NextResponse.json({ success: true, postsSeeded: postsCount, printablesSeeded: printablesCount })
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Seed failed' }, { status: 500 })
  }
}
