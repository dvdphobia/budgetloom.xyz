import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import AuthorBox from '@/app/components/AuthorBox'
import NewsletterSignup from '@/app/components/NewsletterSignup'
import { Breadcrumbs } from './Breadcrumbs'
import { CategoryIcon } from './CategoryIcon'
import { Container, Section } from './Section'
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

  return (
    <>
      <Header />
      <main id="main" className="article-shell">
        <Container>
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

                {primaryTool ? (
                  <aside className="tool-callout-card" aria-label="Try the matching tool">
                    <div>
                      <span className="eyebrow">Free in-browser tool</span>
                      <strong>{primaryTool.title}</strong>
                      <p>{primaryTool.summary} No sign-up, runs locally.</p>
                    </div>
                    <Link href={primaryTool.href} className="ds-btn ds-btn--primary">
                      Open tool <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </aside>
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
            <Section>
              <div className="section-header">
                <div>
                  <span className="eyebrow">Keep reading</span>
                  <h2>More student guides</h2>
                </div>
                <Link href="/blog" className="ds-btn ds-btn--ghost ds-btn--sm">
                  All guides
                </Link>
              </div>
              <div className="grid">
                {relatedPosts.map(rp => (
                  <Link href={`/blog/${rp.slug}`} className="card" key={rp.slug}>
                    <div className="guide-cover" data-cat={rp.category.toLowerCase()}>
                      <span
                        className={`ds-chip ds-chip--${rp.category.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {rp.category}
                      </span>
                    </div>
                    <div className="card-body">
                      <h3>{rp.title}</h3>
                      <p>{rp.description}</p>
                      <div className="card-meta">
                        <span>{rp.readTime} read</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </Section>
          ) : null}
        </Container>
      </main>
      <Footer />
    </>
  )
}
