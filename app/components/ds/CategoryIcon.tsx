import {
  Wallet,
  CreditCard,
  PiggyBank,
  GraduationCap,
  Calculator,
  Timer,
  FileSpreadsheet,
  LayoutTemplate,
  BookOpen,
} from 'lucide-react'

export function CategoryIcon({
  category,
  size = 15,
}: {
  category: string
  size?: number
}) {
  const key = category.toLowerCase()
  const props = { size, 'aria-hidden': true as const, strokeWidth: 2 }

  if (key === 'budget' || key === 'budgeting' || key === 'money & budget') return <Wallet {...props} />
  if (key === 'debt' || key === 'loans & debt') return <CreditCard {...props} />
  if (key === 'savings' || key === 'saving') return <PiggyBank {...props} />
  if (key === 'school' || key === 'grades & gpa') return <GraduationCap {...props} />
  if (
    key === 'everyday' ||
    key === 'bills & roommates' ||
    key === 'food' ||
    key === 'campus life' ||
    key === 'lifestyle'
  ) {
    return <Calculator {...props} />
  }
  if (key === 'study') return <Timer {...props} />
  if (key === 'printables') return <FileSpreadsheet {...props} />
  if (key === 'templates') return <LayoutTemplate {...props} />
  return <BookOpen {...props} />
}
