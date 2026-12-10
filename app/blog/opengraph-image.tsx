import { renderOg } from '@/lib/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return renderOg({
    eyebrow: 'Practical student reading',
    title: 'Money & school guides',
    subtitle: 'Step-by-step guides paired with worked examples and free in-browser tools.',
    category: 'Budgeting',
  })
}
