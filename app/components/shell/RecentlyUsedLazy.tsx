'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import type { RecentToolMeta } from './RecentlyUsedSection'
import { RECENT_EVENT } from './recentStorage'

const RecentlyUsedSection = dynamic(
  () => import('./RecentlyUsedSection').then(m => ({ default: m.RecentlyUsedSection })),
  { ssr: false }
)

export function RecentlyUsedLazy({ tools }: { tools: RecentToolMeta[] }) {
  const [hasHistory, setHasHistory] = useState(false)

  useEffect(() => {
    const check = () => {
      try {
        const raw = window.localStorage.getItem('bl-recent-tools-v1')
        if (raw && raw !== '[]') setHasHistory(true)
      } catch {
        // ignore
      }
    }
    check()
    window.addEventListener(RECENT_EVENT, check)
    window.addEventListener('storage', check)
    return () => {
      window.removeEventListener(RECENT_EVENT, check)
      window.removeEventListener('storage', check)
    }
  }, [])

  if (hasHistory) {
    return <RecentlyUsedSection tools={tools} />
  }

  return (
    <section id="recently-used" aria-labelledby="recently-used-heading">
      <div className="jk-sec-head">
        <div>
          <h2 id="recently-used-heading">Recently used</h2>
        </div>
      </div>
      <div className="jk-recent-empty">
        <strong>Tools you open show up here</strong>
        <p>Stored only in this browser. Open any calculator, timer, or printable to keep it handy.</p>
      </div>
    </section>
  )
}
