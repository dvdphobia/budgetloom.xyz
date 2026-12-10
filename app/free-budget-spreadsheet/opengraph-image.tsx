import { ImageResponse } from 'next/og'
import { PRINTABLE_TEMPLATES } from '@/lib/printable-editor/templates'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  const template = PRINTABLE_TEMPLATES['free-budget-spreadsheet']
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, color: '#0c1a1e', background: '#fdfcf7', borderTop: '18px solid #059669' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', color: '#059669', fontSize: 30, fontWeight: 700 }}>
          <span>BudgetLoom · Printable Editor</span>
          <span>{template.badge}</span>
        </div>
        <div style={{ display: 'flex', maxWidth: 1020, fontSize: 66, lineHeight: 1.06, fontWeight: 800, letterSpacing: -2 }}>
          {template.name}
        </div>
        <div style={{ display: 'flex', color: '#52605f', fontSize: 28 }}>
          Edit rows &amp; auto-totals live · Export CSV, PDF &amp; PNG · Free, no sign-up
        </div>
      </div>
    ),
    size
  )
}
