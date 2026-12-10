import { renderOg } from '@/lib/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return renderOg({
    eyebrow: 'Mission & privacy',
    title: 'About BudgetLoom',
    subtitle: 'Free, privacy-first money and school tools built for college students.',
  })
}
