import { renderOg } from '@/lib/og'
import { PRINTABLE_TEMPLATES } from '@/lib/printable-editor/templates'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  const template = PRINTABLE_TEMPLATES['free-budget-template']
  return renderOg({
    eyebrow: 'Interactive Printable Studio · PDF, PNG & CSV',
    title: template.name,
    subtitle: template.summary,
    category: 'Printables',
  })
}
