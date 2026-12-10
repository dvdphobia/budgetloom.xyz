import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { AppShell } from '@/app/components/shell/AppShell'
import { CategoryIcon } from '@/app/components/ds/CategoryIcon'
import { popularThisWeek } from '@/lib/popular'
import { getCategory, getTool, kindLabel, tools } from '@/lib/tools'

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
        <div className="jk-compact-grid">
          {popular.map(tool => (
            <Link key={tool.slug} href={tool.href} className="jk-compact-card">
              <span className="cat-icon-sq" data-cat={tool.category} style={{ marginTop: 2 }}>
                <CategoryIcon category={tool.category} size={13} />
              </span>
              <div>
                <h3>{tool.title}</h3>
                <p>{tool.summary}</p>
                <span className="ds-badge" style={{ marginTop: 6 }}>
                  {getCategory(tool.category)?.name} · {kindLabel[tool.kind]}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </AppShell>
  )
}
