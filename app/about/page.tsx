import type { Metadata } from 'next'
import Link from 'next/link'
import { PageLayout } from '@/app/components/ds/PageLayout'
import { site } from '@/lib/config'
import { buildMetadata } from '@/lib/seo'
import { tools } from '@/lib/tools'

export const metadata: Metadata = buildMetadata({
  title: 'About',
  description:
    'Learn how BudgetLoom builds free, privacy-first money calculators, GPA tools, printable editors, and student guides that run locally in your browser.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <PageLayout
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
      eyebrow="Mission & privacy"
      title="About BudgetLoom"
      description="Free in-browser money and school tools built for college students—with no sign-up walls and no uploads."
    >
      <p>
        BudgetLoom exists to make everyday student math simpler: figuring out what apartment rent fits your take-home pay, splitting utility bills fairly with roommates, seeing how extra payments shrink a student loan, or checking what score you need on a final exam.
      </p>

      <h2>How our tools stay private</h2>
      <p>
        All {tools.length} calculators, study utilities, and interactive printable editors run directly inside your browser tab. BudgetLoom does not ask for an account, and we never upload the numbers, grades, or drafts you type. Tools that support saving remember your state strictly in your own browser’s local storage, which you can clear anytime.
      </p>

      <h2>What you can use here</h2>
      <ul>
        <li>
          <Link href="/tools">Calculators &amp; school tools</Link> covering 50/30/20 budgets, student loans, credit cards, GPA, final grades, citations, Pomodoro sessions, and bill splitting.
        </li>
        <li>
          <Link href="/printables">Interactive printable editors</Link> where you customize monthly budgets, savings challenges, meal plans, and debt trackers live and export print-ready PDF, PNG, or CSV files.
        </li>
        <li>
          <Link href="/blog">Practical student guides</Link> with worked examples and primary-source links instead of filler.
        </li>
      </ul>

      <h2>Editorial standards</h2>
      <p>
        Every guide and calculator is maintained by the BudgetLoom Editorial Team. We distinguish clearly between real-world references and hypothetical worked examples, verify every formula, and publish corrections promptly. Read our full <Link href="/editorial-policy">Editorial Policy</Link>.
      </p>

      <h2>Contact</h2>
      <p>
        Spot a broken formula, outdated citation, or edge case? Reach us at{' '}
        <a href={`mailto:${site.email}`}>{site.email}</a> or visit the{' '}
        <Link href="/contact">Contact page</Link>.
      </p>
    </PageLayout>
  )
}
