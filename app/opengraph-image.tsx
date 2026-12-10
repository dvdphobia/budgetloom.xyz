import { renderOg } from '@/lib/og'

export const alt = 'BudgetLoom — free student money and school tools, no sign-up'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return renderOg({
    eyebrow: 'Free for students · No sign-up',
    title: 'Free money and school tools. Right in your browser.',
    subtitle: '29 calculators, GPA helpers, and printable editors. Nothing you type leaves your device.',
  })
}
