'use client'

import { useEffect } from 'react'
import { Check } from 'lucide-react'

export function Toast({
  message,
  onDone,
  duration = 2400,
}: {
  message: string | null
  onDone?: () => void
  duration?: number
}) {
  useEffect(() => {
    if (!message || !onDone) return
    const timer = setTimeout(onDone, duration)
    return () => clearTimeout(timer)
  }, [message, onDone, duration])

  return (
    <div aria-live="polite" aria-atomic="true">
      {message ? (
        <div className="ds-toast" role="status">
          <Check size={15} aria-hidden="true" />
          <span>{message}</span>
        </div>
      ) : null}
    </div>
  )
}
