import type { InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Input({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn('ds-input', className)} {...props} />
}

export function Field({
  id,
  label,
  hint,
  className,
  children,
}: {
  id: string
  label: string
  hint?: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cn('ds-field', className)}>
      <label htmlFor={id} className="ds-field-label">
        {label}
      </label>
      {children}
      {hint ? <span className="ds-field-hint">{hint}</span> : null}
    </div>
  )
}
