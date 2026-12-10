import Header from '../components/Header'
import Footer from '../components/Footer'
import Link from 'next/link'
import Breadcrumbs from '../components/Breadcrumbs'
import { CardCover } from '../components/Icons'
import { ALL_PRINTABLE_TEMPLATES } from '@/lib/printable-editor/templates'

export const metadata = {
  title: 'Interactive Budget Printables & Template Editors',
  description: 'Customize budget templates, savings challenges, meal planners, worksheets, spreadsheets, and debt trackers live in your browser. Export print-ready PDF, PNG, or CSV free.',
  alternates: { canonical: 'https://budgetloom.xyz/printables' },
}

export default function PrintablesPage() {
  return (
    <>
      <Header />
      <main id="main" className="container section">
        <Breadcrumbs items={[
          { label: 'Home', href: '/' },
          { label: 'Tools', href: '/tools' },
          { label: 'Printables' },
        ]} />

        <div className="section-header">
          <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.4rem', letterSpacing: '-0.025rem' }}>
            Interactive Budget Printables
          </h1>
          <p>
            Customize every template live in your browser with your own numbers, themes, and paper size—then export print-ready PDF, PNG, or CSV with no sign-up.
          </p>
        </div>

        <div className="grid">
          {ALL_PRINTABLE_TEMPLATES.map(template => (
            <Link href={template.route} className="card" key={template.id}>
              <div className="card-cover">
                <CardCover variant="printable" />
                <span className="card-cover-tag free">Live Editor</span>
              </div>
              <div className="card-body">
                <span className="card-badge">{template.badge}</span>
                <h3>{template.name}</h3>
                <p>{template.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
