import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Chip({
  href,
  pressed,
  category,
  active,
  onClick,
  className,
  children,
}: {
  href?: string
  pressed?: boolean
  category?: string
  active?: boolean
  onClick?: () => void
  className?: string
  children: ReactNode
}) {
  const catClass = category
    ? `ds-chip--${category.toLowerCase().replace(/\s+/g, '-')}`
    : undefined
  const classes = cn('ds-chip', catClass, active && 'is-active', className)

  if (href) {
    return (
      <Link href={href} className={classes} aria-current={active ? 'page' : undefined}>
        {children}
      </Link>
    )
  }

  return (
    <button
      type="button"
      className={classes}
      aria-pressed={pressed}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
