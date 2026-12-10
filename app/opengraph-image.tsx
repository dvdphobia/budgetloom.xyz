import { ImageResponse } from 'next/og'

export const alt = 'BudgetLoom — free student money and school tools, no sign-up'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, color: '#0c1a1e', background: '#fdfcf7' }}>
      <div style={{ display: 'flex', color: '#059669', fontSize: 36, fontWeight: 700, marginBottom: 48 }}>BudgetLoom</div>
      <div style={{ display: 'flex', maxWidth: 980, fontSize: 68, lineHeight: 1.05, fontWeight: 800, letterSpacing: -3 }}>Free money and school tools. In your browser.</div>
      <div style={{ display: 'flex', marginTop: 36, color: '#52605f', fontSize: 30 }}>No sign-up. Budgets, loans, grades, and printables.</div>
    </div>,
    size,
  )
}
