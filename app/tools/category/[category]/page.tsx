import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import ToolDirectory from '@/app/components/ToolDirectory'
import { Breadcrumbs } from '@/app/components/ds/Breadcrumbs'
import { CategoryIcon } from '@/app/components/ds/CategoryIcon'
import { Container, Section } from '@/app/components/ds/Section'
import { site } from '@/lib/config'
import { posts as staticPosts } from '@/lib/posts'
import {
  getCategory,
  toolCategories,
  tools,
  toolsInCategory,
  type ToolCategorySlug,
} from '@/lib/tools'

type Params = { category: string }

export function generateStaticParams() {
  return toolCategories.map(category => ({ category: category.slug }))
}

export const dynamicParams = false

const categoryCopy: Record<ToolCategorySlug, { intro: string; postCategories: string[] }> = {
  budget: {
    intro:
      'Build a paycheck-by-paycheck spending plan, sanity-check apartment rent against take-home income, and catch recurring subscriptions before they drain your checking account.',
    postCategories: ['Budgeting'],
  },
  debt: {
    intro:
      'Model federal or private student loan payoff timelines, compare credit card interest costs, and test debt snowball versus avalanche strategies side by side.',
    postCategories: ['Debt', 'Budgeting'],
  },
  savings: {
    intro:
      'Pick a realistic emergency fund target, break down monthly or 30-day savings milestones, and see how consistent small deposits compound over time.',
    postCategories: ['Savings', 'Saving'],
  },
  school: {
    intro:
      'Calculate weighted semester and cumulative GPA, find out the exact score needed on a final exam, and format clean APA or MLA reference drafts.',
    postCategories: ['School', 'Budgeting'],
  },
  everyday: {
    intro:
      'Split rent and groceries fairly with roommates, check what an hourly campus job pays per month, convert travel currencies, and run quick discount or tip math.',
    postCategories: ['Food', 'Lifestyle', 'Budgeting'],
  },
  study: {
    intro:
      'Run focused Pomodoro study intervals with scheduled breaks or check essay word, character, and estimated reading counts right inside your browser.',
    postCategories: ['School', 'Lifestyle'],
  },
  printables: {
    intro:
      'Customize monthly budgets, savings challenges, weekly meal planners, and debt trackers live in your browser, then export clean Letter or A4 PDFs, PNGs, or CSV spreadsheets.',
    postCategories: ['Budgeting', 'Savings', 'Food'],
  },
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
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

export default async function CategoryPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { category: slug } = await params
  const category = getCategory(slug)
  if (!category) notFound()

  const catTools = toolsInCategory(category.slug)
  const cards = tools.map(tool => ({
    slug: tool.slug,
    href: tool.href,
    title: tool.title,
    summary: tool.summary,
    category: tool.category,
    kind: tool.kind,
    keywords: tool.keywords,
  }))

  const meta = categoryCopy[category.slug]
  const relatedGuides = staticPosts
    .filter(p => meta.postCategories.includes(p.category))
    .slice(0, 3)

  const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${category.name} tools on BudgetLoom`,
    numberOfItems: catTools.length,
    itemListElement: catTools.map((tool, index) => ({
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
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Tools', href: '/tools' },
                { label: category.name },
              ]}
            />
            <span className={`ds-chip ds-chip--${category.slug}`}>
              <CategoryIcon category={category.slug} size={14} />
              <span>{category.name}</span>
            </span>
            <h1>{category.name} tools</h1>
            <p>{category.description}</p>
            <p style={{ marginTop: 'var(--space-3)', fontSize: 'var(--text-base)' }}>
              {meta.intro}
            </p>
          </Container>
        </section>

        <Section>
          <Container>
            <ToolDirectory
              tools={cards}
              categories={toolCategories.map(item => ({
                slug: item.slug,
                name: item.name,
              }))}
              lockedCategory={category.slug as ToolCategorySlug}
              headingLevel="h2"
            />
          </Container>
        </Section>

        {relatedGuides.length > 0 ? (
          <Section tinted>
            <Container>
              <div className="section-header">
                <div>
                  <span className="eyebrow">Step-by-step guides</span>
                  <h2>Related student guides</h2>
                </div>
                <Link href="/blog" className="ds-btn ds-btn--ghost ds-btn--sm">
                  All guides
                </Link>
              </div>
              <div className="grid">
                {relatedGuides.map(post => (
                  <Link href={`/blog/${post.slug}`} className="card" key={post.slug}>
                    <div className="guide-cover" data-cat={post.category.toLowerCase()}>
                      <span
                        className={`ds-chip ds-chip--${post.category.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {post.category}
                      </span>
                    </div>
                    <div className="card-body">
                      <h3>{post.title}</h3>
                      <p>{post.description}</p>
                      <div className="card-meta">
                        <span>{post.readTime} read</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </Container>
          </Section>
        ) : null}
      </main>
      <Footer />
    </>
  )
}
