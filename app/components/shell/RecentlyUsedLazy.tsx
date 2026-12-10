'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const RecentlyUsedSection = dynamic(
  () => import('./RecentlyUsedSection').then(m => ({ default: m.RecentlyUsedSection })),
  { ssr: false }
)

export function RecentlyUsedLazy() {
  const [hasHistory, setHasHistory] = useState(false)

  useEffect(() => {
    let cancelled = false
    const check = () => {
      if (cancelled) return
      try {
        const raw = window.localStorage.getItem('bl-recent-tools-v1')
        if (raw && raw !== '[]') setHasHistory(true)
      } catch {
        // ignore
      }
    }

    let idleId: number | null = null
    let timerId: number | null = null
    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(check, { timeout: 2500 })
    } else {
      timerId = window.setTimeout(check, 1500)
    }

    const onInteract = () => check()
    window.addEventListener('pointerdown', onInteract, { once: true, passive: true })
    window.addEventListener('keydown', onInteract, { once: true, passive: true })
    window.addEventListener('bl-recent-tools-updated', check)
    window.addEventListener('storage', check)

    return () => {
      cancelled = true
      if (idleId !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId)
      }
      if (timerId !== null) window.clearTimeout(timerId)
      window.removeEventListener('pointerdown', onInteract)
      window.removeEventListener('keydown', onInteract)
      window.removeEventListener('bl-recent-tools-updated', check)
      window.removeEventListener('storage', check)
    }
  }, [])

  if (hasHistory) {
    return <RecentlyUsedSection />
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
