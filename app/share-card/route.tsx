import { NextRequest, NextResponse } from 'next/server'
import { ImageResponse } from 'next/og'
import { getPostBySlug } from '@/lib/posts'
import { PRINTABLE_TEMPLATES } from '@/lib/printable-editor/templates'
import type { PrintableTemplateId } from '@/lib/printable-editor/types'
import { getCategory, getTool } from '@/lib/tools'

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
  study: { fg: '#0E7490', bg: '#E3F5F9' },
  printables: { fg: '#BE185D', bg: '#FCE9F1' },
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const kind = searchParams.get('kind')
  const slug = searchParams.get('slug')

  if (!kind || !slug) {
    return NextResponse.json({ error: 'Missing kind or slug' }, { status: 400 })
  }

  let title = ''
  let subtitle = ''
  let category = 'Budgeting'
  let eyebrow = 'Free · No sign-up · Browser-only'

  if (kind === 'tool') {
    const tool = getTool(slug)
    if (!tool) return NextResponse.json({ error: 'Unknown tool' }, { status: 404 })
    title = tool.title
    subtitle = tool.summary
    category = getCategory(tool.category)?.name || tool.category
    eyebrow = 'Free In-Browser Student Tool'
  } else if (kind === 'printable') {
    const template =
      slug in PRINTABLE_TEMPLATES
        ? PRINTABLE_TEMPLATES[slug as PrintableTemplateId]
        : Object.values(PRINTABLE_TEMPLATES).find(t => t.route.endsWith(`/${slug}`))
    if (!template) return NextResponse.json({ error: 'Unknown printable' }, { status: 404 })
    title = template.name
    subtitle = template.summary
    category = 'Printables'
    eyebrow = 'Interactive Printable Studio · PDF, PNG & CSV'
  } else if (kind === 'post') {
    const post = getPostBySlug(slug)
    if (!post) return NextResponse.json({ error: 'Unknown guide' }, { status: 404 })
    title = post.title
    subtitle = post.description
    category = post.category
    eyebrow = `Student Guide · ${post.readTime} read`
  } else {
    return NextResponse.json({ error: 'Invalid kind' }, { status: 400 })
  }

  const palette = CATEGORY_COLORS[category.toLowerCase()] || {
    fg: '#0A7A55',
    bg: '#E3F4EC',
  }

  const img = new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '96px 76px',
          background: '#FAFAF7',
          color: '#14171C',
          borderTop: `28px solid ${palette.fg}`,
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
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                background: '#0A7A55',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFD54A',
                fontSize: 36,
                fontWeight: 800,
              }}
            >
              #
            </div>
            <span style={{ fontSize: 42, fontWeight: 800 }}>BudgetLoom</span>
          </div>

          <div
            style={{
              display: 'flex',
              padding: '12px 28px',
              borderRadius: 999,
              background: palette.bg,
              color: palette.fg,
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            {category}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 36,
            padding: '64px 56px',
            borderRadius: 36,
            background: '#FFFFFF',
            border: '3px solid #E3E3DC',
          }}
        >
          <div style={{ display: 'flex', fontSize: 28, fontWeight: 700, color: palette.fg }}>
            {eyebrow}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: title.length > 48 ? 64 : 76,
              lineHeight: 1.08,
              fontWeight: 800,
              letterSpacing: -2,
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 34,
              lineHeight: 1.4,
              color: '#4D5560',
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            borderTop: '3px solid #E3E3DC',
            paddingTop: 36,
          }}
        >
          <div style={{ display: 'flex', fontSize: 30, fontWeight: 700, color: '#14171C' }}>
            Free · No sign-up · Runs in your browser
          </div>
          <div style={{ display: 'flex', fontSize: 34, fontWeight: 800, color: '#0A7A55' }}>
            budgetloom.xyz
          </div>
        </div>
      </div>
    ),
    { width: 1080, height: 1920 }
  )

  img.headers.set('X-Robots-Tag', 'noindex')
  return img
}
