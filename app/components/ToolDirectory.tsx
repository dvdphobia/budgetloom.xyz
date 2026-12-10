'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import '@/app/styles/tools.css'
import { ToolCard, ToolCardGrid } from '@/app/components/shell/ToolCard'
import type { ToolCategorySlug, ToolKind } from '@/lib/tools'

export type DirectoryTool = {
  slug: string
  href: string
  title: string
  summary: string
  category: ToolCategorySlug
  kind: ToolKind
  keywords: string[]
}

export type DirectoryCategory = {
  slug: ToolCategorySlug | 'all'
  name: string
  description?: string
  count?: number
}

export default function ToolDirectory({
  tools,
  categories,
  initialQuery = '',
  initialCategory = 'all',
  lockedCategory,
  groupByCategory = false,
  headingLevel = 'h2',
}: {
  tools: DirectoryTool[]
  categories: DirectoryCategory[]
  initialQuery?: string
  initialCategory?: string
  lockedCategory?: ToolCategorySlug
  groupByCategory?: boolean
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

  const showGroupedSections =
    groupByCategory && !lockedCategory && category === 'all' && query.trim() === ''

  const orderedCategories = useMemo(
    () => categories.filter(c => c.slug !== 'all'),
    [categories]
  )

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
        {orderedCategories.map(item => {
          const catCount = item.count ?? countsByCategory.get(item.slug) ?? 0
          const catHref = item.slug === 'printables' ? '/printables' : `/tools/category/${item.slug}`
          return lockedCategory ? (
            <Link
              key={item.slug}
              href={catHref}
              className={`hub-chip ${item.slug === lockedCategory ? 'is-on' : ''}`}
              aria-current={item.slug === lockedCategory ? 'page' : undefined}
            >
              {item.name} <span style={{ opacity: 0.85, fontFamily: 'var(--font-mono), monospace', fontSize: '0.74rem' }}>{catCount}</span>
            </Link>
          ) : (
            <button
              key={item.slug}
              type="button"
              className="hub-chip"
              aria-pressed={category === item.slug}
              onClick={() => setCategory(item.slug)}
            >
              {item.name} <span style={{ opacity: 0.85, fontFamily: 'var(--font-mono), monospace', fontSize: '0.74rem', marginLeft: 4 }}>{catCount}</span>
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
      ) : showGroupedSections ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
          {orderedCategories.map((cat, idx) => {
            const catTools = filtered.filter(t => t.category === cat.slug)
            if (catTools.length === 0) return null
            const catHref = cat.slug === 'printables' ? '/printables' : `/tools/category/${cat.slug}`
            return (
              <section key={cat.slug} className="jk-cat-section" aria-labelledby={`dir-cat-${cat.slug}`}>
                <div className="jk-cat-header">
                  <div>
                    <div className="jk-cat-eyebrow">
                      <span className="jk-cat-num">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="jk-cat-tag">{cat.name}</span>
                    </div>
                    <h2 id={`dir-cat-${cat.slug}`}>{cat.name}</h2>
                    {cat.description ? <p className="jk-cat-desc">{cat.description}</p> : null}
                  </div>
                  <Link href={catHref} className="jk-cat-count-box" prefetch={false}>
                    <span className="jk-cat-count-num">{catTools.length}</span>
                    <span>tools</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
                <ToolCardGrid count={catTools.length}>
                  {catTools.map(tool => (
                    <ToolCard key={tool.slug} tool={tool} headingLevel="h3" />
                  ))}
                </ToolCardGrid>
              </section>
            )
          })}
        </div>
      ) : (
        <ToolCardGrid count={filtered.length}>
          {filtered.map(tool => (
            <ToolCard key={tool.slug} tool={tool} headingLevel={headingLevel} />
          ))}
        </ToolCardGrid>
      )}
    </div>
  )
}
