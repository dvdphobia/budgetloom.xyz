import { renderOg } from '@/lib/og'
import { getPrintableTemplate } from '@/lib/printable-editor/templates'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const template = getPrintableTemplate(slug)

  return renderOg({
    eyebrow: 'Interactive Printable Studio · PDF, PNG & CSV',
    title: template?.name ?? 'Interactive Budget Printable',
    subtitle: template?.summary ?? 'Customize live in your browser and export clean Letter or A4 files.',
    category: 'Printables',
  })
}
