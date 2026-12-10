import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import BudgetCalculator from '@/app/components/BudgetCalculator'
import { ToolShell } from '@/app/components/ds/ToolShell'
import { buildMetadata } from '@/lib/seo'
import { getTool } from '@/lib/tools'

const tool = getTool('monthly-budget')

export const metadata: Metadata = buildMetadata({
  title: 'Free Monthly Budget Calculator',
  description:
    'Plan college take-home pay, needs, wants, savings, and debt payments with this free monthly budget calculator and instant CSV export in your browser.',
  path: '/budget-calculator',
})

export default function BudgetCalculatorPage() {
  if (!tool) notFound()
  return (
    <ToolShell
      tool={tool}
      titleOverride="Monthly budget calculator"
      descriptionOverride="See where your take-home income is going and whether your current plan leaves money available—or asks you to spend more than you earn."
      ogImagePath="/budget-calculator/opengraph-image"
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
