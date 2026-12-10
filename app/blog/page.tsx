import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { AppShell } from '../components/shell/AppShell'
import { Breadcrumbs } from '../components/ds/Breadcrumbs'
import { CategoryIcon } from '../components/ds/CategoryIcon'
import { Chip } from '../components/ds/Chip'
import { site } from '@/lib/config'
import { getVisiblePosts } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Student Money & School Guides',
  description:
    'Practical guides for college students on budgeting, paying off student loans, meal prep, roommate rent, and GPA math.',
  path: '/blog',
})

const categoryOrder = ['Budgeting', 'Savings', 'Saving', 'Debt', 'Food', 'School', 'Campus life', 'Lifestyle']

export const revalidate = 3600

function formatShortDate(dateStr?: string) {
  if (!dateStr) return ''
  const d = new Date(dateStr.includes('T') ? dateStr : `${dateStr}T00:00:00Z`)
  if (Number.isNaN(d.getTime())) return ''
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(d)
}

export default async function BlogPage() {
  const posts = await getVisiblePosts()
  const categories = [...new Set(posts.map(p => p.category))].sort(
    (a, b) =>
      (categoryOrder.indexOf(a) < 0 ? 999 : categoryOrder.indexOf(a)) -
      (categoryOrder.indexOf(b) < 0 ? 999 : categoryOrder.indexOf(b))
  )

  const featured = posts[0]
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'BudgetLoom Guides',
    description: 'Practical student money and school guides paired with free in-browser tools.',
    url: `${site.url}/blog`,
  }

  return (
    <AppShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <div className="jk-cat-hero">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Guides' }]} />
        <div className="jk-status-row" style={{ marginTop: 4 }}>
          <span className="jk-count-pill">{posts.length} guides</span>
          <span className="jk-local-pill">
            <span className="jk-dot" aria-hidden="true" />
            <span>Paired with free tools</span>
          </span>
        </div>
        <h1>Money &amp; school guides</h1>
        <p>
          Clear steps, real worked examples, and zero fluff—each paired with a free BudgetLoom calculator or printable editor.
        </p>
        <div className="hero-chips" style={{ marginTop: 'var(--space-4)', marginBottom: 0 }}>
          {categories.map(cat => {
            const count = posts.filter(p => p.category === cat).length
            return (
              <Chip
                key={cat}
                href={`#${cat.toLowerCase().replace(/\s+/g, '-')}`}
                category={cat}
              >
                <CategoryIcon category={cat} size={13} />
                <span>{cat}</span>
                <span style={{ fontFamily: 'var(--font-mono), monospace', fontSize: '0.72rem', opacity: 0.8 }}>
                  {count}
                </span>
              </Chip>
            )
          })}
        </div>
      </div>

      {featured ? (
        <Link href={`/blog/${featured.slug}`} className="blog-featured-card" prefetch={false}>
          <div
            className="blog-featured-cover guide-cover"
            data-cat={featured.category.toLowerCase()}
            style={{ height: 'auto', borderBottom: 0 }}
          >
            <span
              className={`ds-chip ds-chip--${featured.category.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {featured.category}
            </span>
            <span className="ds-badge ds-badge--highlight">Featured guide</span>
          </div>
          <div className="blog-featured-body">
            <h2>{featured.title}</h2>
            <p>{featured.description}</p>
            <div className="card-meta">
              <span>{featured.readTime} read</span>
              {formatShortDate(featured.updatedAt || featured.date) ? (
                <span>Updated {formatShortDate(featured.updatedAt || featured.date)}</span>
              ) : null}
              <span style={{ color: 'var(--primary)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                Read guide <ArrowRight size={14} aria-hidden="true" />
              </span>
            </div>
          </div>
        </Link>
      ) : null}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {categories.map(cat => {
          const catPosts = posts.filter(p => p.category === cat)
          if (catPosts.length === 0) return null
          const catId = cat.toLowerCase().replace(/\s+/g, '-')
          return (
            <section
              key={cat}
              id={catId}
              className="jk-cat-section"
              style={{ scrollMarginTop: '72px' }}
            >
              <div className="jk-sec-head" style={{ marginBottom: 0 }}>
                <h2>{cat}</h2>
                <span className="jk-count-pill">{catPosts.length} guides</span>
              </div>
              <div className="jk-compact-grid">
                {catPosts.map(post => (
                  <Link href={`/blog/${post.slug}`} className="jk-compact-card" key={post.slug} prefetch={false}>
                    <span className="cat-icon-sq" data-cat="guides" style={{ marginTop: 2 }}>
                      <CategoryIcon category={post.category} size={13} />
                    </span>
                    <div>
                      <h3>{post.title}</h3>
                      <p>{post.description}</p>
                      <div className="card-meta" style={{ marginTop: 6 }}>
                        <span>{post.readTime} read</span>
                        {formatShortDate(post.updatedAt || post.date) ? (
                          <span>Updated {formatShortDate(post.updatedAt || post.date)}</span>
                        ) : null}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </AppShell>
  )
}
