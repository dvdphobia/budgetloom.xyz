import { renderOg } from '@/lib/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return renderOg({
    eyebrow: 'Free · No sign-up · CSV export',
    title: 'Monthly budget calculator',
    subtitle: 'Plan income, needs, wants, and savings with planned vs actual columns.',
    category: 'Budget',
  })
}
