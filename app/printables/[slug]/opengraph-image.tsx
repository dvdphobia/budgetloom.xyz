import { ImageResponse } from 'next/og'
import { getPrintableTemplate } from '@/lib/printable-editor/templates'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const template = getPrintableTemplate(slug)
  const title = template?.name ?? 'Interactive Budget Printable'
  const badge = template?.badge ?? 'PDF · PNG · CSV'

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, color: '#0c1a1e', background: '#fdfcf7', borderTop: '18px solid #059669' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', color: '#059669', fontSize: 30, fontWeight: 700 }}>
          <span>BudgetLoom · Printable Editor</span>
          <span>{badge}</span>
        </div>
        <div style={{ display: 'flex', maxWidth: 1020, fontSize: title.length > 36 ? 60 : 72, lineHeight: 1.06, fontWeight: 800, letterSpacing: -2 }}>
          {title}
        </div>
        <div style={{ display: 'flex', color: '#52605f', fontSize: 28 }}>
          Customize live in browser · Export PDF, PNG &amp; CSV · Free, no sign-up
        </div>
      </div>
    ),
    size
  )
}
