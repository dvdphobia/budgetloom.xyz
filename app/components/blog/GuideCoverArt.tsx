import { CategoryIcon } from '@/app/components/ds/CategoryIcon'

function categoryVarPrefix(category: string): string {
  const key = category.toLowerCase()
  if (key === 'debt') return 'debt'
  if (key === 'saving' || key === 'savings') return 'savings'
  if (key === 'school') return 'school'
  if (key === 'food' || key === 'campus life' || key === 'lifestyle') return 'everyday'
  if (key === 'study') return 'study'
  if (key === 'printables') return 'printables'
  if (key === 'templates') return 'templates'
  return 'budget'
}

export function GuideCoverArt({
  title,
  category,
  readTime,
  size = 'card',
  badgeLabel,
  showTitle = size !== 'featured',
}: {
  title: string
  category: string
  readTime?: string
  size?: 'featured' | 'card'
  badgeLabel?: string
  showTitle?: boolean
}) {
  const prefix = categoryVarPrefix(category)
  const fg = `var(--cat-${prefix}-fg)`
  const bg = `var(--cat-${prefix}-bg)`

  return (
    <div
      className={`guide-cover-art guide-cover-art--${size}`}
      style={{
        ['--cover-fg' as string]: fg,
        ['--cover-bg' as string]: bg,
      }}
      aria-hidden="true"
    >
      <svg
        className="guide-cover-bg-svg"
        viewBox="0 0 400 220"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id={`grid-${prefix}-${size}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke={fg}
              strokeOpacity="0.12"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="400" height="220" fill={bg} />
        <rect width="400" height="220" fill={`url(#grid-${prefix}-${size})`} />
        <circle cx="360" cy="36" r="76" fill={fg} fillOpacity="0.09" />
        <circle cx="42" cy="196" r="54" fill={fg} fillOpacity="0.07" />
        <rect x="0" y="0" width="400" height="5" fill={fg} />
        {!showTitle ? (
          <g opacity="0.22" fill={fg}>
            <rect x="28" y="138" width="128" height="8" rx="4" />
            <rect x="28" y="154" width="84" height="6" rx="3" />
          </g>
        ) : null}
      </svg>

      <div className="guide-cover-inner">
        <div className="guide-cover-top">
          <span className="guide-cover-cat">
            <span className="guide-cover-icon">
              <CategoryIcon category={category} size={size === 'featured' ? 15 : 13} />
            </span>
            <span>{category}</span>
          </span>
          {badgeLabel ? (
            <span className="ds-badge ds-badge--highlight">{badgeLabel}</span>
          ) : readTime ? (
            <span className="guide-cover-time">{readTime}</span>
          ) : null}
        </div>

        {showTitle ? (
          <div className="guide-cover-title">{title}</div>
        ) : (
          <div className="guide-cover-emblem">
            <CategoryIcon category={category} size={32} />
          </div>
        )}

        {size === 'featured' ? (
          <div className="guide-cover-foot">
            <span className="guide-cover-brand">
              <span className="guide-cover-mark">#</span>
              <span>BudgetLoom Guide</span>
            </span>
            {readTime ? <span className="guide-cover-time">{readTime} read</span> : null}
          </div>
        ) : null}
      </div>
    </div>
  )
}
