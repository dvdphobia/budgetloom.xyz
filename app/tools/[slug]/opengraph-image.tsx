import { renderOg } from '@/lib/og'
import { getCategory, getTool } from '@/lib/tools'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const tool = getTool(slug)
  const category = tool ? getCategory(tool.category)?.name : undefined

  return renderOg({
    eyebrow: 'Free · No sign-up · Browser-only',
    title: tool?.title ?? 'Free student tool',
    subtitle: tool?.summary ?? 'Runs locally in your browser with zero uploads.',
    category: category || tool?.category,
  })
}
