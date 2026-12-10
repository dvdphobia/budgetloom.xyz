import Link from 'next/link'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import Breadcrumbs from '@/app/components/Breadcrumbs'
import ShareButtons from '@/app/components/ShareButtons'
import SponsorBanner from '@/app/components/SponsorBanner'
import PrintableEditor from '@/app/components/printable-editor/PrintableEditor'
import { site } from '@/lib/config'
import type { PrintableTemplateMeta } from '@/lib/printable-editor/types'
import { getCategory, getTool } from '@/lib/tools'

export default function PrintableToolPage({
  template,
  ogImagePath,
}: {
  template: PrintableTemplateMeta
  ogImagePath: string
}) {
  const url = `${site.url}${template.route}`
  const related = template.related
    .map(slug => getTool(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))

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
    image: `${site.url}${ogImagePath}`,
    provider: { '@type': 'Organization', name: site.name, url: site.url },
  }

  const faqSchema = template.faqs.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: template.faqs.map(faq => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      }
    : null

  return (
    <>
      <Header />
      <main id="main" className="pe-page-main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
        {faqSchema && (
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        )}

        <section className="tool-hero compact pe-hero-section">
          <div className="container pe-container">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Tools', href: '/tools' },
                { label: 'Printables', href: '/tools/category/printables' },
                { label: template.name },
              ]}
            />
            <span className="eyebrow">{template.eyebrow} · Free · No sign-up</span>
            <h1>{template.name}</h1>
            <p>{template.description}</p>
            <div className="trust-row">
              <span>Live in-browser editor</span>
              <span>Instant PDF, PNG &amp; CSV</span>
              <span>Auto-saves locally · Zero uploads</span>
            </div>
          </div>
        </section>

        <section className="section tool-section pe-editor-section">
          <div className="container pe-container">
            <div className="pe-sponsor-wrap">
              <SponsorBanner slot="toolPage" />
            </div>

            <PrintableEditor templateId={template.id} />

            <div className="pe-below-editor">
              <p className="local-note">
                Everything runs in your browser. Edits auto-save to this device’s localStorage, and PDF, PNG, and CSV files are generated locally with no uploads.
              </p>

              <div className="tool-page-share">
                <ShareButtons title={`${template.name} — BudgetLoom`} url={url} />
              </div>

              {template.howTo.length > 0 && (
                <div className="article-body tool-copy">
                  {template.howTo.map(section => (
                    <div key={section.heading}>
                      <h2>{section.heading}</h2>
                      <p>{section.body}</p>
                    </div>
                  ))}
                </div>
              )}

              {template.faqs.length > 0 && (
                <div className="faq">
                  <h2>Questions</h2>
                  {template.faqs.map(faq => (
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
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
