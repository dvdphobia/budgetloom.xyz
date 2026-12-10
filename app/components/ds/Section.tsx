import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Container({
  narrow = false,
  className,
  children,
}: {
  narrow?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cn('container', narrow && 'narrow', className)}>
      {children}
    </div>
  )
}

export function Section({
  id,
  tinted = false,
  className,
  children,
}: {
  id?: string
  tinted?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      className={cn('ds-section', tinted && 'ds-section--tinted', className)}
    >
      {children}
    </section>
  )
}
