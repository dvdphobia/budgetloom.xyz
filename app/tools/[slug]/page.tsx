import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ToolFrame from '@/app/components/ToolFrame'
import { toolWidgets } from '@/app/components/tools/widgets'
import { buildMetadata } from '@/lib/seo'
import { builtTools, getTool } from '@/lib/tools'

type Params = { slug: string }

export function generateStaticParams() {
  return builtTools.map(tool => ({ slug: tool.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const tool = getTool(slug)
  if (!tool || !tool.builtHere) return { title: 'Not Found' }
  return buildMetadata({
    title: tool.seoTitle,
    description: tool.description,
    path: tool.href,
    image: `/tools/${tool.slug}/opengraph-image`,
  })
}

export default async function ToolPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const tool = getTool(slug)
  const Widget = toolWidgets[slug]
  if (!tool || !tool.builtHere || !Widget) notFound()
  return (
    <ToolFrame tool={tool}>
      <Widget />
    </ToolFrame>
  )
}
