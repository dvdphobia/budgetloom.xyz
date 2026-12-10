import type { Metadata } from 'next'
import PrintableToolPage from '@/app/components/printable-editor/PrintableToolPage'
import { buildMetadata } from '@/lib/seo'
import { PRINTABLE_TEMPLATES } from '@/lib/printable-editor/templates'

const template = PRINTABLE_TEMPLATES['free-budget-template']
const ogImg = `${template.route}/opengraph-image`

export const metadata: Metadata = buildMetadata({
  title: template.seoTitle,
  description: template.description,
  path: template.route,
})

export default function FreeBudgetTemplatePage() {
  return <PrintableToolPage template={template} ogImagePath={ogImg} />
}
