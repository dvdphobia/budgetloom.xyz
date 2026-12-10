import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { AppShell } from '@/app/components/shell/AppShell'
import AuthorBox from '@/app/components/AuthorBox'
import NewsletterSignup from '@/app/components/NewsletterSignup'
import { Breadcrumbs } from './Breadcrumbs'
import { CategoryIcon } from './CategoryIcon'
import { ShareBar } from './ShareBar'
import type { ToolDefinition } from '@/lib/tools'

function formatUtcDate(dateStr?: string) {
  if (!dateStr) return ''
  const parsed = new Date(dateStr.includes('T') ? dateStr : `${dateStr}T00:00:00Z`)
  if (Number.isNaN(parsed.getTime())) return dateStr
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(parsed)
}

export function ArticleLayout({
  title,
  description,
  category,
  publishedDate,
  updatedDate,
  readTime,
  url,
  ogImage,
  storyCardHref,
  tocItems,
  primaryTool,
  matchingTools = [],
  relatedPosts = [],
  afterBody,
  children,
}: {
  title: string
  description: string
  category: string
  publishedDate: string
  updatedDate?: string
  readTime: string
  url: string
  ogImage: string
  storyCardHref?: string
  tocItems: { id: string; text: string }[]
  primaryTool?: ToolDefinition | null
  matchingTools?: ToolDefinition[]
  relatedPosts?: {
    slug: string
    title: string
    description: string
    category: string
    readTime: string
  }[]
  afterBody?: ReactNode
  children: ReactNode
}) {
  const catSlug = category.toLowerCase().replace(/\s+/g, '-')
  const displayUpdated = formatUtcDate(updatedDate || publishedDate)
  const showToc = tocItems.length >= 4
  const tryTools =
    matchingTools.length > 0 ? matchingTools : primaryTool ? [primaryTool] : []

  return (
    <AppShell>
      <div className="article-shell">
        <article>
          <header className="article-header">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Guides', href: '/blog' },
                { label: title },
              ]}
            />
            <span className={`ds-chip ds-chip--${catSlug}`}>
              <CategoryIcon category={category} size={14} />
              <span>{category}</span>
            </span>
            <h1 className="article-title" style={{ marginTop: 'var(--space-3)' }}>
              {title}
            </h1>
            <p className="article-sub">{description}</p>
            <div className="article-meta">
              <span>
                By <Link href="/about">BudgetLoom Editorial Team</Link>
              </span>
              {displayUpdated ? (
                <>
                  <span aria-hidden="true">·</span>
                  <time dateTime={updatedDate || publishedDate}>
                    Updated {displayUpdated}
                  </time>
                </>
              ) : null}
              <span aria-hidden="true">·</span>
              <span>{readTime} read</span>
            </div>
            <ShareBar title={title} url={url} ogImage={ogImage} storyCardHref={storyCardHref} />
          </header>

          {showToc ? (
            <details className="toc-mobile">
              <summary>In this guide ({tocItems.length} sections)</summary>
              <ol className="toc-list" style={{ marginTop: 'var(--space-3)' }}>
                {tocItems.map(item => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>{item.text}</a>
                  </li>
                ))}
              </ol>
            </details>
          ) : null}

          <div className={showToc ? 'article-grid-layout' : undefined}>
            <div className="article-main-col">
              <div className="article-body">{children}</div>

              {afterBody}

              {tryTools.length > 0 ? (
                <section aria-label="Try the tool" style={{ marginTop: 'var(--space-8)' }}>
                  <span className="eyebrow">Try the tool</span>
                  <div className="jk-compact-grid" style={{ marginTop: '0.5rem' }}>
                    {tryTools.map(tool => (
                      <Link
                        key={tool.slug}
                        href={tool.href}
                        className="jk-compact-card"
                        style={{ background: 'var(--primary-soft)', borderColor: 'color-mix(in srgb, var(--primary) 30%, var(--border))' }}
                        prefetch={false}
                      >
                        <span className="cat-icon-sq" data-cat={tool.category} style={{ marginTop: 2 }}>
                          <CategoryIcon category={tool.category} size={13} />
                        </span>
                        <div style={{ flex: 1 }}>
                          <strong style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text)' }}>
                            {tool.title}
                          </strong>
                          <p>{tool.summary}</p>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary)', marginTop: 6 }}>
                            Try tool <ArrowRight size={13} aria-hidden="true" />
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              ) : null}

              <AuthorBox />
            </div>

            {showToc ? (
              <aside className="toc-desktop" aria-label="Table of contents">
                <div className="toc-label">On this page</div>
                <ol className="toc-list">
                  {tocItems.map(item => (
                    <li key={item.id}>
                      <a href={`#${item.id}`}>{item.text}</a>
                    </li>
                  ))}
                </ol>
              </aside>
            ) : null}
          </div>
        </article>

        <NewsletterSignup tag="article" />

        {relatedPosts.length > 0 ? (
          <section style={{ marginTop: 'var(--space-8)' }} aria-labelledby="more-guides-heading">
            <div className="jk-sec-head">
              <div>
                <span className="eyebrow">Keep reading</span>
                <h2 id="more-guides-heading">More student guides</h2>
              </div>
              <Link href="/blog" className="jk-all-link">
                All guides <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <div className="jk-compact-grid">
              {relatedPosts.map(rp => (
                <Link href={`/blog/${rp.slug}`} className="jk-compact-card" key={rp.slug} prefetch={false}>
                  <span className="cat-icon-sq" data-cat="guides" style={{ marginTop: 2 }}>
                    <CategoryIcon category={rp.category} size={13} />
                  </span>
                  <div>
                    <h3>{rp.title}</h3>
                    <p>{rp.description}</p>
                    <span className="ds-badge" style={{ marginTop: 6 }}>
                      {rp.category} · {rp.readTime} read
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
