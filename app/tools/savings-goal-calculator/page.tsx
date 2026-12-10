import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import SavingsGoalCalculator from '@/app/components/SavingsGoalCalculator'
import { ToolShell } from '@/app/components/ds/ToolShell'
import { site } from '@/lib/config'
import { getTool } from '@/lib/tools'

const tool = getTool('savings-goal-calculator')

export const metadata: Metadata = {
  title: 'Free Savings Goal Calculator: Monthly Savings Plan',
  description:
    'Calculate monthly savings contributions toward a personal goal with a free downloadable savings schedule.',
  alternates: { canonical: `${site.url}/tools/savings-goal-calculator` },
  openGraph: {
    title: 'Free Savings Goal Calculator: Monthly Savings Plan',
    description: 'Calculate a manageable monthly contribution toward your savings target.',
    url: `${site.url}/tools/savings-goal-calculator`,
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Savings goal calculator' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Savings Goal Calculator: Monthly Savings Plan',
    description: 'Calculate a manageable monthly contribution toward your savings target.',
    images: ['/opengraph-image'],
  },
}

export default function Page() {
  if (!tool) notFound()
  return (
    <ToolShell
      tool={tool}
      titleOverride="Savings goal calculator"
      descriptionOverride="Calculate a manageable monthly contribution toward your savings target. No signup required."
      ogImagePath="/opengraph-image"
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
