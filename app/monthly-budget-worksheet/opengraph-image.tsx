import { renderOg } from '@/lib/og'
import { PRINTABLE_TEMPLATES } from '@/lib/printable-editor/templates'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  const template = PRINTABLE_TEMPLATES['monthly-budget-worksheet']
  return renderOg({
    eyebrow: 'Interactive Worksheet · PDF, PNG & CSV',
    title: template.name,
    subtitle: template.summary,
    category: 'Printables',
  })
}
