import { renderOg } from '@/lib/og'
import { tools } from '@/lib/tools'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return renderOg({
    eyebrow: `${tools.length} Free Student Tools`,
    title: 'All student money and school tools',
    subtitle: 'Calculators, GPA planners, study timers, and printable editors—no sign-up.',
  })
}
