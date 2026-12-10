import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { AppShell } from '@/app/components/shell/AppShell'
import ToolDirectory from '@/app/components/ToolDirectory'
import { Breadcrumbs } from '@/app/components/ds/Breadcrumbs'
import { CategoryIcon } from '@/app/components/ds/CategoryIcon'
import { site } from '@/lib/config'
import { getPostsForCategory } from '@/lib/posts'
import { buildMetadata } from '@/lib/seo'
import {
  getCategory,
  toolCategories,
  tools,
  toolsInCategory,
  type ToolCategorySlug,
} from '@/lib/tools'

type Params = { category: string }

export function generateStaticParams() {
  return toolCategories
    .filter(category => category.slug !== 'printables')
    .map(category => ({ category: category.slug }))
}

export const dynamicParams = false

const categoryCopy: Record<
  ToolCategorySlug,
  { intro: string; seoTitle: string; seoDescription: string }
> = {
  budget: {
    intro:
      'Build a paycheck-by-paycheck spending plan, sanity-check apartment rent against take-home income, and catch recurring subscriptions before they drain your checking account.',
    seoTitle: 'Free Student Budget Tools',
    seoDescription:
      'Four free student budgeting tools for 50/30/20 splits, apartment rent limits, monthly cash flow, and recurring subscriptions. Browser-only, no sign-up.',
  },
  savings: {
    intro:
      'Pick a realistic emergency fund target, break down monthly or 30-day savings milestones, and see how consistent small deposits compound over time.',
    seoTitle: 'Free Student Savings Calculators',
    seoDescription:
      'Four free student savings calculators for emergency funds, monthly savings goals, compound interest, and 30-day sprints. Private and browser-based.',
  },
  debt: {
    intro:
      'Model federal or private student loan payoff timelines, compare credit card interest costs, and test debt snowball versus avalanche strategies side by side.',
    seoTitle: 'Free Student Loan & Debt Tools',
    seoDescription:
      'Three free student loan and debt calculators to model payoff dates, extra payments, credit card minimums, and snowball vs. avalanche savings.',
  },
  school: {
    intro:
      'Calculate weighted semester and cumulative GPA, find out the exact score needed on a final exam, and format clean APA or MLA reference drafts.',
    seoTitle: 'Free College GPA & Grade Tools',
    seoDescription:
      'Three free college academic tools to calculate semester and cumulative GPA, final exam target scores, and APA 7 or MLA 9 citations in your browser.',
  },
  study: {
    intro:
      'Run focused Pomodoro study intervals with scheduled breaks or check essay word, character, and estimated reading counts right inside your browser.',
    seoTitle: 'Free Student Study Tools',
    seoDescription:
      'Two free browser study tools for college students: a customizable Pomodoro focus timer and an instant essay word, character, and reading time counter.',
  },
  everyday: {
    intro:
      'Split rent and groceries fairly with roommates, check what an hourly campus job pays per month, convert travel currencies, and run quick discount or tip math.',
    seoTitle: 'Free Roommate & Everyday Tools',
    seoDescription:
      'Six free student math tools to split roommate bills, calculate tips, convert hourly campus wages, estimate study-abroad currencies, and check discounts.',
  },
  printables: {
    intro:
      'Customize monthly budgets, savings challenges, weekly meal planners, and debt trackers live in your browser, then export clean Letter or A4 PDFs, PNGs, or CSV spreadsheets.',
    seoTitle: 'Free Printable Budget Planners',
    seoDescription:
      'Customize printable student budgets, savings challenges, weekly meal planners, and debt trackers live in your browser with free PDF, PNG, and CSV export.',
  },
  templates: {
    intro:
      'Edit fillable 50/30/20 monthly templates, planned-vs-actual worksheets, and live spreadsheets right in your browser with instant PDF, PNG, or CSV export.',
    seoTitle: 'Free Student Budget Templates',
    seoDescription:
      'Three free student budget templates, fillable planned-vs-actual worksheets, and live spreadsheets you can customize and export to PDF, PNG, or CSV.',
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
  const copy = categoryCopy[category.slug]
  return buildMetadata({
    title: copy.seoTitle,
    description: copy.seoDescription,
    path: `/tools/category/${category.slug}`,
  })
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { category: slug } = await params
  const category = getCategory(slug)
  if (!category) notFound()

  const catIndex = toolCategories.findIndex(c => c.slug === category.slug)
  const catNumber = String(Math.max(0, catIndex) + 1).padStart(2, '0')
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
  const relatedGuides = getPostsForCategory(category.slug, 3)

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
    <AppShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }}
      />

      <div className="jk-cat-hero">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Tools', href: '/tools' },
            { label: category.name },
          ]}
        />

        <div className="jk-cat-eyebrow" style={{ marginTop: 4 }}>
          <span className="jk-cat-num">{catNumber}</span>
          <span className="cat-icon-sq" data-cat={category.slug}>
            <CategoryIcon category={category.slug} size={13} />
          </span>
          <span className="jk-cat-tag">Category</span>
        </div>

        <h1>{category.name} tools</h1>
        <p>{meta.intro}</p>

        <div className="jk-status-row" style={{ marginTop: '0.85rem' }}>
          <span className="jk-count-pill">{catTools.length} tools</span>
          <span className="jk-local-pill">
            <span className="jk-dot" aria-hidden="true" />
            <span>Everything runs locally</span>
          </span>
        </div>
      </div>

      <section aria-labelledby="cat-all-tools-heading">
        <div className="jk-sec-head">
          <h2 id="cat-all-tools-heading">All {category.name} tools</h2>
        </div>
        <ToolDirectory
          tools={cards}
          categories={toolCategories.map(item => ({
            slug: item.slug,
            name: item.name,
            count: toolsInCategory(item.slug).length,
          }))}
          lockedCategory={category.slug as ToolCategorySlug}
          headingLevel="h3"
        />
      </section>

      {relatedGuides.length > 0 ? (
        <section className="related-tools" aria-labelledby="cat-guides-heading">
          <div className="jk-sec-head">
            <h2 id="cat-guides-heading">Related student guides</h2>
            <Link href="/blog" className="jk-all-link">
              All guides <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="jk-compact-grid">
            {relatedGuides.map(post => (
              <Link href={`/blog/${post.slug}`} className="jk-compact-card" key={post.slug} prefetch={false}>
                <span className="cat-icon-sq" data-cat="guides" style={{ marginTop: 2 }}>
                  <CategoryIcon category={post.category} size={13} />
                </span>
                <div>
                  <h3>{post.title}</h3>
                  <p>{post.description}</p>
                  <span className="ds-badge" style={{ marginTop: 6 }}>
                    {post.category} · {post.readTime} read
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </AppShell>
  )
}
