import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import Breadcrumbs from '@/app/components/Breadcrumbs'
import ToolDirectory from '@/app/components/ToolDirectory'
import { site } from '@/lib/config'
import { getCategory, toolCategories, tools, toolsInCategory, type ToolCategorySlug } from '@/lib/tools'

type Params = { category: string }

export function generateStaticParams() {
  return toolCategories.map(category => ({ category: category.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category: slug } = await params
  const category = getCategory(slug)
  if (!category) return { title: 'Not Found' }
  const count = toolsInCategory(category.slug).length
  const title = `Free ${category.name} Tools`
  const description = `${count} free ${category.name.toLowerCase()} tools. ${category.description} No sign-up. They run in your browser.`
  const url = `${site.url}/tools/category/${category.slug}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const { category: slug } = await params
  const category = getCategory(slug)
  if (!category) notFound()
  const cards = tools.map(tool => ({
    slug: tool.slug,
    href: tool.href,
    title: tool.title,
    summary: tool.summary,
    category: tool.category,
    kind: tool.kind,
    keywords: tool.keywords,
  }))
  return (
    <>
      <Header />
      <main id="main" className="container hub-wrap section">
        <Breadcrumbs items={[
          { label: 'Home', href: '/' },
          { label: 'Tools', href: '/tools' },
          { label: category.name },
        ]} />
        <h1 className="article-title">{category.name} tools</h1>
        <p className="article-sub">{category.description}</p>
        <ToolDirectory
          tools={cards}
          categories={toolCategories.map(item => ({ slug: item.slug, name: item.name }))}
          lockedCategory={category.slug as ToolCategorySlug}
        />
      </main>
      <Footer />
    </>
  )
}
