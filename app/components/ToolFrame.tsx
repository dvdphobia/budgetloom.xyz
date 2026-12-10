import Link from 'next/link'
import Header from './Header'
import Footer from './Footer'
import Breadcrumbs from './Breadcrumbs'
import ShareButtons from './ShareButtons'
import SponsorBanner from './SponsorBanner'
import { site } from '@/lib/config'
import { getCategory, getRelated, type ToolDefinition } from '@/lib/tools'

export default function ToolFrame({ tool, children }: { tool: ToolDefinition; children: React.ReactNode }) {
  const category = getCategory(tool.category)
  const related = getRelated(tool)
  const url = `${site.url}${tool.href}`
  const appSchema = {
    '@context': 'https://schema.org',
    '@type': ['WebApplication', 'SoftwareApplication'],
    name: tool.seoTitle,
    description: tool.description,
    applicationCategory: tool.applicationCategory,
    operatingSystem: 'Web browser',
    browserRequirements: 'Requires JavaScript. Runs in the browser.',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    url,
    provider: { '@type': 'Organization', name: site.name, url: site.url },
  }
  const faqSchema = tool.faqs.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: tool.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  } : null

  return (
    <>
      <Header />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
        {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
        <section className="tool-hero compact">
          <div className="container tool-wrap">
            <Breadcrumbs items={[
              { label: 'Home', href: '/' },
              { label: 'Tools', href: '/tools' },
              ...(category ? [{ label: category.name, href: `/tools/category/${category.slug}` }] : []),
              { label: tool.title },
            ]} />
            <span className="eyebrow">{category?.name} · Free · No sign-up</span>
            <h1>{tool.title}</h1>
            <p>{tool.description}</p>
            <div className="trust-row">
              <span>Runs in your browser</span>
              <span>Nothing you type is uploaded</span>
              <span>Free</span>
            </div>
          </div>
        </section>
        <section className="section tool-section">
          <div className="container tool-wrap">
            <SponsorBanner slot="toolPage" />
            {children}
            <p className="local-note">This page calculates in your browser. BudgetLoom does not receive the numbers or text you enter.</p>
            <div className="tool-page-share">
              <ShareButtons title={`${tool.title} — BudgetLoom`} url={url} />
            </div>
            {tool.howTo.length > 0 && (
              <div className="article-body tool-copy">
                {tool.howTo.map(section => (
                  <div key={section.heading}>
                    <h2>{section.heading}</h2>
                    <p>{section.body}</p>
                  </div>
                ))}
              </div>
            )}
            {tool.faqs.length > 0 && (
              <div className="faq">
                <h2>Questions</h2>
                {tool.faqs.map(faq => (
                  <div className="faq-item" key={faq.q}>
                    <h3>{faq.q}</h3>
                    <p>{faq.a}</p>
                  </div>
                ))}
              </div>
            )}
            {related.length > 0 && (
              <div className="related-tools">
                <h2>Related tools</h2>
                <div className="tool-grid">
                  {related.map(item => (
                    <Link key={item.slug} href={item.href} className="tool-card">
                      <span className="tool-card-kicker">{getCategory(item.category)?.name}</span>
                      <h3>{item.title}</h3>
                      <p>{item.summary}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
