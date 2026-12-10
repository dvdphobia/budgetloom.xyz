import { renderOg } from '@/lib/og'
import { getCategory, toolsInCategory } from '@/lib/tools'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpenGraphImage({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params
  const category = getCategory(slug)
  const count = category ? toolsInCategory(category.slug).length : 0

  return renderOg({
    eyebrow: `${count} Free Browser Tools`,
    title: `${category?.name ?? 'Student'} tools`,
    subtitle: category?.description ?? 'Free, private tools for college students.',
    category: category?.slug,
  })
}
