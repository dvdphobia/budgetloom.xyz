import Link from 'next/link'
import type { ReactNode } from 'react'
import { Check, Lock, ShieldCheck } from 'lucide-react'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import SponsorBanner from '@/app/components/SponsorBanner'
import { Breadcrumbs } from './Breadcrumbs'
import { CategoryIcon } from './CategoryIcon'
import { Chip } from './Chip'
import { FaqList } from './FaqList'
import { Container, Section } from './Section'
import { ShareBar } from './ShareBar'
import { site } from '@/lib/config'
import { posts as staticPosts } from '@/lib/posts'
import {
  getCategory,
  getRelated,
  kindLabel,
  type ToolCategorySlug,
  type ToolDefinition,
} from '@/lib/tools'

const categoryPostMap: Record<ToolCategorySlug, string[]> = {
  budget: ['Budgeting'],
  debt: ['Debt', 'Budgeting'],
  savings: ['Savings', 'Saving'],
  school: ['School', 'Budgeting'],
  everyday: ['Food', 'Lifestyle', 'Budgeting'],
  study: ['School', 'Lifestyle'],
  printables: ['Budgeting', 'Savings', 'Food'],
}

export function ToolShell({
  tool,
  titleOverride,
  descriptionOverride,
  ogImagePath,
  extraAfterWidget,
  children,
}: {
  tool: ToolDefinition
  titleOverride?: string
  descriptionOverride?: string
  ogImagePath?: string
  extraAfterWidget?: ReactNode
  children: ReactNode
}) {
  const category = getCategory(tool.category)
  const related = getRelated(tool)
  const url = `${site.url}${tool.href}`
  const displayTitle = titleOverride || tool.title
  const displayDescription = descriptionOverride || tool.description
  const ogImg = ogImagePath
    ? `${site.url}${ogImagePath}`
    : `${site.url}/tools/${tool.slug}/opengraph-image`

  const postCategories = categoryPostMap[tool.category] || ['Budgeting']
  const relatedGuides = staticPosts
    .filter(p => postCategories.includes(p.category))
    .slice(0, 3)

  const appSchema = {
    '@context': 'https://schema.org',
    '@type': ['WebApplication', 'SoftwareApplication'],
    name: tool.seoTitle,
    description: displayDescription,
    applicationCategory: tool.applicationCategory,
    operatingSystem: 'Web browser',
    browserRequirements: 'Requires JavaScript. Runs in the browser.',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    url,
    provider: { '@type': 'Organization', name: site.name, url: site.url },
  }

  return (
    <>
      <Header />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
        />

        <section className="tool-hero compact">
          <Container className="tool-wrap">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Tools', href: '/tools' },
                ...(category
                  ? [{ label: category.name, href: `/tools/category/${category.slug}` }]
                  : []),
                { label: displayTitle },
              ]}
            />
            {category ? (
              <Chip href={`/tools/category/${category.slug}`} category={category.slug}>
                <CategoryIcon category={category.slug} size={14} />
                <span>{category.name}</span>
              </Chip>
            ) : null}
            <h1>{displayTitle}</h1>
            <p>{displayDescription}</p>
            <div className="trust-row">
              <span>
                <Check size={14} aria-hidden="true" /> Free
              </span>
              <span>
                <Lock size={14} aria-hidden="true" /> Runs in your browser
              </span>
              <span>
                <ShieldCheck size={14} aria-hidden="true" /> Nothing uploaded
              </span>
            </div>
          </Container>
        </section>

        <Section className="tool-section">
          <Container className="tool-wrap">
            <div className="tool-action-row">
              <ShareBar title={`${displayTitle} — BudgetLoom`} url={url} ogImage={ogImg} />
            </div>

            <SponsorBanner slot="toolPage" />

            <div className="tool-frame-box">{children}</div>

            <p className="local-note">
              This page calculates locally in your browser. BudgetLoom does not receive or store the numbers or text you type.
            </p>

            {extraAfterWidget}

            {tool.howTo.length > 0 ? (
              <div className="article-body tool-copy">
                {tool.howTo.map(section => (
                  <div key={section.heading}>
                    <h2>{section.heading}</h2>
                    <p>{section.body}</p>
                  </div>
                ))}
              </div>
            ) : null}

            <FaqList title="Questions" items={tool.faqs} />

            {related.length > 0 ? (
              <div className="related-tools">
                <h2>Related tools</h2>
                <div className="tool-grid">
                  {related.map(item => (
                    <Link key={item.slug} href={item.href} className="tool-card" prefetch={false}>
                      <div className="tool-card-top">
                        <span className="tool-card-kicker" data-cat={item.category}>
                          <CategoryIcon category={item.category} size={13} />
                          {getCategory(item.category)?.name}
                        </span>
                        <span className="ds-badge">{kindLabel[item.kind]}</span>
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.summary}</p>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            {relatedGuides.length > 0 ? (
              <div className="related-tools">
                <h2>Related guides</h2>
                <div className="grid">
                  {relatedGuides.map(post => (
                    <Link key={post.slug} href={`/blog/${post.slug}`} className="card" prefetch={false}>
                      <div className="card-body">
                        <span className={`ds-chip ds-chip--${post.category.toLowerCase().replace(/\s+/g, '-')}`}>
                          {post.category}
                        </span>
                        <h3>{post.title}</h3>
                        <p>{post.description}</p>
                        <div className="card-meta">
                          <span>{post.readTime} read</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}
