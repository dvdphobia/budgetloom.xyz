'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { Modal } from './Modal'
import type { SearchItem } from './SearchDialog'

export default function SearchDialogModal({
  open,
  onClose,
  items,
}: {
  open: boolean
  onClose: () => void
  items: SearchItem[]
}) {
  const [query, setQuery] = useState('')

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items.slice(0, 8)
    return items
      .filter(item =>
        [item.title, item.summary, item.category, ...item.keywords]
          .join(' ')
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 8)
  }, [items, query])

  return (
    <Modal open={open} onClose={onClose} title="Find a tool">
      <div className="search-dialog-input-row">
        <Search size={16} aria-hidden="true" />
        <label htmlFor="header-tool-search" className="sr-only">
          Search tools
        </label>
        <input
          id="header-tool-search"
          type="search"
          autoFocus
          placeholder="Search GPA, rent, loan, tip, citation..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>
      <ul className="search-dialog-results">
        {matches.length === 0 ? (
          <li style={{ padding: '0.75rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            No tools match that search.
          </li>
        ) : (
          matches.map(item => (
            <li key={item.slug}>
              <Link href={item.href} onClick={onClose}>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.summary}</span>
                </div>
                <span className="ds-badge">{item.category}</span>
              </Link>
            </li>
          ))
        )}
      </ul>
    </Modal>
  )
}
