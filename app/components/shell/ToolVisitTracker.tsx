'use client'

import { useEffect } from 'react'
import { recordToolVisit } from './recentStorage'

export function ToolVisitTracker({ slug }: { slug: string }) {
  useEffect(() => {
    let cancelled = false
    const run = () => {
      if (!cancelled) recordToolVisit(slug)
    }

    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(run, { timeout: 1500 })
      return () => {
        cancelled = true
        window.cancelIdleCallback(id)
      }
    }

    const timer = window.setTimeout(run, 600)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [slug])

  return null
}
