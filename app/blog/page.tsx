import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Breadcrumbs } from '../components/ds/Breadcrumbs'
import { CategoryIcon } from '../components/ds/CategoryIcon'
import { Chip } from '../components/ds/Chip'
import { Container, Section } from '../components/ds/Section'
import { site } from '@/lib/config'
import { getVisiblePosts } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Student Money & School Guides',
  description:
    'Practical guides for college students on budgeting, paying off student loans, meal prep, roommate rent, and GPA math.',
  alternates: { canonical: `${site.url}/blog` },
  openGraph: {
    title: 'Student Money & School Guides',
    description:
      'Practical guides for college students on budgeting, loans, groceries, and school tools.',
    url: `${site.url}/blog`,
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'BudgetLoom student guides' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Student Money & School Guides',
    description: 'Practical guides for college students on budgeting, loans, groceries, and school tools.',
    images: ['/opengraph-image'],
  },
}

const categoryOrder = ['Budgeting', 'Savings', 'Saving', 'Debt', 'Food', 'School', 'Campus life', 'Lifestyle']

export const dynamic = 'force-dynamic'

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
    <>
      <Header />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
        />

        <section className="tool-hero compact">
          <Container>
            <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Guides' }]} />
            <span className="eyebrow">Practical student guides</span>
            <h1>Money &amp; school guides</h1>
            <p>
              Clear steps, real worked examples, and zero fluff—each paired with a free BudgetLoom calculator or printable editor.
            </p>
            <div className="hero-chips" style={{ marginTop: 'var(--space-5)', marginBottom: 0 }}>
              {categories.map(cat => (
                <Chip
                  key={cat}
                  href={`#${cat.toLowerCase().replace(/\s+/g, '-')}`}
                  category={cat}
                >
                  <CategoryIcon category={cat} size={14} />
                  <span>{cat}</span>
                </Chip>
              ))}
            </div>
          </Container>
        </section>

        <Section>
          <Container>
            {featured ? (
              <Link href={`/blog/${featured.slug}`} className="blog-featured-card">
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

            {categories.map(cat => {
              const catPosts = posts.filter(p => p.category === cat)
              if (catPosts.length === 0) return null
              const catId = cat.toLowerCase().replace(/\s+/g, '-')
              return (
                <section
                  key={cat}
                  id={catId}
                  style={{ marginBottom: 'var(--space-12)', scrollMarginTop: '84px' }}
                >
                  <div className="section-header">
                    <h2>{cat}</h2>
                  </div>
                  <div className="grid">
                    {catPosts.map(post => (
                      <Link href={`/blog/${post.slug}`} className="card" key={post.slug}>
                        <div className="guide-cover" data-cat={post.category.toLowerCase()}>
                          <span className={`ds-chip ds-chip--${catId}`}>
                            <CategoryIcon category={post.category} size={13} />
                            <span>{post.category}</span>
                          </span>
                        </div>
                        <div className="card-body">
                          <h3>{post.title}</h3>
                          <p>{post.description}</p>
                          <div className="card-meta">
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
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}
