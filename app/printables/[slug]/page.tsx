import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PrintableToolPage from '@/app/components/printable-editor/PrintableToolPage'
import { site } from '@/lib/config'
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
  const url = `${site.url}/printables/${slug}`
  const ogImg = `/printables/${slug}/opengraph-image`
  return {
    title: template.seoTitle,
    description: template.description,
    openGraph: {
      title: template.seoTitle,
      description: template.description,
      type: 'website',
      url,
      images: [{ url: ogImg, width: 1200, height: 630, alt: template.seoTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: template.seoTitle,
      description: template.description,
      images: [ogImg],
    },
    alternates: { canonical: url },
  }
}

export default async function PrintablePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const template = getPrintableTemplate(slug)
  if (!template) return notFound()

  return <PrintableToolPage template={template} ogImagePath={`/printables/${slug}/opengraph-image`} />
}
