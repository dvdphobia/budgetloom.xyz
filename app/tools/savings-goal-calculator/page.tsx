import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import SavingsGoalCalculator from '@/app/components/SavingsGoalCalculator'
import { ToolShell } from '@/app/components/ds/ToolShell'
import { buildMetadata } from '@/lib/seo'
import { getTool } from '@/lib/tools'

const tool = getTool('savings-goal-calculator')

export const metadata: Metadata = buildMetadata({
  title: 'Free Savings Goal Calculator',
  description:
    'Calculate how much to save each month for textbooks, rent deposits, or emergencies with this free student savings goal calculator and CSV schedule export.',
  path: '/tools/savings-goal-calculator',
})

export default function Page() {
  if (!tool) notFound()
  return (
    <ToolShell
      tool={tool}
      titleOverride="Savings goal calculator"
      descriptionOverride="Calculate a manageable monthly contribution toward your savings target. No signup required."
      ogImagePath="/tools/savings-goal-calculator/opengraph-image"
      extraAfterWidget={
        <div className="callout">
          <h2>Prefer a 30-day sprint?</h2>
          <p>
            Split a smaller target into 30 varied daily deposits with our free challenge generator.
          </p>
          <Link href="/tools/savings-challenge-generator" className="ds-btn ds-btn--primary">
            Try 30-day challenge generator
          </Link>
        </div>
      }
    >
      <SavingsGoalCalculator />
    </ToolShell>
  )
}
