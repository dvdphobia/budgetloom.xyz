import type { Metadata } from 'next'
import { AppShell } from '@/app/components/shell/AppShell'
import ToolDirectory from '@/app/components/ToolDirectory'
import { Breadcrumbs } from '@/app/components/ds/Breadcrumbs'
import { site } from '@/lib/config'
import { buildMetadata } from '@/lib/seo'
import { toolCategories, tools, toolsInCategory } from '@/lib/tools'

export const metadata: Metadata = buildMetadata({
  title: 'Free Student Money & School Tools',
  description: `Browse all ${tools.length} free BudgetLoom calculators, GPA planners, study timers, and printable budget templates for college students with no sign-up required.`,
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
          description: category.description,
          count: toolsInCategory(category.slug).length,
        }))}
        groupByCategory
        headingLevel="h2"
      />
    </AppShell>
  )
}
