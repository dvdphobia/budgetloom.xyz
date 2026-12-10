import { renderOg } from '@/lib/og'
import { getVisiblePost } from '@/lib/content'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getVisiblePost(slug)

  return renderOg({
    eyebrow: `Student Guide · ${post?.readTime ?? '5 min'} read`,
    title: post?.title ?? 'BudgetLoom Student Guide',
    subtitle: post?.description ?? 'Practical money and school guidance with worked examples.',
    category: post?.category ?? 'Budgeting',
  })
}
