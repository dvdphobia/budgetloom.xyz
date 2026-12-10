import { ImageResponse } from 'next/og'

const CATEGORY_COLORS: Record<string, { fg: string; bg: string }> = {
  budget: { fg: '#0A7A55', bg: '#E3F4EC' },
  budgeting: { fg: '#0A7A55', bg: '#E3F4EC' },
  debt: { fg: '#B93E1C', bg: '#FCECE7' },
  savings: { fg: '#1D4ED8', bg: '#E8F0FE' },
  saving: { fg: '#1D4ED8', bg: '#E8F0FE' },
  school: { fg: '#5B3BE0', bg: '#EFEAFE' },
  everyday: { fg: '#8A5A00', bg: '#FDF3DC' },
  food: { fg: '#8A5A00', bg: '#FDF3DC' },
  'campus life': { fg: '#8A5A00', bg: '#FDF3DC' },
  lifestyle: { fg: '#8A5A00', bg: '#FDF3DC' },
  study: { fg: '#0E7490', bg: '#E3F5F9' },
  printables: { fg: '#BE185D', bg: '#FCE9F1' },
  templates: { fg: '#7E22CE', bg: '#F3E8FF' },
  guides: { fg: '#0F766E', bg: '#E1F5F2' },
}

export function renderOg({
  eyebrow = 'Free · No sign-up · Browser-only',
  title,
  subtitle = 'BudgetLoom student money and school tools',
  category,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  category?: string
}) {
  const palette = (category && CATEGORY_COLORS[category.toLowerCase()]) || {
    fg: '#0A7A55',
    bg: '#E3F4EC',
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 68,
          color: '#14171C',
          background: '#FAFAF7',
          borderTop: `16px solid ${palette.fg}`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: '#0A7A55',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFD54A',
                fontSize: 24,
                fontWeight: 800,
              }}
            >
              #
            </div>
            <span style={{ fontSize: 30, fontWeight: 800, color: '#14171C' }}>BudgetLoom</span>
          </div>

          <div
            style={{
              display: 'flex',
              padding: '8px 20px',
              borderRadius: 999,
              background: palette.bg,
              color: palette.fg,
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {category || eyebrow}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            maxWidth: 1020,
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: title.length > 52 ? 52 : title.length > 36 ? 60 : 68,
              lineHeight: 1.06,
              fontWeight: 800,
              letterSpacing: -2,
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 26,
              color: '#4D5560',
              lineHeight: 1.35,
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '2px solid #E3E3DC',
            paddingTop: 22,
            color: '#4D5560',
            fontSize: 22,
            fontWeight: 600,
          }}
        >
          <span>{eyebrow}</span>
          <span style={{ color: '#0A7A55', fontWeight: 700 }}>budgetloom.xyz</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  )
}
