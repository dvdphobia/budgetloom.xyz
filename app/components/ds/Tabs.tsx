'use client'

import { useId, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type TabItem = {
  id: string
  label: string
  content: ReactNode
}

export function Tabs({
  items,
  defaultId,
  ariaLabel = 'Sections',
  className,
}: {
  items: TabItem[]
  defaultId?: string
  ariaLabel?: string
  className?: string
}) {
  const baseId = useId()
  const [activeId, setActiveId] = useState(defaultId || items[0]?.id || '')

  const onKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next =
      e.key === 'ArrowRight'
        ? (idx + 1) % items.length
        : (idx - 1 + items.length) % items.length
    const target = items[next]
    if (target) {
      setActiveId(target.id)
      document.getElementById(`${baseId}-tab-${target.id}`)?.focus()
    }
  }

  const current = items.find(i => i.id === activeId) || items[0]

  return (
    <div className={cn('ds-tabs', className)}>
      <div className="ds-tabs-list" role="tablist" aria-label={ariaLabel}>
        {items.map((item, idx) => {
          const selected = item.id === current?.id
          return (
            <button
              key={item.id}
              id={`${baseId}-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              className="ds-tab"
              onClick={() => setActiveId(item.id)}
              onKeyDown={e => onKeyDown(e, idx)}
            >
              {item.label}
            </button>
          )
        })}
      </div>
      {current ? (
        <div
          id={`${baseId}-panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${current.id}`}
          className="ds-tab-panel"
        >
          {current.content}
        </div>
      ) : null}
    </div>
  )
}
