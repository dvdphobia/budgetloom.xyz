'use client'

import { useEffect } from 'react'
import { recordToolVisit } from './recentStorage'

export function ToolVisitTracker({ slug }: { slug: string }) {
  useEffect(() => {
    recordToolVisit(slug)
  }, [slug])

  return null
}
