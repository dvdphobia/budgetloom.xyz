import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { AppShell } from '@/app/components/shell/AppShell'
import { ToolCard, ToolCardGrid } from '@/app/components/shell/ToolCard'
import { popularThisWeek } from '@/lib/popular'
import { getTool, tools } from '@/lib/tools'

export default function NotFound() {
  const popular = popularThisWeek.tools
    .map(slug => getTool(slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t))

  return (
    <AppShell>
      <div className="jk-cat-hero">
        <span className="eyebrow">404 · Page not found</span>
        <h1>We couldn’t find that page.</h1>
        <p style={{ marginBottom: 'var(--space-5)' }}>
          The link may have moved or been typed wrong. Press <kbd className="sb-kbd">⌘K</kbd> to search all {tools.length} tools or jump straight to a popular calculator.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
          <Link href="/tools" className="ds-btn ds-btn--primary">
            Browse all tools <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link href="/blog" className="ds-btn ds-btn--ghost">
            Read student guides
          </Link>
        </div>
      </div>

      <section aria-labelledby="not-found-popular">
        <div className="jk-sec-head">
          <h2 id="not-found-popular">Popular tools</h2>
        </div>
        <ToolCardGrid count={popular.length}>
          {popular.map(tool => (
            <ToolCard key={tool.slug} tool={tool} headingLevel="h3" />
          ))}
        </ToolCardGrid>
      </section>
    </AppShell>
  )
}
