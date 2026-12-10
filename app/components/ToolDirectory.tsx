'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { CategoryIcon } from '@/app/components/ds/CategoryIcon'
import { kindLabel, type ToolCategorySlug, type ToolKind } from '@/lib/tools'

export type DirectoryTool = {
  slug: string
  href: string
  title: string
  summary: string
  category: ToolCategorySlug
  kind: ToolKind
  keywords: string[]
}

export type DirectoryCategory = { slug: ToolCategorySlug | 'all'; name: string; count?: number }

export default function ToolDirectory({
  tools,
  categories,
  initialQuery = '',
  initialCategory = 'all',
  lockedCategory,
  headingLevel = 'h2',
}: {
  tools: DirectoryTool[]
  categories: DirectoryCategory[]
  initialQuery?: string
  initialCategory?: string
  lockedCategory?: ToolCategorySlug
  headingLevel?: 'h2' | 'h3'
}) {
  const [query, setQuery] = useState(initialQuery)
  const [category, setCategory] = useState(lockedCategory || initialCategory)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const qParam = params.get('q')
    const catParam = params.get('category')
    if (qParam) setQuery(qParam)
    if (!lockedCategory && catParam && categories.some(c => c.slug === catParam)) {
      setCategory(catParam)
    }
  }, [lockedCategory, categories])

  const countsByCategory = useMemo(() => {
    const map = new Map<string, number>()
    for (const t of tools) {
      map.set(t.category, (map.get(t.category) || 0) + 1)
    }
    return map
  }, [tools])

  const poolSize = lockedCategory
    ? tools.filter(tool => tool.category === lockedCategory).length
    : tools.length

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return tools.filter(tool => {
      if (lockedCategory && tool.category !== lockedCategory) return false
      if (!lockedCategory && category !== 'all' && tool.category !== category) return false
      if (!needle) return true
      const haystack = [tool.title, tool.summary, tool.category, tool.kind, ...tool.keywords]
        .join(' ')
        .toLowerCase()
      return haystack.includes(needle)
    })
  }, [tools, query, category, lockedCategory])

  const names = new Map(categories.map(item => [item.slug, item.name]))
  const CardHeading = headingLevel

  return (
    <div className="directory" id="tools">
      <label htmlFor="tool-search" className="sr-only">
        Filter tools
      </label>
      <div className="hub-search">
        <input
          id="tool-search"
          type="search"
          placeholder="Filter tools by name or keyword (GPA, rent, loan, tip, PDF)..."
          value={query}
          autoComplete="off"
          enterKeyHint="search"
          onChange={event => setQuery(event.target.value)}
        />
      </div>

      <div className="hub-chips" role="toolbar" aria-label="Filter by category">
        {lockedCategory ? (
          <Link href="/tools" className="hub-chip">
            All tools ({tools.length})
          </Link>
        ) : (
          <button
            type="button"
            className="hub-chip"
            aria-pressed={category === 'all'}
            onClick={() => setCategory('all')}
          >
            All <span className="sb-count" style={{ marginLeft: 4 }}>{tools.length}</span>
          </button>
        )}
        {categories
          .filter(item => item.slug !== 'all')
          .map(item => {
            const catCount = item.count ?? countsByCategory.get(item.slug) ?? 0
            return lockedCategory ? (
              <Link
                key={item.slug}
                href={`/tools/category/${item.slug}`}
                className={`hub-chip ${item.slug === lockedCategory ? 'is-on' : ''}`}
                aria-current={item.slug === lockedCategory ? 'page' : undefined}
              >
                {item.name} <span style={{ opacity: 0.8, fontFamily: 'var(--font-mono), monospace', fontSize: '0.74rem' }}>{catCount}</span>
              </Link>
            ) : (
              <button
                key={item.slug}
                type="button"
                className="hub-chip"
                aria-pressed={category === item.slug}
                onClick={() => setCategory(item.slug)}
              >
                {item.name} <span style={{ opacity: 0.8, fontFamily: 'var(--font-mono), monospace', fontSize: '0.74rem', marginLeft: 4 }}>{catCount}</span>
              </button>
            )
          })}
      </div>

      <p className="hub-count" aria-live="polite" style={{ fontFamily: 'var(--font-mono), monospace', fontSize: '0.8rem' }}>
        {filtered.length === poolSize && query.trim() === ''
          ? `${poolSize} free tools`
          : `${filtered.length} of ${poolSize} tools`}
      </p>

      {filtered.length === 0 ? (
        <p className="hub-empty">Nothing matches that filter. Try GPA, rent, loan, split, or PDF.</p>
      ) : (
        <div className="jk-compact-grid">
          {filtered.map(tool => (
            <Link key={tool.slug} href={tool.href} className="jk-compact-card" prefetch={false}>
              <span className="cat-icon-sq" data-cat={tool.category} style={{ marginTop: 2 }}>
                <CategoryIcon category={tool.category} size={13} />
              </span>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.4rem', marginBottom: 2 }}>
                  <CardHeading style={{ fontSize: '0.88rem', fontWeight: 700, margin: 0 }}>
                    {tool.title}
                  </CardHeading>
                </div>
                <p>{tool.summary}</p>
                <div style={{ display: 'flex', gap: '0.35rem', marginTop: 6, flexWrap: 'wrap' }}>
                  <span className="ds-badge">{names.get(tool.category) || tool.category}</span>
                  <span className="ds-badge">{kindLabel[tool.kind]}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
