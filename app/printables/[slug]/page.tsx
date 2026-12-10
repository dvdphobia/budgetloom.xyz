import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PrintableToolPage from '@/app/components/printable-editor/PrintableToolPage'
import { buildMetadata } from '@/lib/seo'
import { printables } from '@/lib/printables'
import { getPrintableTemplate } from '@/lib/printable-editor/templates'

type Params = { slug: string }

export async function generateStaticParams() {
  return printables.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const template = getPrintableTemplate(slug)
  if (!template) return { title: 'Not Found' }
  return buildMetadata({
    title: template.seoTitle,
    description: template.description,
    path: `/printables/${slug}`,
  })
}

export default async function PrintablePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const template = getPrintableTemplate(slug)
  if (!template) return notFound()

  return <PrintableToolPage template={template} ogImagePath={`/printables/${slug}/opengraph-image`} />
}
