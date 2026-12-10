import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import { Breadcrumbs } from '@/app/components/ds/Breadcrumbs'
import { CategoryIcon } from '@/app/components/ds/CategoryIcon'
import { Container, Section } from '@/app/components/ds/Section'
import { site } from '@/lib/config'
import { ALL_PRINTABLE_TEMPLATES } from '@/lib/printable-editor/templates'

export const metadata: Metadata = {
  title: 'Interactive Budget Printables & Template Editors',
  description:
    'Customize budget templates, savings challenges, meal planners, worksheets, spreadsheets, and debt trackers live in your browser. Export print-ready PDF, PNG, or CSV free.',
  alternates: { canonical: `${site.url}/printables` },
  openGraph: {
    title: 'Interactive Budget Printables & Template Editors',
    description:
      'Customize templates live in your browser and export PDF, PNG (including Social Square & Phone Wallpaper), or CSV.',
    url: `${site.url}/printables`,
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'BudgetLoom interactive printables' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Interactive Budget Printables & Template Editors',
    description: 'Customize templates live in your browser and export PDF, PNG, or CSV.',
    images: ['/opengraph-image'],
  },
}

export default function PrintablesPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="tool-hero compact">
          <Container>
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Tools', href: '/tools' },
                { label: 'Printables' },
              ]}
            />
            <span className="ds-chip ds-chip--printables">
              <CategoryIcon category="printables" size={14} />
              <span>7 interactive studios</span>
            </span>
            <h1>Interactive budget printables</h1>
            <p>
              Customize every template live in your browser with your own numbers, themes, and Letter or A4 paper size—then export print-ready PDF, PNG (sheet, social square, or phone wallpaper), or CSV with no sign-up.
            </p>
          </Container>
        </section>

        <Section>
          <Container>
            <div className="grid">
              {ALL_PRINTABLE_TEMPLATES.map(template => (
                <Link href={template.route} className="card" key={template.id}>
                  <div className="guide-cover" data-cat="printables">
                    <span className="ds-chip ds-chip--printables">{template.badge}</span>
                    <span className="ds-badge ds-badge--highlight">Live Editor</span>
                  </div>
                  <div className="card-body">
                    <h2>{template.name}</h2>
                    <p>{template.summary}</p>
                    <div className="card-meta">
                      <span>PDF · PNG · CSV</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}
