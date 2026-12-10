import type { Metadata } from 'next'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import ToolDirectory from '@/app/components/ToolDirectory'
import { Breadcrumbs } from '@/app/components/ds/Breadcrumbs'
import { Container, Section } from '@/app/components/ds/Section'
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
  const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'BudgetLoom Free Student Tools',
    numberOfItems: tools.length,
    itemListElement: tools.map((tool, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: tool.title,
      url: `${site.url}${tool.href}`,
    })),
  }

  return (
    <>
      <Header />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }}
        />
        <section className="tool-hero compact">
          <Container>
            <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Tools' }]} />
            <span className="eyebrow">All {tools.length} tools · Free · No sign-up</span>
            <h1>All free student tools</h1>
            <p>
              Search every calculator, grade planner, study timer, and interactive printable editor. Everything runs locally in your browser with instant PDF, PNG, and CSV exports.
            </p>
          </Container>
        </section>

        <Section>
          <Container>
            <ToolDirectory
              tools={cards}
              categories={toolCategories.map(category => ({
                slug: category.slug,
                name: category.name,
              }))}
              headingLevel="h2"
            />
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}
