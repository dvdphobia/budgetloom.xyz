'use client'

import { useEffect, useMemo, useState } from 'react'
import { ToolCard } from './ToolCard'
import {
  clearRecentTools,
  getRecentToolEntries,
  RECENT_EVENT,
  type RecentToolEntry,
} from './recentStorage'
import type { ToolCategorySlug, ToolKind } from '@/lib/tools'

export type RecentToolMeta = {
  slug: string
  href: string
  title: string
  summary: string
  category: ToolCategorySlug
  kind: ToolKind
  categoryName: string
}

function formatAge(ts: number): string {
  const mins = Math.max(0, Math.floor((Date.now() - ts) / 60000))
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

export function RecentlyUsedSection({ tools }: { tools: RecentToolMeta[] }) {
  const [entries, setEntries] = useState<RecentToolEntry[]>([])

  useEffect(() => {
    const sync = () => setEntries(getRecentToolEntries())
    sync()
    window.addEventListener(RECENT_EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(RECENT_EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const toolMap = useMemo(() => new Map(tools.map(t => [t.slug, t])), [tools])

  const recentTools = useMemo(
    () =>
      entries
        .map(entry => {
          const meta = toolMap.get(entry.slug)
          return meta ? { ...meta, ts: entry.ts } : null
        })
        .filter((item): item is RecentToolMeta & { ts: number } => Boolean(item))
        .slice(0, 6),
    [entries, toolMap]
  )

  return (
    <section id="recently-used" aria-labelledby="recently-used-heading">
      <div className="jk-sec-head">
        <div>
          <h2 id="recently-used-heading">Recently used</h2>
        </div>
        {recentTools.length > 0 ? (
          <button
            type="button"
            className="ds-btn ds-btn--ghost ds-btn--sm"
            onClick={() => clearRecentTools()}
          >
            Clear history
          </button>
        ) : null}
      </div>

      {recentTools.length === 0 ? (
        <div className="jk-recent-empty">
          <strong>Tools you open show up here</strong>
          <p>Stored only in this browser. Open any calculator, timer, or printable to keep it handy.</p>
        </div>
      ) : (
        <div className="jk-recent-grid">
          {recentTools.map(item => (
            <ToolCard
              key={item.slug}
              tool={item}
              variant="row"
              metaText={formatAge(item.ts)}
            />
          ))}
        </div>
      )}
    </section>
  )
}
