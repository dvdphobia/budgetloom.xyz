import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { AppShell } from '@/app/components/shell/AppShell'
import { ToolMiniPreview } from '@/app/components/shell/ToolMiniPreview'
import ToolDirectory from '@/app/components/ToolDirectory'
import { Breadcrumbs } from '@/app/components/ds/Breadcrumbs'
import { CategoryIcon } from '@/app/components/ds/CategoryIcon'
import { site } from '@/lib/config'
import { featuredByCategory } from '@/lib/popular'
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
  return toolCategories.map(category => ({ category: category.slug }))
}

export const dynamicParams = false

const categoryCopy: Record<ToolCategorySlug, { intro: string }> = {
  budget: {
    intro:
      'Build a paycheck-by-paycheck spending plan, sanity-check apartment rent against take-home income, and catch recurring subscriptions before they drain your checking account.',
  },
  savings: {
    intro:
      'Pick a realistic emergency fund target, break down monthly or 30-day savings milestones, and see how consistent small deposits compound over time.',
  },
  debt: {
    intro:
      'Model federal or private student loan payoff timelines, compare credit card interest costs, and test debt snowball versus avalanche strategies side by side.',
  },
  school: {
    intro:
      'Calculate weighted semester and cumulative GPA, find out the exact score needed on a final exam, and format clean APA or MLA reference drafts.',
  },
  study: {
    intro:
      'Run focused Pomodoro study intervals with scheduled breaks or check essay word, character, and estimated reading counts right inside your browser.',
  },
  everyday: {
    intro:
      'Split rent and groceries fairly with roommates, check what an hourly campus job pays per month, convert travel currencies, and run quick discount or tip math.',
  },
  printables: {
    intro:
      'Customize monthly budgets, savings challenges, weekly meal planners, and debt trackers live in your browser, then export clean Letter or A4 PDFs, PNGs, or CSV spreadsheets.',
  },
  templates: {
    intro:
      'Edit fillable 50/30/20 monthly templates, planned-vs-actual worksheets, and live spreadsheets right in your browser with instant PDF, PNG, or CSV export.',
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
  const description = `${count} free ${category.name.toLowerCase()} tools for students. ${category.description} No sign-up; everything runs in your browser.`
  return buildMetadata({
    title,
    description,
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
  const featuredSlugs = featuredByCategory[category.slug] || []
  const featuredTools = featuredSlugs
    .map(s => catTools.find(t => t.slug === s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t))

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

      {featuredTools.length > 0 ? (
        <section style={{ marginBottom: '2rem' }} aria-labelledby="cat-featured-heading">
          <div className="jk-sec-head">
            <h2 id="cat-featured-heading">Featured in {category.name}</h2>
          </div>
          <div className="jk-featured-grid">
            {featuredTools.map(tool => (
              <Link key={tool.slug} href={tool.href} className="jk-bento-card" prefetch={false}>
                <div className="jk-preview-stage">
                  <ToolMiniPreview slug={tool.slug} category={tool.category} />
                </div>
                <div className="jk-bento-body">
                  <div className="jk-bento-title-row">
                    <span className="cat-icon-sq" data-cat={tool.category}>
                      <CategoryIcon category={tool.category} size={13} />
                    </span>
                    <h3>{tool.title}</h3>
                  </div>
                  <p>{tool.summary}</p>
                  <div className="jk-bento-foot">
                    <span>Open tool</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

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
