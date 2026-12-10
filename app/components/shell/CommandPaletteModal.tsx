'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { CornerDownLeft, Search } from 'lucide-react'
import { CategoryIcon } from '@/app/components/ds/CategoryIcon'
import { posts as staticPosts } from '@/lib/posts'
import { getCategory, toolCategories, tools as allTools, toolsInCategory } from '@/lib/tools'
import { getRecentToolEntries } from './recentStorage'

export type PaletteToolItem = {
  slug: string
  href: string
  title: string
  summary: string
  category: string
  categoryName: string
  keywords: string[]
}

export type PaletteCategoryItem = {
  slug: string
  name: string
  href: string
  description: string
  count: number
}

export type PaletteGuideItem = {
  slug: string
  title: string
  description: string
  href: string
  category: string
}

type ResultRow = {
  id: string
  group: string
  title: string
  sub: string
  href: string
  cat: string
}

const tools: PaletteToolItem[] = allTools.map(tool => ({
  slug: tool.slug,
  href: tool.href,
  title: tool.title,
  summary: tool.summary,
  category: tool.category,
  categoryName: getCategory(tool.category)?.name || tool.category,
  keywords: tool.keywords,
}))

const categories: PaletteCategoryItem[] = [
  ...toolCategories.map(cat => ({
    slug: cat.slug,
    name: cat.name,
    href: cat.slug === 'printables' ? '/printables' : `/tools/category/${cat.slug}`,
    description: cat.description,
    count: toolsInCategory(cat.slug).length,
  })),
  {
    slug: 'guides',
    name: 'Guides',
    href: '/blog',
    description: 'Practical guides on student budgets, loans, roommates, and GPA.',
    count: staticPosts.length,
  },
]

const guides: PaletteGuideItem[] = staticPosts.map(post => ({
  slug: post.slug,
  title: post.title,
  description: post.description,
  href: `/blog/${post.slug}`,
  category: post.category,
}))

export default function CommandPaletteModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [recentSlugs, setRecentSlugs] = useState<string[]>([])

  useEffect(() => {
    if (!open) return
    setQuery('')
    setSelectedIdx(0)
    setRecentSlugs(getRecentToolEntries().map(e => e.slug))
    const timer = window.setTimeout(() => inputRef.current?.focus(), 10)
    return () => window.clearTimeout(timer)
  }, [open])

  const toolMap = useMemo(() => new Map(tools.map(t => [t.slug, t])), [tools])

  const rows: ResultRow[] = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) {
      const out: ResultRow[] = []
      const recentItems = recentSlugs
        .map(slug => toolMap.get(slug))
        .filter((t): t is PaletteToolItem => Boolean(t))
        .slice(0, 3)

      for (const item of recentItems) {
        out.push({
          id: `recent-${item.slug}`,
          group: 'Recently used',
          title: item.title,
          sub: item.summary,
          href: item.href,
          cat: item.category,
        })
      }

      for (const cat of categories) {
        out.push({
          id: `cat-${cat.slug}`,
          group: 'Categories',
          title: cat.name,
          sub: `${cat.count} — ${cat.description}`,
          href: cat.href,
          cat: cat.slug,
        })
      }
      return out
    }

    const matchedTools = tools
      .filter(t =>
        [t.title, t.summary, t.categoryName, ...t.keywords].join(' ').toLowerCase().includes(q)
      )
      .slice(0, 8)
      .map(t => ({
        id: `tool-${t.slug}`,
        group: 'Tools',
        title: t.title,
        sub: `${t.categoryName} · ${t.summary}`,
        href: t.href,
        cat: t.category,
      }))

    const matchedCats = categories
      .filter(c => `${c.name} ${c.description}`.toLowerCase().includes(q))
      .slice(0, 3)
      .map(c => ({
        id: `cat-${c.slug}`,
        group: 'Categories',
        title: c.name,
        sub: c.description,
        href: c.href,
        cat: c.slug,
      }))

    const matchedGuides = guides
      .filter(g => `${g.title} ${g.description} ${g.category}`.toLowerCase().includes(q))
      .slice(0, 4)
      .map(g => ({
        id: `guide-${g.slug}`,
        group: 'Guides',
        title: g.title,
        sub: `${g.category} · ${g.description}`,
        href: g.href,
        cat: 'guides',
      }))

    return [...matchedTools, ...matchedCats, ...matchedGuides]
  }, [query, recentSlugs, toolMap, categories, tools, guides])

  useEffect(() => {
    setSelectedIdx(0)
  }, [query, open])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIdx(prev => (rows.length ? (prev + 1) % rows.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIdx(prev => (rows.length ? (prev - 1 + rows.length) % rows.length : 0))
      } else if (e.key === 'Enter' && rows[selectedIdx]) {
        e.preventDefault()
        const target = rows[selectedIdx].href
        onClose()
        router.push(target)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, rows, selectedIdx, onClose, router])

  if (!open) return null

  let currentGroup = ''

  return (
    <div
      className="cmdk-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Search tools, categories, and guides"
      onMouseDown={e => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="cmdk-panel">
        <div className="cmdk-input-row">
          <Search size={17} aria-hidden="true" style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          <label htmlFor="cmdk-search-input" className="sr-only">
            Search tools, categories, and guides
          </label>
          <input
            ref={inputRef}
            id="cmdk-search-input"
            type="search"
            placeholder="Search GPA, rent, loan, split bill, guides..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoComplete="off"
          />
          <button
            type="button"
            className="sb-kbd"
            onClick={onClose}
            style={{ cursor: 'pointer' }}
            aria-label="Close search"
          >
            Esc
          </button>
        </div>

        <div className="cmdk-list" role="listbox" aria-label="Search results">
          {rows.length === 0 ? (
            <div style={{ padding: '1.5rem 1rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              No tools or guides match &ldquo;{query}&rdquo;.
            </div>
          ) : (
            rows.map((row, idx) => {
              const showHeader = row.group !== currentGroup
              currentGroup = row.group
              const isSelected = idx === selectedIdx
              return (
                <div key={row.id}>
                  {showHeader ? <div className="cmdk-group-label">{row.group}</div> : null}
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={`cmdk-item ${isSelected ? 'is-selected' : ''}`}
                    onMouseEnter={() => setSelectedIdx(idx)}
                    onClick={() => {
                      onClose()
                      router.push(row.href)
                    }}
                  >
                    <span className="cmdk-item-left">
                      <span className="cat-icon-sq" data-cat={row.cat}>
                        <CategoryIcon category={row.cat} size={13} />
                      </span>
                      <span className="cmdk-item-text">
                        <span className="cmdk-item-title">{row.title}</span>
                        <span className="cmdk-item-sub">{row.sub}</span>
                      </span>
                    </span>
                    {isSelected ? <CornerDownLeft size={14} aria-hidden="true" /> : null}
                  </button>
                </div>
              )
            })
          )}
        </div>

        <div className="cmdk-footer">
          <span>↑ ↓ navigate · Enter open</span>
          <span className="cmdk-live-dot">
            <span className="jk-dot" aria-hidden="true" />
            <span>{tools.length} tools · runs locally</span>
          </span>
        </div>
      </div>
    </div>
  )
}
