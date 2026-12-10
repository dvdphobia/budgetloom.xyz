import type { Metadata } from 'next'
import { PageLayout } from '@/app/components/ds/PageLayout'
import { site } from '@/lib/config'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Terms of Use',
  description:
    'Read the terms of use for BudgetLoom free student calculators, printable budget editors, and educational college money guides. Planning estimates only.',
  path: '/terms',
  image: '/opengraph-image',
})

export default function TermsPage() {
  return (
    <PageLayout
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Terms' }]}
      eyebrow="Legal"
      title="Terms of Use"
      description="Last updated: December 10, 2026"
    >
      <p>
        By using BudgetLoom, you agree to these terms. All calculators, guides, and printable exports are provided free for personal, educational, and non-commercial use.
      </p>
      <h2>Educational estimates only</h2>
      <p>
        BudgetLoom is not a financial advisor, lender, tax preparer, or academic institution. Calculator outputs and guide examples are planning estimates only. Always verify important numbers with your loan servicer, lease, financial aid office, or syllabus.
      </p>
      <h2>Limitation of liability</h2>
      <p>
        BudgetLoom tools are provided &ldquo;as is&rdquo; without warranties of any kind. BudgetLoom is not liable for financial, academic, or personal decisions made using content or tools on this site.
      </p>
      <h2>Contact</h2>
      <p>
        Questions? Contact <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </PageLayout>
  )
}
