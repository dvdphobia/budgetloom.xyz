import type { ReactNode } from 'react'
import '@/app/styles/article.css'
import { AppShell } from '@/app/components/shell/AppShell'
import { Breadcrumbs, type Crumb } from './Breadcrumbs'

export function PageLayout({
  breadcrumbs,
  eyebrow,
  title,
  description,
  children,
}: {
  breadcrumbs: Crumb[]
  eyebrow?: string
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <AppShell>
      <article className="prose-page">
        <Breadcrumbs items={breadcrumbs} />
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        <h1>{title}</h1>
        {description ? <p className="article-sub">{description}</p> : null}
        <div className="article-body">{children}</div>
      </article>
    </AppShell>
  )
}
