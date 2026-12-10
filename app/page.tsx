import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, Sparkles } from 'lucide-react'
import Header from './components/Header'
import Footer from './components/Footer'
import HeroSearch from './components/HeroSearch'
import SponsorBanner from './components/SponsorBanner'
import NewsletterSignup from './components/NewsletterSignup'
import { CategoryIcon } from './components/ds/CategoryIcon'
import { Chip } from './components/ds/Chip'
import { FaqList } from './components/ds/FaqList'
import { Section, Container } from './components/ds/Section'
import { site } from '@/lib/config'
import { getVisiblePosts } from '@/lib/content'
import { featuredGuides, newTools, popularThisWeek } from '@/lib/popular'
import { getCategory, getTool, kindLabel, toolCategories, tools } from '@/lib/tools'
import { ALL_PRINTABLE_TEMPLATES } from '@/lib/printable-editor/templates'

const title = `BudgetLoom: ${tools.length} Free Student Tools, No Sign-Up`
const description =
  'Free tools for college budgets, student loans, GPA, roommate bills, and printable planners. No sign-up. Everything runs in your browser.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: site.url },
  openGraph: {
    title,
    description,
    url: site.url,
    siteName: site.name,
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'BudgetLoom free student tools' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
}

export const revalidate = 3600

const searchCards = tools.map(tool => ({
  slug: tool.slug,
  href: tool.href,
  title: tool.title,
  summary: tool.summary,
  category: tool.category,
  keywords: tool.keywords,
}))

const faqs = [
  {
    q: 'Are these tools free?',
    a: 'Yes. Every calculator, grade helper, study timer, and interactive printable editor is completely free with no account and no trial.',
  },
  {
    q: 'Do you upload what I type?',
    a: 'No. Budgets, grades, loan balances, and citations are processed inside your browser tab. Tools with local save keep data only in your own browser storage.',
  },
  {
    q: 'Are the results financial or academic advice?',
    a: 'No. Outputs are planning estimates. Check important numbers against your loan servicer statement, lease, or course syllabus.',
  },
  {
    q: 'Can I share or bookmark a specific calculator?',
    a: 'Yes. Every tool and printable editor lives at its own clean URL so you can bookmark it or text the link to roommates.',
  },
]

export default async function Home() {
  const popularTools = popularThisWeek.tools
    .map(slug => getTool(slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t))

  const freshTools = newTools
    .map(slug => getTool(slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t))

  const allPosts = await getVisiblePosts()
  const curatedGuides = featuredGuides
    .map(slug => allPosts.find(p => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
  const guidesToShow = (curatedGuides.length >= 3 ? curatedGuides : allPosts).slice(0, 3)

  const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'BudgetLoom free student tools',
    numberOfItems: tools.length,
    itemListElement: tools.map((tool, index) => ({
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

        <section className="hero-weave">
          <Container>
            <span className="eyebrow">Free for college students · No sign-up</span>
            <h1>
              Free money and school tools.{' '}
              <span className="hero-highlight">Right in your browser.</span>
            </h1>
            <p className="hero-lede">
              {tools.length} fast calculators, grade planners, and interactive printable editors built for campus life. What you type never leaves your device.
            </p>

            <HeroSearch tools={searchCards} />

            <div className="hero-chips" aria-label="Browse by category">
              <Chip href="/tools" active>
                All {tools.length} tools
              </Chip>
              {toolCategories.map(cat => (
                <Chip key={cat.slug} href={`/tools/category/${cat.slug}`} category={cat.slug}>
                  <CategoryIcon category={cat.slug} size={14} />
                  <span>{cat.name}</span>
                </Chip>
              ))}
            </div>

            <ul className="promise-row">
              <li>
                <Check size={14} aria-hidden="true" /> No sign-up
              </li>
              <li>
                <Check size={14} aria-hidden="true" /> No uploads
              </li>
              <li>
                <Check size={14} aria-hidden="true" /> Works offline once loaded
              </li>
              <li>
                <Check size={14} aria-hidden="true" /> Free PDF, PNG &amp; CSV exports
              </li>
            </ul>
          </Container>
        </section>

        <Section>
          <Container>
            <div className="section-header">
              <div>
                <span className="eyebrow">{popularThisWeek.label}</span>
                <h2>Popular this week</h2>
              </div>
              <Link href="/tools" className="ds-btn ds-btn--ghost ds-btn--sm">
                All {tools.length} tools <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="tool-grid">
              {popularTools.map(tool => (
                <Link key={tool.slug} href={tool.href} className="tool-card" prefetch={false}>
                  <div className="tool-card-top">
                    <span className="tool-card-kicker" data-cat={tool.category}>
                      <CategoryIcon category={tool.category} size={13} />
                      {getCategory(tool.category)?.name}
                    </span>
                    <span className="ds-badge">{kindLabel[tool.kind]}</span>
                  </div>
                  <h3>{tool.title}</h3>
                  <p>{tool.summary}</p>
                </Link>
              ))}
            </div>

            <div style={{ marginTop: 'var(--space-8)' }}>
              <div className="section-header">
                <div>
                  <span className="eyebrow">
                    <Sparkles size={12} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-1px', marginRight: 4 }} />
                    New
                  </span>
                  <h2>Interactive template editors</h2>
                </div>
                <Link href="/printables" className="ds-btn ds-btn--ghost ds-btn--sm">
                  All printable editors <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
              <div className="tool-grid">
                {freshTools.map(tool => (
                  <Link key={tool.slug} href={tool.href} className="tool-card" prefetch={false}>
                    <div className="tool-card-top">
                      <span className="tool-card-kicker" data-cat={tool.category}>
                        <CategoryIcon category={tool.category} size={13} />
                        {getCategory(tool.category)?.name}
                      </span>
                      <span className="ds-badge ds-badge--highlight">New</span>
                    </div>
                    <h3>{tool.title}</h3>
                    <p>{tool.summary}</p>
                  </Link>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 'var(--space-6)' }}>
              <SponsorBanner slot="homepage" />
            </div>
          </Container>
        </Section>

        <Section tinted>
          <Container>
            <div className="privacy-band">
              <h2>Why BudgetLoom</h2>
              <div className="privacy-grid">
                <div className="privacy-item">
                  <strong>Free</strong>
                  <span>Every calculator, printable editor, and export is free with no paywalls or trials.</span>
                </div>
                <div className="privacy-item">
                  <strong>Private, nothing uploaded</strong>
                  <span>All math and template rendering runs locally inside your browser tab.</span>
                </div>
                <div className="privacy-item">
                  <strong>No sign-up</strong>
                  <span>Open any tool and start typing. Saved budgets stay in your device storage only.</span>
                </div>
                <div className="privacy-item">
                  <strong>Bookmarkable links</strong>
                  <span>Clean URLs for payday, exam week, and splitting rent with roommates.</span>
                </div>
              </div>
            </div>
          </Container>
        </Section>

        <Section>
          <Container>
            <div className="section-header">
              <div>
                <span className="eyebrow">Live preview + PDF, PNG, CSV</span>
                <h2>Customize printable planners in your browser</h2>
              </div>
              <Link href="/printables" className="ds-btn ds-btn--ghost ds-btn--sm">
                Open studio <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <div className="tool-grid">
              {ALL_PRINTABLE_TEMPLATES.slice(0, 4).map(tpl => (
                <Link key={tpl.id} href={tpl.route} className="tool-card" prefetch={false}>
                  <div className="tool-card-top">
                    <span className="tool-card-kicker" data-cat="printables">
                      <CategoryIcon category="printables" size={13} />
                      Printables
                    </span>
                    <span className="ds-badge">PDF · PNG · CSV</span>
                  </div>
                  <h3>{tpl.name}</h3>
                  <p>{tpl.summary}</p>
                </Link>
              ))}
            </div>
          </Container>
        </Section>

        <Section tinted>
          <Container>
            <div className="section-header">
              <div>
                <span className="eyebrow">Practical reading</span>
                <h2>Featured student guides</h2>
              </div>
              <Link href="/blog" className="ds-btn ds-btn--ghost ds-btn--sm">
                Read all guides <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <div className="grid">
              {guidesToShow.map(post => (
                <Link href={`/blog/${post.slug}`} className="card" key={post.slug} prefetch={false}>
                  <div className="guide-cover" data-cat={post.category.toLowerCase()}>
                    <span className={`ds-chip ds-chip--${post.category.toLowerCase().replace(/\s+/g, '-')}`}>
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

        <Section>
          <Container narrow>
            <FaqList title="Questions" items={faqs} />
            <NewsletterSignup tag="homepage" />
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}
