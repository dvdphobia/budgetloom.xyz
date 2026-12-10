import type { ReactNode } from 'react'
import Link from 'next/link'
import { Check, Lock, ShieldCheck } from 'lucide-react'
import '@/app/styles/tools.css'
import '@/app/styles/article.css'
import { AppShell } from '@/app/components/shell/AppShell'
import { ToolCard, ToolCardGrid } from '@/app/components/shell/ToolCard'
import { ToolVisitTracker } from '@/app/components/shell/ToolVisitTracker'
import SponsorBanner from '@/app/components/SponsorBanner'
import { Breadcrumbs } from './Breadcrumbs'
import { CategoryIcon } from './CategoryIcon'
import { Chip } from './Chip'
import { FaqList } from './FaqList'
import { ShareBar } from './ShareBar'
import { site } from '@/lib/config'
import { getPostsForCategory, getPostsForTool } from '@/lib/posts'
import {
  getCategory,
  getRelated,
  type ToolDefinition,
} from '@/lib/tools'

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
  const categoryHref = tool.category === 'printables' ? '/printables' : `/tools/category/${tool.category}`
  const related = getRelated(tool)
  const url = `${site.url}${tool.href}`
  const displayTitle = titleOverride || tool.title
  const displayDescription = descriptionOverride || tool.description
  const ogImg = ogImagePath
    ? `${site.url}${ogImagePath}`
    : `${site.url}/tools/${tool.slug}/opengraph-image`

  const byTool = getPostsForTool(tool.slug, 3)
  const relatedGuides = byTool.length > 0 ? byTool : getPostsForCategory(tool.category, 3)

  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool.seoTitle,
    description: displayDescription,
    url,
    applicationCategory: tool.applicationCategory,
    operatingSystem: 'Web',
    browserRequirements: 'Requires JavaScript. Runs in the browser.',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
    provider: { '@type': 'Organization', name: site.name, url: site.url },
  }

  return (
    <AppShell>
      <ToolVisitTracker slug={tool.slug} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />

      <div className="jk-tool-header-compact">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Tools', href: '/tools' },
            ...(category ? [{ label: category.name, href: categoryHref }] : []),
            { label: displayTitle },
          ]}
        />

        <div className="jk-tool-meta-bar">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
            {category ? (
              <Chip href={categoryHref} category={category.slug}>
                <CategoryIcon category={category.slug} size={13} />
                <span>{category.name}</span>
              </Chip>
            ) : null}
            <span className="jk-local-pill">
              <span className="jk-dot" aria-hidden="true" />
              <span>Runs locally</span>
            </span>
          </div>
        </div>

        <h1>{displayTitle}</h1>
        <p>{displayDescription}</p>
      </div>

      {/* Tool widget immediately above the fold */}
      <div className="tool-frame-box">{children}</div>

      <div className="tool-below-actions">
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

        <ShareBar
          title={`${displayTitle} — BudgetLoom`}
          url={url}
          ogImage={ogImg}
          storyCardHref={`/share-card?kind=tool&slug=${tool.slug}`}
          variant="menu"
        />
      </div>

      {/* Slim sponsor slot strictly below the tool */}
      <div style={{ marginTop: 'var(--space-5)' }}>
        <SponsorBanner slot="toolPage" />
      </div>

      {extraAfterWidget ? <div style={{ marginTop: 'var(--space-6)' }}>{extraAfterWidget}</div> : null}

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

      <FaqList title="Frequently asked questions" items={tool.faqs} />

      {related.length > 0 ? (
        <section className="related-tools" aria-labelledby="related-tools-heading">
          <h2 id="related-tools-heading">Related tools</h2>
          <ToolCardGrid count={related.length}>
            {related.map(item => (
              <ToolCard key={item.slug} tool={item} headingLevel="h3" />
            ))}
          </ToolCardGrid>
        </section>
      ) : null}

      {relatedGuides.length > 0 ? (
        <section className="related-tools" aria-labelledby="related-guides-heading">
          <h2 id="related-guides-heading">Related guides</h2>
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
    </AppShell>
  )
}
