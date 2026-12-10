'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useId, useMemo, useState } from 'react'
import { ArrowRight, Search } from 'lucide-react'

export type HeroSearchItem = {
  slug: string
  href: string
  title: string
  summary: string
  category: string
  keywords: string[]
}

export default function HeroSearch({ tools }: { tools: HeroSearchItem[] }) {
  const router = useRouter()
  const listId = useId()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [activeIdx, setActiveIdx] = useState(-1)

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('q')
    if (q) {
      setQuery(q)
      setOpen(true)
    }
  }, [])

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return tools
      .filter(t =>
        [t.title, t.summary, t.category, ...t.keywords]
          .join(' ')
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 6)
  }, [query, tools])

  const showList = open && query.trim().length > 0 && matches.length > 0

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (showList && activeIdx >= 0 && matches[activeIdx]) {
      router.push(matches[activeIdx].href)
      return
    }
    const q = query.trim()
    router.push(q ? `/tools?q=${encodeURIComponent(q)}` : '/tools')
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showList) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIdx(i => (i + 1 >= matches.length ? 0 : i + 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIdx(i => (i <= 0 ? matches.length - 1 : i - 1))
    } else if (e.key === 'Escape') {
      setOpen(false)
      setActiveIdx(-1)
    }
  }

  return (
    <div className="hero-search-wrap">
      <form className="hero-search-box" role="search" onSubmit={onSubmit}>
        <Search size={18} aria-hidden="true" style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
        <label htmlFor="hero-tool-search" className="sr-only">
          Search BudgetLoom tools
        </label>
        <input
          id="hero-tool-search"
          type="search"
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={showList && activeIdx >= 0 ? `${listId}-${activeIdx}` : undefined}
          placeholder="Try GPA, student loan, rent, split bill, budget..."
          autoComplete="off"
          value={query}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 140)}
          onChange={e => {
            setQuery(e.target.value)
            setOpen(true)
            setActiveIdx(-1)
          }}
          onKeyDown={onKeyDown}
        />
        <button type="submit" className="ds-btn ds-btn--primary ds-btn--sm">
          Find tool
        </button>
      </form>

      {showList ? (
        <ul id={listId} role="listbox" className="hero-search-listbox" aria-label="Matching tools">
          {matches.map((tool, idx) => (
            <li
              key={tool.slug}
              id={`${listId}-${idx}`}
              role="option"
              aria-selected={idx === activeIdx}
            >
              <Link
                href={tool.href}
                className="hero-search-option"
                aria-selected={idx === activeIdx}
                onMouseDown={e => e.preventDefault()}
                onClick={() => setOpen(false)}
              >
                <div>
                  <strong>{tool.title}</strong>
                  <span>{tool.summary}</span>
                </div>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
