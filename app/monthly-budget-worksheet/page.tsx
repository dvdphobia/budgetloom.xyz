import type { Metadata } from 'next'
import PrintableToolPage from '@/app/components/printable-editor/PrintableToolPage'
import { site } from '@/lib/config'
import { PRINTABLE_TEMPLATES } from '@/lib/printable-editor/templates'

const template = PRINTABLE_TEMPLATES['monthly-budget-worksheet']
const url = `${site.url}${template.route}`
const ogImg = `${template.route}/opengraph-image`

export const metadata: Metadata = {
  title: template.seoTitle,
  description: template.description,
  alternates: { canonical: url },
  openGraph: {
    title: template.seoTitle,
    description: template.description,
    url,
    type: 'website',
    images: [{ url: ogImg, width: 1200, height: 630, alt: template.seoTitle }],
  },
  twitter: {
    card: 'summary_large_image',
    title: template.seoTitle,
    description: template.description,
    images: [ogImg],
  },
}

export default function MonthlyBudgetWorksheetPage() {
  return <PrintableToolPage template={template} ogImagePath={ogImg} />
}
