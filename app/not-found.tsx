import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import HeroSearch from '@/app/components/HeroSearch'
import { CategoryIcon } from '@/app/components/ds/CategoryIcon'
import { Container, Section } from '@/app/components/ds/Section'
import { popularThisWeek } from '@/lib/popular'
import { getCategory, getTool, kindLabel, tools } from '@/lib/tools'

const searchCards = tools.map(tool => ({
  slug: tool.slug,
  href: tool.href,
  title: tool.title,
  summary: tool.summary,
  category: tool.category,
  keywords: tool.keywords,
}))

export default function NotFound() {
  const popular = popularThisWeek.tools
    .map(slug => getTool(slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t))

  return (
    <>
      <Header />
      <main id="main">
        <section className="tool-hero compact">
          <Container>
            <span className="eyebrow">404 · Page not found</span>
            <h1>We couldn’t find that page.</h1>
            <p style={{ marginBottom: 'var(--space-6)' }}>
              The link may have moved or been typed wrong. Search all {tools.length} free tools below or jump straight to a popular calculator.
            </p>
            <HeroSearch tools={searchCards} />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
              <Link href="/tools" className="ds-btn ds-btn--primary">
                Browse all tools <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/blog" className="ds-btn ds-btn--ghost">
                Read student guides
              </Link>
            </div>
          </Container>
        </section>

        <Section>
          <Container>
            <div className="section-header">
              <h2>Popular tools</h2>
            </div>
            <div className="tool-grid">
              {popular.map(tool => (
                <Link key={tool.slug} href={tool.href} className="tool-card">
                  <div className="tool-card-top">
                    <span className="tool-card-kicker" data-cat={tool.category}>
                      <CategoryIcon category={tool.category} size={13} />
                      {getCategory(tool.category)?.name}
                    </span>
                    <span className="ds-badge">{kindLabel[tool.kind]}</span>
                  </div>
                  <h3>{tool.title}</h3>
                  <p>{tool.summary}</p>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}
