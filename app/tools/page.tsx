import type { Metadata } from 'next'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import Breadcrumbs from '@/app/components/Breadcrumbs'
import ToolDirectory from '@/app/components/ToolDirectory'
import { site } from '@/lib/config'
import { toolCategories, tools } from '@/lib/tools'

export const metadata: Metadata = {
  title: 'Free Student Money and School Tools',
  description: `All ${tools.length} free BudgetLoom tools for budgets, loans, grades, and everyday student costs. No sign-up. Each one runs in your browser.`,
  alternates: { canonical: `${site.url}/tools` },
  openGraph: {
    title: 'Free Student Money and School Tools',
    description: 'Budgets, loans, GPA, and everyday money tools. No sign-up.',
    url: `${site.url}/tools`,
    type: 'website',
  },
}

const cards = tools.map(tool => ({
  slug: tool.slug,
  href: tool.href,
  title: tool.title,
  summary: tool.summary,
  category: tool.category,
  kind: tool.kind,
  keywords: tool.keywords,
}))

export default function ToolsIndexPage() {
  return (
    <>
      <Header />
      <main id="main" className="container hub-wrap section">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Tools' }]} />
        <h1 className="article-title">All free tools</h1>
        <p className="article-sub">Search the full list. Every calculator and printable editor runs in your browser with instant PDF, PNG, and CSV export.</p>
        <ToolDirectory
          tools={cards}
          categories={toolCategories.map(category => ({ slug: category.slug, name: category.name }))}
        />
      </main>
      <Footer />
    </>
  )
}
