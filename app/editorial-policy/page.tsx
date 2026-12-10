import type { Metadata } from 'next'
import { PageLayout } from '@/app/components/ds/PageLayout'
import { site } from '@/lib/config'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Editorial Policy',
  description:
    'Read how BudgetLoom researches, verifies, updates, and corrects its student money calculators, printable templates, and practical college finance guides.',
  path: '/editorial-policy',
  image: '/opengraph-image',
})

export default function EditorialPolicyPage() {
  return (
    <PageLayout
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Editorial Policy' }]}
      eyebrow="Standards"
      title="Our editorial standards"
      description="How BudgetLoom researches, verifies, and updates its calculators, printable templates, and guides."
    >
      <p>
        BudgetLoom provides general education about personal finance, budgeting, student loans, and academic planning. Our resources help students make informed decisions using transparent math.
      </p>
      <h2>Research and accuracy</h2>
      <p>
        We separate factual claims from hypothetical worked examples, test calculator formulas against standard financial and grading math, explain assumptions openly, and cite primary sources (such as Federal Student Aid, CFPB, IRS, or BLS) whenever statistics or policy rules are referenced. We never invent statistics or fabricated quotes.
      </p>
      <h2>Practical value first</h2>
      <p>
        Every guide pairs directly with a working in-browser tool or printable editor. We prefer concise steps and realistic student scenarios over search filler.
      </p>
      <h2>Corrections and updates</h2>
      <p>
        Loan rules, tax thresholds, and college costs change. If you spot an outdated reference or calculation bug, email{' '}
        <a href={`mailto:${site.email}`}>{site.email}</a> with the page URL so we can review and update it.
      </p>
      <h2>Sponsors, ads, and affiliates</h2>
      <p>
        Optional sponsor slots and advertising help keep all tools free. Paid placements are always clearly labeled (&ldquo;Sponsor&rdquo; or &ldquo;Advertisement&rdquo;) and never appear inside calculators, printable editors, or exported files. Optional affiliate links do not change our recommendations.
      </p>
      <h2>Not individualized advice</h2>
      <p>
        BudgetLoom content is educational and is not a substitute for qualified financial, tax, legal, or academic advising.
      </p>
    </PageLayout>
  )
}
