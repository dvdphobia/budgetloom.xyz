import type { ReactNode } from 'react'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import { Breadcrumbs, type Crumb } from './Breadcrumbs'
import { Container } from './Section'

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
    <>
      <Header />
      <main id="main">
        <Container>
          <article className="prose-page">
            <Breadcrumbs items={breadcrumbs} />
            {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
            <h1>{title}</h1>
            {description ? <p className="article-sub">{description}</p> : null}
            <div className="article-body">{children}</div>
          </article>
        </Container>
      </main>
      <Footer />
    </>
  )
}
