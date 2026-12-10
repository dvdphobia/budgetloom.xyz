import { ImageResponse } from 'next/og'
import { getCategory, getTool } from '@/lib/tools'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const tool = getTool(slug)
  const title = tool?.title ?? 'Free student tool'
  const category = tool ? getCategory(tool.category)?.name : 'BudgetLoom'

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, color: '#0c1a1e', background: '#fdfcf7', borderTop: '18px solid #059669' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', color: '#059669', fontSize: 30, fontWeight: 700 }}>
          <span>BudgetLoom</span><span>{category}</span>
        </div>
        <div style={{ display: 'flex', maxWidth: 1000, fontSize: title.length > 42 ? 60 : 72, lineHeight: 1.05, fontWeight: 800, letterSpacing: -2 }}>{title}</div>
        <div style={{ display: 'flex', color: '#52605f', fontSize: 28 }}>Free · No sign-up · Runs in your browser</div>
      </div>
    ),
    size,
  )
}
