import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { AppShell } from '@/app/components/shell/AppShell'
import { ToolMiniPreview } from '@/app/components/shell/ToolMiniPreview'
import ToolDirectory from '@/app/components/ToolDirectory'
import { Breadcrumbs } from '@/app/components/ds/Breadcrumbs'
import { CategoryIcon } from '@/app/components/ds/CategoryIcon'
import { site } from '@/lib/config'
import { featuredByCategory } from '@/lib/popular'
import { buildMetadata } from '@/lib/seo'
import { toolCategories, tools, toolsInCategory } from '@/lib/tools'

export const metadata: Metadata = buildMetadata({
  title: 'Free Student Money & School Tools',
  description: `Browse all ${tools.length} free BudgetLoom tools for college budgets, student loans, GPA math, and printable planners. No sign-up required.`,
  path: '/tools',
})

const cards = tools.map(tool => ({
  slug: tool.slug,
  href: tool.href,
  title: tool.title,
  summary: tool.summary,
  category: tool.category,
  kind: tool.kind,
  keywords: tool.keywords,
}))

export default function ToolsIndexPage() {
  const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'BudgetLoom Free Student Tools',
    numberOfItems: tools.length,
    itemListElement: tools.map((tool, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: tool.title,
      url: `${site.url}${tool.href}`,
    })),
  }

  return (
    <AppShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }}
      />

      <div className="jk-cat-hero">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Tools' }]} />
        <div className="jk-status-row" style={{ marginBottom: 4 }}>
          <span className="jk-count-pill">{tools.length} free tools</span>
          <span className="jk-local-pill">
            <span className="jk-dot" aria-hidden="true" />
            <span>Runs locally · No sign-up</span>
          </span>
        </div>
        <h1>All student tools</h1>
        <p>
          Search every calculator, grade planner, study timer, template editor, and printable sheet. Everything runs locally in your browser.
        </p>
      </div>

      <ToolDirectory
        tools={cards}
        categories={toolCategories.map(category => ({
          slug: category.slug,
          name: category.name,
          count: toolsInCategory(category.slug).length,
        }))}
        headingLevel="h2"
      />

      <div style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {toolCategories.map((cat, idx) => {
          const catTools = toolsInCategory(cat.slug)
          const featuredSlugs = featuredByCategory[cat.slug] || []
          const featuredTools = featuredSlugs
            .map(s => catTools.find(t => t.slug === s))
            .filter((t): t is NonNullable<typeof t> => Boolean(t))
          const catHref = cat.slug === 'printables' ? '/printables' : `/tools/category/${cat.slug}`

          return (
            <section key={cat.slug} className="jk-cat-section" aria-labelledby={`dir-cat-${cat.slug}`}>
              <div className="jk-cat-header">
                <div>
                  <div className="jk-cat-eyebrow">
                    <span className="jk-cat-num">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="jk-cat-tag">{cat.name}</span>
                  </div>
                  <h2 id={`dir-cat-${cat.slug}`}>{cat.name}</h2>
                  <p className="jk-cat-desc">{cat.description}</p>
                </div>
                <Link href={catHref} className="jk-cat-count-box" prefetch={false}>
                  <span className="jk-cat-count-num">{catTools.length}</span>
                  <span>tools</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>

              <div className="jk-featured-grid">
                {featuredTools.map(tool => (
                  <Link key={tool.slug} href={tool.href} className="jk-bento-card" prefetch={false}>
                    <div className="jk-preview-stage">
                      <ToolMiniPreview slug={tool.slug} category={tool.category} />
                    </div>
                    <div className="jk-bento-body">
                      <div className="jk-bento-title-row">
                        <span className="cat-icon-sq" data-cat={tool.category}>
                          <CategoryIcon category={tool.category} size={13} />
                        </span>
                        <h3>{tool.title}</h3>
                      </div>
                      <p>{tool.summary}</p>
                      <div className="jk-bento-foot">
                        <span>Open tool</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </AppShell>
  )
}
