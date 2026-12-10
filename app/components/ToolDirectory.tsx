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

export type DirectoryCategory = { slug: ToolCategorySlug | 'all'; name: string }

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

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return
      }
      event.preventDefault()
      document.getElementById('tool-search')?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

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
        Search tools
      </label>
      <div className="hub-search">
        <input
          id="tool-search"
          type="search"
          placeholder="Search GPA, rent, loans, tip, citation..."
          value={query}
          autoComplete="off"
          enterKeyHint="search"
          onChange={event => setQuery(event.target.value)}
        />
      </div>

      <div className="hub-chips" role="toolbar" aria-label="Filter by category">
        {lockedCategory ? (
          <Link href="/tools" className="hub-chip">
            All tools
          </Link>
        ) : (
          <button
            type="button"
            className="hub-chip"
            aria-pressed={category === 'all'}
            onClick={() => setCategory('all')}
          >
            All
          </button>
        )}
        {categories
          .filter(item => item.slug !== 'all')
          .map(item =>
            lockedCategory ? (
              <Link
                key={item.slug}
                href={`/tools/category/${item.slug}`}
                className={`hub-chip ${item.slug === lockedCategory ? 'is-on' : ''}`}
                aria-current={item.slug === lockedCategory ? 'page' : undefined}
              >
                {item.name}
              </Link>
            ) : (
              <button
                key={item.slug}
                type="button"
                className="hub-chip"
                aria-pressed={category === item.slug}
                onClick={() => setCategory(item.slug)}
              >
                {item.name}
              </button>
            )
          )}
      </div>

      <p className="hub-count" aria-live="polite">
        {filtered.length === poolSize && query.trim() === ''
          ? `${poolSize} free tools`
          : `${filtered.length} of ${poolSize} tools`}
      </p>

      {filtered.length === 0 ? (
        <p className="hub-empty">Nothing matches that. Try GPA, rent, loan, or tip.</p>
      ) : (
        <div className="tool-grid">
          {filtered.map(tool => (
            <Link key={tool.slug} href={tool.href} className="tool-card" prefetch={false}>
              <div className="tool-card-top">
                <span className="tool-card-kicker" data-cat={tool.category}>
                  <CategoryIcon category={tool.category} size={13} />
                  {names.get(tool.category) || tool.category}
                </span>
                <span className="ds-badge">{kindLabel[tool.kind]}</span>
              </div>
              <CardHeading className="tool-card-title">{tool.title}</CardHeading>
              <p>{tool.summary}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
