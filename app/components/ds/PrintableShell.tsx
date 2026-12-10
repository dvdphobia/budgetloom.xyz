import Link from 'next/link'
import { Check, Download, Lock } from 'lucide-react'
import { AppShell } from '@/app/components/shell/AppShell'
import { ToolVisitTracker } from '@/app/components/shell/ToolVisitTracker'
import SponsorBanner from '@/app/components/SponsorBanner'
import PrintableEditor from '@/app/components/printable-editor/PrintableEditor'
import { Breadcrumbs } from './Breadcrumbs'
import { CategoryIcon } from './CategoryIcon'
import { Chip } from './Chip'
import { FaqList } from './FaqList'
import { ShareBar } from './ShareBar'
import { site } from '@/lib/config'
import { getPostsForCategory, getPostsForTool } from '@/lib/posts'
import type { PrintableTemplateMeta } from '@/lib/printable-editor/types'
import { getCategory, getTool, kindLabel } from '@/lib/tools'

const templateToolMap: Record<string, string> = {
  'budget-starter-bundle': 'printable-budget-starter',
  '30-day-savings-challenge': 'printable-savings-challenge',
  'meal-planner-budget-kit': 'printable-meal-planner',
  'debt-payoff-planner': 'printable-debt-payoff',
  'free-budget-template': 'budget-template',
  'monthly-budget-worksheet': 'monthly-budget-worksheet',
  'free-budget-spreadsheet': 'budget-spreadsheet',
}

export function PrintableShell({
  template,
  ogImagePath,
}: {
  template: PrintableTemplateMeta
  ogImagePath: string
}) {
  const url = `${site.url}${template.route}`
  const ogImg = `${site.url}${ogImagePath}`
  const related = template.related
    .map(slug => getTool(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))

  const mappedToolSlug = templateToolMap[template.id]
  const mappedTool = mappedToolSlug ? getTool(mappedToolSlug) : null
  const categorySlug = mappedTool?.category || 'printables'
  const categoryObj = getCategory(categorySlug)
  const categoryHref = categorySlug === 'printables' ? '/printables' : `/tools/category/${categorySlug}`

  const byTool = mappedToolSlug ? getPostsForTool(mappedToolSlug, 3) : []
  const relatedGuides = byTool.length > 0 ? byTool : getPostsForCategory(categorySlug, 3)

  const appSchema = {
    '@context': 'https://schema.org',
    '@type': ['WebApplication', 'SoftwareApplication'],
    name: template.seoTitle,
    description: template.description,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Web browser',
    browserRequirements: 'Requires JavaScript. Runs locally in the browser.',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    url,
    image: ogImg,
    provider: { '@type': 'Organization', name: site.name, url: site.url },
  }

  return (
    <AppShell>
      {mappedToolSlug ? <ToolVisitTracker slug={mappedToolSlug} /> : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />

      <div className="jk-tool-header-compact pe-hero-section">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Tools', href: '/tools' },
            { label: categoryObj?.name || 'Printables', href: categoryHref },
            { label: template.name },
          ]}
        />

        <div className="jk-tool-meta-bar">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
            <Chip href={categoryHref} category={categorySlug}>
              <CategoryIcon category={categorySlug} size={13} />
              <span>{template.eyebrow}</span>
            </Chip>
            <span className="jk-local-pill">
              <span className="jk-dot" aria-hidden="true" />
              <span>Auto-saves locally</span>
            </span>
          </div>

          <div className="pe-topbar-share-wrap">
            <ShareBar
              title={`${template.name} — BudgetLoom`}
              url={url}
              ogImage={ogImg}
              storyCardHref={`/share-card?kind=printable&slug=${template.id}`}
            />
          </div>
        </div>

        <h1>{template.name}</h1>
        <p>{template.description}</p>
      </div>

      {/* Interactive printable editor above the fold */}
      <PrintableEditor templateId={template.id} />

      <div className="pe-below-editor">
        {/* Slim sponsor slot strictly below the tool */}
        <div className="pe-sponsor-wrap">
          <SponsorBanner slot="toolPage" />
        </div>

        <div className="trust-row" style={{ marginTop: 'var(--space-2)' }}>
          <span>
            <Check size={14} aria-hidden="true" /> Live in-browser editor
          </span>
          <span>
            <Download size={14} aria-hidden="true" /> PDF, PNG, Social Square, Phone Wallpaper &amp; CSV
          </span>
          <span>
            <Lock size={14} aria-hidden="true" /> Auto-saves locally · Zero uploads
          </span>
        </div>

        {template.howTo.length > 0 ? (
          <div className="article-body tool-copy">
            {template.howTo.map(section => (
              <div key={section.heading}>
                <h2>{section.heading}</h2>
                <p>{section.body}</p>
              </div>
            ))}
          </div>
        ) : null}

        <FaqList title="Frequently asked questions" items={template.faqs} />

        {related.length > 0 ? (
          <section className="related-tools" aria-labelledby="pe-related-tools">
            <h2 id="pe-related-tools">Related tools</h2>
            <div className="jk-compact-grid">
              {related.map(item => (
                <Link key={item.slug} href={item.href} className="jk-compact-card" prefetch={false}>
                  <span className="cat-icon-sq" data-cat={item.category} style={{ marginTop: 2 }}>
                    <CategoryIcon category={item.category} size={13} />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                    <span className="ds-badge" style={{ marginTop: 6 }}>
                      {getCategory(item.category)?.name} · {kindLabel[item.kind]}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {relatedGuides.length > 0 ? (
          <section className="related-tools" aria-labelledby="pe-related-guides">
            <h2 id="pe-related-guides">Related guides</h2>
            <div className="jk-compact-grid">
              {relatedGuides.map(post => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="jk-compact-card" prefetch={false}>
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
      </div>
    </AppShell>
  )
}
