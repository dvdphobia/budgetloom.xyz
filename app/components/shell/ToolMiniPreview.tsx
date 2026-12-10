function rr(x: number, y: number, w: number, h: number, r = 3): string {
  const cr = Math.min(r, w / 2, h / 2)
  return `M${x + cr} ${y}h${w - 2 * cr}a${cr} ${cr} 0 0 1 ${cr} ${cr}v${h - 2 * cr}a${cr} ${cr} 0 0 1 ${-cr} ${cr}h${-(w - 2 * cr)}a${cr} ${cr} 0 0 1 ${-cr} ${-cr}v${-(h - 2 * cr)}a${cr} ${cr} 0 0 1 ${cr} ${-cr}Z`
}

function circ(cx: number, cy: number, r: number): string {
  return `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
}

type PreviewSpec = {
  basePath: string
  accentPath: string
  label: string
  labelX?: number
  labelY?: number
  anchor?: 'start' | 'middle' | 'end'
  size?: number
}

function getPreviewSpec(slug: string): PreviewSpec {
  switch (slug) {
    // 1. 50/30/20 budget
    case '50-30-20-budget':
      return {
        basePath: `${rr(14, 34, 172, 12, 4)}`,
        accentPath: `${rr(14, 34, 86, 12, 4)}${rr(103, 34, 48, 12, 3)}`,
        label: '50 / 30 / 20 · $2,800',
        labelX: 14,
        labelY: 23,
        anchor: 'start',
        size: 10.5,
      }

    // 2. Rent affordability
    case 'rent-affordability':
      return {
        basePath: `${rr(68, 52, 118, 8, 4)}M22 36L38 20L54 36V58H22V36Z`,
        accentPath: `${rr(68, 52, 42, 8, 4)}${rr(34, 44, 8, 14, 2)}`,
        label: '$720/mo max rent',
        labelX: 68,
        labelY: 38,
        anchor: 'start',
        size: 11.5,
      }

    // 3. Subscription tracker
    case 'subscription-tracker':
      return {
        basePath: `${rr(14, 14, 172, 14, 4)}${rr(14, 33, 172, 14, 4)}`,
        accentPath: `${circ(24, 21, 3.5)}${circ(24, 40, 3.5)}`,
        label: '$179.64 / yr tracked',
        labelX: 100,
        labelY: 64,
        anchor: 'middle',
        size: 10,
      }

    // 4. Monthly budget calculator
    case 'monthly-budget':
      return {
        basePath: `${rr(14, 14, 114, 8, 3)}${rr(14, 28, 82, 8, 3)}M14 45H186`,
        accentPath: `${rr(126, 48, 60, 18, 9)}`,
        label: 'Left +$530',
        labelX: 156,
        labelY: 60.5,
        anchor: 'middle',
        size: 9.5,
      }

    // 5. Student loan payoff
    case 'student-loan-payoff':
      return {
        basePath: `${rr(14, 22, 172, 8, 4)}`,
        accentPath: `${rr(14, 36, 118, 8, 4)}`,
        label: '+$50 extra -> 86 mo',
        labelX: 14,
        labelY: 62,
        anchor: 'start',
        size: 10.5,
      }

    // 6. Credit card payoff
    case 'credit-card-payoff':
      return {
        basePath: `${rr(14, 15, 72, 48, 6)}M14 28h72`,
        accentPath: `${rr(22, 48, 22, 6, 2)}${rr(98, 46, 88, 12, 6)}`,
        label: '25 mo fixed $60',
        labelX: 98,
        labelY: 34,
        anchor: 'start',
        size: 10.5,
      }

    // 7. Debt snowball vs avalanche
    case 'debt-snowball-avalanche':
      return {
        basePath: `${rr(14, 14, 80, 50, 6)}${circ(32, 48, 5)}${circ(48, 44, 7)}${circ(68, 40, 9)}`,
        accentPath: `${rr(104, 14, 82, 50, 6)}`,
        label: 'Saves $340',
        labelX: 145,
        labelY: 44,
        anchor: 'middle',
        size: 11,
      }

    // 8. Compound interest
    case 'compound-interest':
      return {
        basePath: `${rr(18, 50, 24, 16, 3)}${rr(50, 44, 24, 22, 3)}${rr(82, 37, 24, 29, 3)}${rr(114, 30, 24, 36, 3)}`,
        accentPath: `${rr(146, 22, 26, 44, 3)}`,
        label: '+$842 at 5% APY',
        labelX: 18,
        labelY: 22,
        anchor: 'start',
        size: 10,
      }

    // 9. Emergency fund
    case 'emergency-fund':
      return {
        basePath: `${rr(130, 36, 56, 12, 4)}`,
        accentPath: `${rr(14, 36, 54, 12, 4)}${rr(72, 36, 54, 12, 4)}`,
        label: '3-mo safety · $4,800',
        labelX: 14,
        labelY: 24,
        anchor: 'start',
        size: 10.5,
      }

    // 10. Savings goal calculator
    case 'savings-goal-calculator':
      return {
        basePath: `${rr(14, 36, 172, 11, 5)}`,
        accentPath: `${rr(14, 36, 112, 11, 5)}`,
        label: 'Goal $1,200 · $75/mo',
        labelX: 14,
        labelY: 24,
        anchor: 'start',
        size: 10.5,
      }

    // 11. 30-day savings challenge generator
    case 'savings-challenge-generator':
      return {
        basePath: `${rr(119, 28, 31, 16, 3)}${rr(154, 28, 31, 16, 3)}${rr(14, 48, 31, 16, 3)}${rr(49, 48, 31, 16, 3)}${rr(84, 48, 31, 16, 3)}${rr(119, 48, 31, 16, 3)}${rr(154, 48, 31, 16, 3)}`,
        accentPath: `${rr(14, 28, 31, 16, 3)}${rr(49, 28, 31, 16, 3)}${rr(84, 28, 31, 16, 3)}`,
        label: '30-day sprint · $500',
        labelX: 14,
        labelY: 20,
        anchor: 'start',
        size: 9.5,
      }

    // 12. GPA calculator
    case 'gpa-calculator':
      return {
        basePath: `${rr(14, 46, 52, 16, 5)}${rr(72, 46, 52, 16, 5)}${rr(130, 46, 56, 16, 5)}`,
        accentPath: `${rr(14, 46, 52, 16, 5)}`,
        label: 'Term GPA 3.82',
        labelX: 14,
        labelY: 31,
        anchor: 'start',
        size: 13.5,
      }

    // 13. Final grade calculator
    case 'final-grade-calculator':
      return {
        basePath: `${rr(14, 14, 172, 12, 4)}`,
        accentPath: `${rr(14, 34, 172, 30, 7)}`,
        label: 'Target 90% -> 102%',
        labelX: 100,
        labelY: 53,
        anchor: 'middle',
        size: 11,
      }

    // 14. Citation helper
    case 'citation-helper':
      return {
        basePath: `${rr(64, 14, 44, 16, 8)}${rr(14, 39, 164, 6, 3)}${rr(26, 50, 140, 5, 2)}${rr(26, 60, 96, 5, 2)}`,
        accentPath: `${rr(14, 14, 44, 16, 8)}`,
        label: 'APA 7 · MLA 9',
        labelX: 118,
        labelY: 25,
        anchor: 'start',
        size: 9,
      }

    // 15. Split the bill
    case 'split-the-bill':
      return {
        basePath: `${circ(108, 25, 9)}M40 25h55`,
        accentPath: `${circ(26, 25, 9)}${rr(126, 46, 60, 18, 9)}`,
        label: 'Sam owes $10.00',
        labelX: 14,
        labelY: 59,
        anchor: 'start',
        size: 10.5,
      }

    // 16. Tip calculator
    case 'tip-calculator':
      return {
        basePath: `${rr(14, 14, 48, 20, 9)}${rr(122, 14, 48, 20, 9)}`,
        accentPath: `${rr(68, 14, 48, 20, 9)}`,
        label: '18% tip · $25.20 ea',
        labelX: 14,
        labelY: 57,
        anchor: 'start',
        size: 11,
      }

    // 17. Hourly to salary
    case 'hourly-to-salary':
      return {
        basePath: `${rr(14, 16, 68, 26, 7)}`,
        accentPath: `${rr(104, 16, 82, 26, 7)}`,
        label: '$16/hr -> $10,240',
        labelX: 100,
        labelY: 60,
        anchor: 'middle',
        size: 10.5,
      }

    // 18. Currency converter
    case 'currency-converter':
      return {
        basePath: `${rr(14, 18, 68, 26, 7)}`,
        accentPath: `${rr(118, 18, 68, 26, 7)}`,
        label: '$100 USD <-> €92 EUR',
        labelX: 100,
        labelY: 61,
        anchor: 'middle',
        size: 10,
      }

    // 19. Percentage calculator
    case 'percentage-calculator':
      return {
        basePath: `${rr(14, 14, 172, 22, 6)}`,
        accentPath: `${rr(14, 42, 172, 22, 6)}`,
        label: '15% of 80 = 12',
        labelX: 100,
        labelY: 29,
        anchor: 'middle',
        size: 10.5,
      }

    // 20. Discount calculator
    case 'discount-calculator':
      return {
        basePath: `${rr(14, 42, 172, 20, 6)}`,
        accentPath: `${rr(14, 16, 62, 20, 10)}`,
        label: '25% OFF · $120 -> $90',
        labelX: 100,
        labelY: 56,
        anchor: 'middle',
        size: 10.5,
      }

    // 21. Pomodoro timer
    case 'pomodoro-timer':
      return {
        basePath: `${circ(44, 39, 22)}`,
        accentPath: 'M44 17a22 22 0 1 1-19 11',
        label: '25:00 Focus',
        labelX: 82,
        labelY: 44,
        anchor: 'start',
        size: 14,
      }

    // 22. Word counter
    case 'word-counter':
      return {
        basePath: `${rr(14, 16, 76, 5, 2)}${rr(14, 27, 92, 5, 2)}${rr(14, 38, 64, 5, 2)}${rr(14, 49, 82, 5, 2)}`,
        accentPath: `${rr(116, 14, 70, 48, 8)}`,
        label: '1,042 w',
        labelX: 151,
        labelY: 43,
        anchor: 'middle',
        size: 12,
      }

    // 23. Monthly budget template editor
    case 'budget-template':
    case 'free-budget-template':
      return {
        basePath: `${rr(14, 12, 172, 54, 6)}${rr(22, 34, 74, 10, 3)}${rr(104, 34, 74, 10, 3)}${rr(22, 50, 156, 6, 3)}`,
        accentPath: `${rr(14, 12, 172, 14, 5)}`,
        label: '50/30/20 PDF',
        labelX: 100,
        labelY: 22,
        anchor: 'middle',
        size: 8.5,
      }

    // 24. Monthly budget worksheet editor
    case 'monthly-budget-worksheet':
      return {
        basePath: `${rr(14, 12, 172, 54, 6)}${rr(40, 32, 86, 6, 2)}${rr(40, 48, 72, 6, 2)}`,
        accentPath: `${rr(22, 29, 12, 11, 2)}${rr(22, 45, 12, 11, 2)}`,
        label: 'PLANNED vs ACTUAL',
        labelX: 100,
        labelY: 22,
        anchor: 'middle',
        size: 8.5,
      }

    // 25. Budget spreadsheet builder
    case 'budget-spreadsheet':
    case 'free-budget-spreadsheet':
      return {
        basePath: `${rr(14, 12, 172, 54, 5)}M68 12v54M126 12v54M14 28h172M14 47h172`,
        accentPath: `${rr(15, 13, 170, 14, 3)}`,
        label: 'ITEM · PLAN · CSV',
        labelX: 100,
        labelY: 23,
        anchor: 'middle',
        size: 8.5,
      }

    // 26. Budget starter bundle
    case 'printable-budget-starter':
    case 'budget-starter-bundle':
      return {
        basePath: `${rr(28, 16, 66, 52, 5)}${rr(106, 10, 68, 58, 5)}`,
        accentPath: `${rr(114, 18, 52, 10, 3)}${rr(114, 34, 52, 6, 2)}`,
        label: 'BUNDLE · PDF',
        labelX: 140,
        labelY: 59,
        anchor: 'middle',
        size: 8.5,
      }

    // 27. Printable 30-day savings challenge
    case 'printable-savings-challenge':
    case '30-day-savings-challenge':
      return {
        basePath: `${rr(20, 10, 160, 58, 6)}${rr(102, 28, 31, 14, 3)}${rr(139, 28, 31, 14, 3)}${rr(28, 46, 31, 14, 3)}${rr(65, 46, 31, 14, 3)}${rr(102, 46, 31, 14, 3)}${rr(139, 46, 31, 14, 3)}`,
        accentPath: `${rr(28, 28, 31, 14, 3)}${rr(65, 28, 31, 14, 3)}`,
        label: 'PRINTABLE SHEET',
        labelX: 100,
        labelY: 22,
        anchor: 'middle',
        size: 8.5,
      }

    // 28. Printable meal planner
    case 'printable-meal-planner':
    case 'meal-planner-budget-kit':
      return {
        basePath: `${rr(16, 12, 104, 54, 5)}${rr(22, 32, 88, 6, 2)}${rr(22, 44, 76, 6, 2)}${rr(22, 55, 82, 5, 2)}`,
        accentPath: `${rr(128, 12, 56, 54, 5)}${rr(16, 12, 104, 13, 4)}`,
        label: '$85/wk',
        labelX: 156,
        labelY: 43,
        anchor: 'middle',
        size: 11,
      }

    // 29. Printable debt payoff planner
    case 'printable-debt-payoff':
    case 'debt-payoff-planner':
    default:
      return {
        basePath: `${rr(16, 12, 168, 54, 5)}${rr(24, 34, 152, 8, 4)}${rr(126, 48, 50, 12, 4)}`,
        accentPath: `${rr(24, 34, 76, 8, 4)}${rr(24, 48, 46, 12, 4)}${rr(75, 48, 46, 12, 4)}`,
        label: 'DEBT ROADMAP · 50%',
        labelX: 100,
        labelY: 25,
        anchor: 'middle',
        size: 9,
      }
  }
}

export function ToolMiniPreview({ slug, category }: { slug: string; category: string }) {
  const catFg = `var(--cat-${category}-fg, var(--primary))`
  const catBg = `var(--cat-${category}-bg, var(--primary-soft))`
  const spec = getPreviewSpec(slug)

  return (
    <svg
      viewBox="0 0 200 78"
      width="200"
      height="78"
      className="tc-preview-svg"
      aria-hidden="true"
    >
      <path
        d={`${spec.basePath}${spec.accentPath}`}
        fill={catBg}
        stroke={catFg}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <text
        x={spec.labelX ?? 100}
        y={spec.labelY ?? 24}
        textAnchor={spec.anchor ?? 'middle'}
        fontSize={spec.size ?? 10}
        fontWeight="800"
        fill={catFg}
      >
        {spec.label}
      </text>
    </svg>
  )
}
