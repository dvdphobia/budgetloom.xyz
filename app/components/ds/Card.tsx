import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Card({
  href,
  padded = false,
  className,
  children,
}: {
  href?: string
  padded?: boolean
  className?: string
  children: ReactNode
}) {
  const classes = cn('ds-card', padded && 'ds-card--padded', className)
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }
  return <div className={classes}>{children}</div>
}
