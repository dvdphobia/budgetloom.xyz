import { renderOg } from '@/lib/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return renderOg({
    eyebrow: 'Free · No sign-up · Browser-only',
    title: 'Savings goal calculator',
    subtitle: 'Calculate a realistic monthly contribution toward your savings target.',
    category: 'Savings',
  })
}
