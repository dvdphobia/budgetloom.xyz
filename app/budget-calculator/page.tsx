import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import BudgetCalculator from '@/app/components/BudgetCalculator'
import { ToolShell } from '@/app/components/ds/ToolShell'
import { site } from '@/lib/config'
import { getTool } from '@/lib/tools'

const tool = getTool('monthly-budget')

export const metadata: Metadata = {
  title: 'Free Budget Calculator: Plan Your Monthly Spending',
  description:
    'Use this free monthly budget calculator to compare income, needs, wants, savings, and debt payments using a flexible 50/30/20 starting point.',
  alternates: { canonical: `${site.url}/budget-calculator` },
  openGraph: {
    title: 'Free Monthly Budget Calculator',
    description: 'Calculate a realistic monthly budget from your take-home income.',
    url: `${site.url}/budget-calculator`,
    type: 'website',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'BudgetLoom free monthly budget calculator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Monthly Budget Calculator',
    description: 'Calculate a realistic monthly budget from your take-home income.',
    images: ['/opengraph-image'],
  },
}

export default function BudgetCalculatorPage() {
  if (!tool) notFound()
  return (
    <ToolShell
      tool={tool}
      titleOverride="Monthly budget calculator"
      descriptionOverride="See where your take-home income is going and whether your current plan leaves money available—or asks you to spend more than you earn."
      ogImagePath="/opengraph-image"
      extraAfterWidget={
        <div className="callout">
          <h2>Save your plan on paper</h2>
          <p>
            Open our interactive monthly template editor and copy your calculator totals into a custom PDF or PNG sheet.
          </p>
          <Link href="/free-budget-template" className="ds-btn ds-btn--primary">
            Open free budget template
          </Link>
        </div>
      }
    >
      <BudgetCalculator />
    </ToolShell>
  )
}
