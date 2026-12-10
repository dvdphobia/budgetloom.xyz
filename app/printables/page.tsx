import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { AppShell } from '@/app/components/shell/AppShell'
import { ToolMiniPreview } from '@/app/components/shell/ToolMiniPreview'
import { Breadcrumbs } from '@/app/components/ds/Breadcrumbs'
import { CategoryIcon } from '@/app/components/ds/CategoryIcon'
import { buildMetadata } from '@/lib/seo'
import { ALL_PRINTABLE_TEMPLATES } from '@/lib/printable-editor/templates'

export const metadata: Metadata = buildMetadata({
  title: 'Interactive Budget Printables & Template Editors',
  description:
    'Customize budget templates, savings challenges, meal planners, worksheets, spreadsheets, and debt trackers live in your browser. Export print-ready PDF, PNG, or CSV free.',
  path: '/printables',
})

export default function PrintablesPage() {
  return (
    <AppShell>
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

      <div className="jk-featured-grid">
        {ALL_PRINTABLE_TEMPLATES.map(template => (
          <Link href={template.route} className="jk-bento-card" key={template.id} prefetch={false}>
            <div className="jk-preview-stage">
              <ToolMiniPreview slug={template.id} category="printables" />
            </div>
            <div className="jk-bento-body">
              <div className="jk-bento-title-row">
                <span className="cat-icon-sq" data-cat="printables">
                  <CategoryIcon category="printables" size={13} />
                </span>
                <h2>{template.name}</h2>
              </div>
              <p>{template.summary}</p>
              <div className="jk-bento-foot">
                <span>{template.badge} · PDF / PNG / CSV</span>
                <ArrowRight size={13} aria-hidden="true" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </AppShell>
  )
}
