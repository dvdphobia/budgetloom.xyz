import { renderOg } from '@/lib/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return renderOg({
    eyebrow: 'Free · Custom 30-day schedule',
    title: '30-day savings challenge generator',
    subtitle: 'Build thirty daily deposits that add up to your exact dollar goal.',
    category: 'Savings',
  })
}
