import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'link'
export type ButtonSize = 'sm' | 'md' | 'lg'

type SharedProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
}

type LinkButtonProps = SharedProps & {
  href: string
  target?: string
  rel?: string
  onClick?: () => void
  'aria-label'?: string
}

type NativeButtonProps = SharedProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never
  }

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const { variant = 'primary', size = 'md', className, children } = props
  const classes = cn(
    'ds-btn',
    `ds-btn--${variant}`,
    size !== 'md' && `ds-btn--${size}`,
    className
  )

  if ('href' in props && props.href) {
    const { href, target, rel, onClick, 'aria-label': ariaLabel } = props
    if (href.startsWith('http') || target === '_blank') {
      return (
        <a href={href} className={classes} target={target} rel={rel} onClick={onClick} aria-label={ariaLabel}>
          {children}
        </a>
      )
    }
    return (
      <Link href={href} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {children}
      </Link>
    )
  }

  const { variant: _v, size: _s, className: _c, children: _ch, type = 'button', ...rest } =
    props as NativeButtonProps
  void _v
  void _s
  void _c
  void _ch
  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  )
}
