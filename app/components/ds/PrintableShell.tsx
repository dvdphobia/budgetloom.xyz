import Link from 'next/link'
import { Check, Download, Lock } from 'lucide-react'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import SponsorBanner from '@/app/components/SponsorBanner'
import PrintableEditor from '@/app/components/printable-editor/PrintableEditor'
import { Breadcrumbs } from './Breadcrumbs'
import { CategoryIcon } from './CategoryIcon'
import { Chip } from './Chip'
import { FaqList } from './FaqList'
import { Container, Section } from './Section'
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
  const byTool = mappedToolSlug ? getPostsForTool(mappedToolSlug, 3) : []
  const relatedGuides = byTool.length > 0 ? byTool : getPostsForCategory('printables', 3)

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
    <>
      <Header />
      <main id="main" className="pe-page-main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
        />

        <section className="tool-hero compact pe-hero-section">
          <Container className="pe-container">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Tools', href: '/tools' },
                { label: 'Printables', href: '/tools/category/printables' },
                { label: template.name },
              ]}
            />
            <Chip href="/tools/category/printables" category="printables">
              <CategoryIcon category="printables" size={14} />
              <span>{template.eyebrow}</span>
            </Chip>
            <h1>{template.name}</h1>
            <p>{template.description}</p>
            <div className="trust-row">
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
          </Container>
        </section>

        <Section className="tool-section pe-editor-section">
          <Container className="pe-container">
            <div className="tool-action-row pe-topbar-share-wrap">
              <ShareBar
                title={`${template.name} — BudgetLoom`}
                url={url}
                ogImage={ogImg}
                storyCardHref={`/share-card?kind=printable&slug=${template.id}`}
              />
            </div>

            <div className="pe-sponsor-wrap">
              <SponsorBanner slot="toolPage" />
            </div>

            <PrintableEditor templateId={template.id} />

            <div className="pe-below-editor">
              <p className="local-note">
                Everything runs in your browser. Edits auto-save to this device’s localStorage, and PDF, PNG (including Social Square and Phone Wallpaper presets), and CSV exports are generated locally with no uploads.
              </p>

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

              <FaqList title="Questions" items={template.faqs} />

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
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}
