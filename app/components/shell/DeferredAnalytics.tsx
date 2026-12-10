'use client'

import { useEffect } from 'react'

const GA_ID = 'G-CRZCXM56DQ'

export function DeferredAnalytics() {
  useEffect(() => {
    let loaded = false

    const load = () => {
      if (loaded) return
      loaded = true
      cleanup()

      const win = window as unknown as {
        dataLayer?: unknown[]
        gtag?: (...args: unknown[]) => void
      }
      win.dataLayer = win.dataLayer || []
      win.gtag = function gtag(...args: unknown[]) {
        win.dataLayer?.push(args)
      }
      win.gtag('js', new Date())
      win.gtag('config', GA_ID)

      const script = document.createElement('script')
      script.async = true
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
      document.head.appendChild(script)
    }

    const events = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const
    const cleanup = () => {
      events.forEach(ev => window.removeEventListener(ev, load))
      window.clearTimeout(timer)
    }

    events.forEach(ev => window.addEventListener(ev, load, { passive: true, once: true }))
    const timer = window.setTimeout(load, 5500)

    return cleanup
  }, [])

  return null
}
