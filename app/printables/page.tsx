import type { Metadata } from 'next'
import '@/app/styles/printable.css'
import { AppShell } from '@/app/components/shell/AppShell'
import { ToolCard, ToolCardGrid, ToolSeeAllCard } from '@/app/components/shell/ToolCard'
import { Breadcrumbs } from '@/app/components/ds/Breadcrumbs'
import { site } from '@/lib/config'
import { buildMetadata } from '@/lib/seo'
import { ALL_PRINTABLE_TEMPLATES } from '@/lib/printable-editor/templates'
import { getTool, tools } from '@/lib/tools'

export const metadata: Metadata = buildMetadata({
  title: 'Free Printable Budget Planners',
  description:
    'Customize student budget templates, savings challenges, weekly meal planners, and debt sheets live in your browser, then export PDF, PNG, or CSV.',
  path: '/printables',
})

export default function PrintablesPage() {
  const printableTools = ALL_PRINTABLE_TEMPLATES.map(template => {
    const matched = getTool(template.toolSlug)
    return (
      matched || {
        slug: template.id,
        href: template.route,
        title: template.name,
        summary: template.summary,
        category: 'printables' as const,
        kind: 'printable' as const,
      }
    )
  })

  const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'BudgetLoom Free Printable Budget Planners',
    numberOfItems: printableTools.length,
    itemListElement: printableTools.map((tool, index) => ({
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
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Tools', href: '/tools' },
            { label: 'Printables' },
          ]}
        />
        <div className="jk-status-row" style={{ marginTop: 4 }}>
          <span className="jk-count-pill">{ALL_PRINTABLE_TEMPLATES.length} interactive studios</span>
          <span className="jk-local-pill">
            <span className="jk-dot" aria-hidden="true" />
            <span>PDF · PNG · CSV export</span>
          </span>
        </div>
        <h1>Interactive budget printables</h1>
        <p>
          Customize every template live in your browser with your own numbers, themes, and Letter or A4 paper size—then export print-ready PDF, PNG (sheet, social square, or phone wallpaper), or CSV with no sign-up.
        </p>
      </div>

      <ToolCardGrid count={printableTools.length + 1}>
        {printableTools.map(tool => (
          <ToolCard key={tool.slug} tool={tool} headingLevel="h2" />
        ))}
        <ToolSeeAllCard
          href="/tools"
          label={`Browse all ${tools.length} student tools`}
          sublabel="Calculators, GPA math, study timers, and budget sheets"
        />
      </ToolCardGrid>
    </AppShell>
  )
}
