import { renderOg } from '@/lib/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return renderOg({
    eyebrow: '7 Interactive Studios · PDF, PNG & CSV',
    title: 'Interactive budget printables',
    subtitle: 'Customize templates live in your browser with Letter or A4 print export.',
    category: 'Printables',
  })
}
