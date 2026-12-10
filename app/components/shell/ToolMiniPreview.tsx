import { CategoryIcon } from '@/app/components/ds/CategoryIcon'

export function ToolMiniPreview({ slug, category }: { slug: string; category: string }) {
  if (slug === '50-30-20-budget') {
    return (
      <div className="mini-vis" aria-hidden="true">
        <div className="mini-kv-row">
          <span>Monthly split</span>
          <strong style={{ color: 'var(--primary)' }}>$1,800</strong>
        </div>
        <div className="mini-bar-row">
          <div style={{ width: '50%', background: 'var(--cat-budget-fg)' }} />
          <div style={{ width: '30%', background: 'var(--cat-savings-fg)' }} />
          <div style={{ width: '20%', background: 'var(--cat-everyday-fg)' }} />
        </div>
        <div className="mini-kv-row" style={{ color: 'var(--text-muted)' }}>
          <span>50% Needs</span>
          <span>30% Wants</span>
          <span>20% Save</span>
        </div>
      </div>
    )
  }

  if (slug === 'monthly-budget' || slug === 'budget-spreadsheet') {
    return (
      <div className="mini-vis" aria-hidden="true">
        <div className="mini-kv-row">
          <span>Income</span>
          <span>$1,650</span>
        </div>
        <div className="mini-kv-row">
          <span>Essentials</span>
          <span>-$1,120</span>
        </div>
        <div className="mini-kv-row" style={{ borderTop: '1px solid var(--border)', paddingTop: 3 }}>
          <span>Left over</span>
          <strong style={{ color: 'var(--primary)' }}>+$530</strong>
        </div>
      </div>
    )
  }

  if (slug === 'rent-affordability') {
    return (
      <div className="mini-vis" aria-hidden="true">
        <div className="mini-kv-row">
          <span>30% cap</span>
          <span className="mini-pill" style={{ background: 'var(--cat-budget-bg)', color: 'var(--cat-budget-fg)' }}>
            $780/mo
          </span>
        </div>
        <div className="mini-bar-row">
          <div style={{ width: '30%', background: 'var(--cat-budget-fg)' }} />
          <div style={{ width: '70%', background: 'var(--surface-2)' }} />
        </div>
        <div className="mini-kv-row" style={{ color: 'var(--text-muted)' }}>
          <span>Rent + Utilities</span>
          <span>$1,820 left</span>
        </div>
      </div>
    )
  }

  if (slug === 'savings-goal-calculator') {
    return (
      <div className="mini-vis" aria-hidden="true">
        <div className="mini-kv-row">
          <span>Goal: $1,200</span>
          <strong style={{ color: 'var(--cat-savings-fg)' }}>$75/mo</strong>
        </div>
        <div className="mini-bar-row">
          <div style={{ width: '65%', background: 'var(--cat-savings-fg)' }} />
          <div style={{ width: '35%', background: 'var(--surface-2)' }} />
        </div>
        <div className="mini-kv-row" style={{ color: 'var(--text-muted)' }}>
          <span>12 months</span>
          <span>CSV schedule</span>
        </div>
      </div>
    )
  }

  if (slug === 'compound-interest') {
    return (
      <div className="mini-vis" aria-hidden="true">
        <div className="mini-kv-row">
          <span>5% APY</span>
          <span className="mini-pill" style={{ background: 'var(--cat-savings-bg)', color: 'var(--cat-savings-fg)' }}>
            +$842 growth
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 5, height: 34, marginTop: 6 }}>
          {[14, 19, 24, 29, 34].map((h, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: h,
                borderRadius: 4,
                background: i === 4 ? 'var(--cat-savings-fg)' : 'var(--cat-savings-bg)',
              }}
            />
          ))}
        </div>
      </div>
    )
  }

  if (slug === 'emergency-fund') {
    return (
      <div className="mini-vis" aria-hidden="true">
        <div className="mini-kv-row">
          <span>3-mo target</span>
          <strong style={{ color: 'var(--cat-savings-fg)' }}>$3,300</strong>
        </div>
        <div className="mini-bar-row">
          <div style={{ width: '33%', background: 'var(--cat-savings-fg)' }} />
          <div style={{ width: '33%', background: 'var(--cat-savings-fg)', opacity: 0.6 }} />
          <div style={{ width: '34%', background: 'var(--surface-2)' }} />
        </div>
        <div className="mini-kv-row" style={{ color: 'var(--text-muted)' }}>
          <span>Essential buffer</span>
          <span>14 mos</span>
        </div>
      </div>
    )
  }

  if (slug === 'student-loan-payoff' || slug === 'credit-card-payoff') {
    return (
      <div className="mini-vis" aria-hidden="true">
        <div className="mini-kv-row">
          <span>Standard</span>
          <span>120 mos</span>
        </div>
        <div className="mini-bar-row">
          <div style={{ width: '100%', background: 'var(--border-strong)' }} />
        </div>
        <div className="mini-kv-row">
          <span>+$50/mo extra</span>
          <strong style={{ color: 'var(--cat-debt-fg)' }}>86 mos</strong>
        </div>
        <div className="mini-bar-row">
          <div style={{ width: '72%', background: 'var(--cat-debt-fg)' }} />
        </div>
      </div>
    )
  }

  if (slug === 'debt-snowball-avalanche') {
    return (
      <div className="mini-vis" aria-hidden="true">
        <div className="mini-kv-row">
          <span>Card · 21% APR</span>
          <span className="mini-pill" style={{ background: 'var(--cat-debt-bg)', color: 'var(--cat-debt-fg)' }}>
            Avalanche #1
          </span>
        </div>
        <div className="mini-kv-row" style={{ color: 'var(--text-muted)' }}>
          <span>Loan · $950</span>
          <span>Snowball #1</span>
        </div>
      </div>
    )
  }

  if (slug === 'gpa-calculator') {
    return (
      <div className="mini-vis" aria-hidden="true">
        <div className="mini-kv-row">
          <span>Term GPA</span>
          <strong style={{ fontSize: '1.05rem', color: 'var(--cat-school-fg)' }}>3.82</strong>
        </div>
        <div style={{ display: 'flex', gap: 4, marginTop: 4 }}>
          {['A (4cr)', 'A- (3cr)', 'B+ (3cr)'].map(tag => (
            <span
              key={tag}
              className="mini-pill"
              style={{ background: 'var(--cat-school-bg)', color: 'var(--cat-school-fg)' }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    )
  }

  if (slug === 'final-grade-calculator') {
    return (
      <div className="mini-vis" aria-hidden="true">
        <div className="mini-kv-row">
          <span>Current: 86%</span>
          <span>Final: 20%</span>
        </div>
        <div className="mini-kv-row" style={{ marginTop: 4 }}>
          <span>Need for 90%</span>
          <span className="mini-pill" style={{ background: 'var(--cat-school-bg)', color: 'var(--cat-school-fg)' }}>
            106%? → 85%
          </span>
        </div>
      </div>
    )
  }

  if (slug === 'citation-helper') {
    return (
      <div className="mini-vis" aria-hidden="true">
        <div className="mini-kv-row">
          <span className="mini-pill" style={{ background: 'var(--cat-school-bg)', color: 'var(--cat-school-fg)' }}>
            APA 7
          </span>
          <span className="mini-pill" style={{ background: 'var(--surface-2)', color: 'var(--text-muted)' }}>
            MLA 9
          </span>
        </div>
        <div style={{ height: 5, width: '92%', borderRadius: 3, background: 'var(--border)', marginTop: 7 }} />
        <div style={{ height: 5, width: '74%', borderRadius: 3, background: 'var(--border)', marginTop: 4 }} />
      </div>
    )
  }

  if (slug === 'pomodoro-timer') {
    return (
      <div className="mini-vis" aria-hidden="true" style={{ textAlign: 'center' }}>
        <div
          style={{
            fontFamily: 'var(--font-mono), ui-monospace, monospace',
            fontSize: '1.15rem',
            fontWeight: 700,
            color: 'var(--cat-study-fg)',
          }}
        >
          25:00
        </div>
        <div className="mini-kv-row" style={{ justifyContent: 'center', gap: 6, color: 'var(--text-muted)' }}>
          <span>Focus</span>
          <span>·</span>
          <span>5m Break</span>
        </div>
      </div>
    )
  }

  if (slug === 'word-counter') {
    return (
      <div className="mini-vis" aria-hidden="true">
        <div className="mini-kv-row">
          <span>Words</span>
          <strong style={{ color: 'var(--cat-study-fg)' }}>1,042</strong>
        </div>
        <div className="mini-kv-row" style={{ color: 'var(--text-muted)' }}>
          <span>Reading time</span>
          <span>5 min</span>
        </div>
      </div>
    )
  }

  if (slug === 'split-the-bill') {
    return (
      <div className="mini-vis" aria-hidden="true">
        <div className="mini-kv-row">
          <span>Sam → Alex</span>
          <strong style={{ color: 'var(--cat-everyday-fg)' }}>$40.00</strong>
        </div>
        <div className="mini-kv-row">
          <span>Sam → Jordan</span>
          <strong style={{ color: 'var(--cat-everyday-fg)' }}>$10.00</strong>
        </div>
      </div>
    )
  }

  if (slug === 'tip-calculator') {
    return (
      <div className="mini-vis" aria-hidden="true">
        <div style={{ display: 'flex', gap: 4, marginBottom: 5 }}>
          {['15%', '18%', '20%'].map((pct, i) => (
            <span
              key={pct}
              className="mini-pill"
              style={{
                background: i === 1 ? 'var(--cat-everyday-bg)' : 'var(--surface-2)',
                color: i === 1 ? 'var(--cat-everyday-fg)' : 'var(--text-muted)',
                border: i === 1 ? '1px solid var(--cat-everyday-fg)' : '1px solid transparent',
              }}
            >
              {pct}
            </span>
          ))}
        </div>
        <div className="mini-kv-row">
          <span>Per person</span>
          <strong>$25.20</strong>
        </div>
      </div>
    )
  }

  if (slug === 'hourly-to-salary') {
    return (
      <div className="mini-vis" aria-hidden="true">
        <div className="mini-kv-row">
          <span>$16 / hr</span>
          <span>→</span>
          <strong style={{ color: 'var(--cat-everyday-fg)' }}>$2,773 / mo</strong>
        </div>
        <div className="mini-kv-row" style={{ color: 'var(--text-muted)' }}>
          <span>20 hrs/wk</span>
          <span>15-wk term</span>
        </div>
      </div>
    )
  }

  if (category === 'printables' || category === 'templates') {
    const fgVar = category === 'templates' ? 'var(--cat-templates-fg)' : 'var(--cat-printables-fg)'
    const bgVar = category === 'templates' ? 'var(--cat-templates-bg)' : 'var(--cat-printables-bg)'
    return (
      <div
        aria-hidden="true"
        style={{
          width: 148,
          background: '#FFFFFF',
          color: '#14171A',
          border: '1px solid #D9D8D0',
          borderRadius: 6,
          padding: '0.45rem 0.55rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
          <div style={{ height: 6, width: '58%', borderRadius: 3, background: fgVar }} />
          <span
            style={{
              fontSize: '0.58rem',
              fontFamily: 'var(--font-mono), monospace',
              fontWeight: 700,
              padding: '1px 5px',
              borderRadius: 4,
              background: bgVar,
              color: fgVar,
            }}
          >
            PDF
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
          <div style={{ height: 5, background: '#E5E7EB', borderRadius: 2 }} />
          <div style={{ height: 5, background: '#E5E7EB', borderRadius: 2 }} />
          <div style={{ height: 5, background: '#E5E7EB', borderRadius: 2 }} />
          <div style={{ height: 5, background: '#E5E7EB', borderRadius: 2 }} />
        </div>
      </div>
    )
  }

  return (
    <div className="mini-vis" aria-hidden="true" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span className="cat-icon-sq cat-icon-sq--lg" data-cat={category}>
        <CategoryIcon category={category} size={16} />
      </span>
      <div style={{ flex: 1 }}>
        <div style={{ height: 6, width: '80%', background: 'var(--border)', borderRadius: 3 }} />
        <div style={{ height: 5, width: '55%', background: 'var(--surface-2)', borderRadius: 3, marginTop: 5 }} />
      </div>
    </div>
  )
}
