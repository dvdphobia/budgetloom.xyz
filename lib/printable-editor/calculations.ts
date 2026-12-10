import type {
  ChallengeIncrementStyle,
  ChallengeTile,
  ChallengeUnit,
  DebtItem,
  DebtStrategy,
  InkMode,
  LineItem,
  PrintableEditorState,
  ThemeId,
  ThemePalette,
} from './types'

export const THEMES: Record<ThemeId, ThemePalette> = {
  sage: {
    id: 'sage',
    name: 'BudgetLoom Sage',
    accent: '#059669',
    accentSoft: '#ecfdf5',
    accentDark: '#065f46',
    surface: '#f8faf9',
    pageBg: '#ffffff',
    border: '#d1e7dd',
    text: '#0c1a1e',
    muted: '#4b5b58',
  },
  minimal: {
    id: 'minimal',
    name: 'Minimal Mono',
    accent: '#18181b',
    accentSoft: '#f4f4f5',
    accentDark: '#09090b',
    surface: '#fafafa',
    pageBg: '#ffffff',
    border: '#e4e4e7',
    text: '#111111',
    muted: '#52525b',
  },
  pastel: {
    id: 'pastel',
    name: 'Cute Pastel',
    accent: '#e07a9a',
    accentSoft: '#fdf2f6',
    accentDark: '#9d3c5c',
    surface: '#fff9fb',
    pageBg: '#fffefe',
    border: '#f3d3df',
    text: '#2d1e24',
    muted: '#6e525d',
  },
  ocean: {
    id: 'ocean',
    name: 'Ocean Study',
    accent: '#2563eb',
    accentSoft: '#eff6ff',
    accentDark: '#1e40af',
    surface: '#f8fbff',
    pageBg: '#ffffff',
    border: '#dbeafe',
    text: '#0f172a',
    muted: '#475569',
  },
  terracotta: {
    id: 'terracotta',
    name: 'Warm Terracotta',
    accent: '#c25934',
    accentSoft: '#fdf4f0',
    accentDark: '#8c3a1d',
    surface: '#fffbf8',
    pageBg: '#ffffff',
    border: '#f2d9cd',
    text: '#231712',
    muted: '#665249',
  },
  berry: {
    id: 'berry',
    name: 'Lavender Berry',
    accent: '#7c3aed',
    accentSoft: '#f5f3ff',
    accentDark: '#5b21b6',
    surface: '#faf9ff',
    pageBg: '#ffffff',
    border: '#e4dcfe',
    text: '#1b1429',
    muted: '#594e70',
  },
  'bold-slate': {
    id: 'bold-slate',
    name: 'Bold Emerald Ink',
    accent: '#047857',
    accentSoft: '#d1fae5',
    accentDark: '#064e3b',
    surface: '#f0fdf4',
    pageBg: '#ffffff',
    border: '#a7f3d0',
    text: '#052e22',
    muted: '#335c4e',
  },
}

export const CURRENCY_OPTIONS = [
  { label: 'USD ($)', symbol: '$' },
  { label: 'EUR (€)', symbol: '€' },
  { label: 'GBP (£)', symbol: '£' },
  { label: 'CAD (C$)', symbol: 'C$' },
  { label: 'AUD (A$)', symbol: 'A$' },
  { label: 'INR (₹)', symbol: '₹' },
  { label: 'JPY (¥)', symbol: '¥' },
  { label: 'PHP (₱)', symbol: '₱' },
  { label: 'MXN (MX$)', symbol: 'MX$' },
]

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const clean = hex.trim().replace(/^#/, '')
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  }
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)))
  return '#' + [clamp(r), clamp(g), clamp(b)].map(v => v.toString(16).padStart(2, '0')).join('')
}

export function mixColor(hexA: string, hexB: string, weightA: number): string {
  const a = hexToRgb(hexA)
  const b = hexToRgb(hexB)
  if (!a || !b) return hexA
  const w = Math.max(0, Math.min(1, weightA))
  return rgbToHex(
    a.r * w + b.r * (1 - w),
    a.g * w + b.g * (1 - w),
    a.b * w + b.b * (1 - w)
  )
}

export function getContrastText(hex: string): string {
  const rgb = hexToRgb(hex)
  if (!rgb) return '#ffffff'
  const lum = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255
  return lum > 0.62 ? '#111827' : '#ffffff'
}

export interface ResolvedSheetColors {
  accent: string
  accentText: string
  accentSoft: string
  accentDark: string
  pageBg: string
  surface: string
  border: string
  text: string
  muted: string
  tableHeaderBg: string
  tableHeaderText: string
  stripeBg: string
  checkboxBorder: string
}

export function resolveSheetColors(
  themeId: ThemeId,
  accentColor: string,
  useCustomAccent: boolean,
  inkMode: InkMode
): ResolvedSheetColors {
  const base = THEMES[themeId] || THEMES.sage
  const validCustom = useCustomAccent && /^#[0-9a-fA-F]{6}$/.test(accentColor)
  const accent = validCustom ? accentColor : base.accent
  const accentSoft = validCustom ? mixColor(accent, '#ffffff', 0.1) : base.accentSoft
  const accentDark = validCustom ? mixColor(accent, '#000000', 0.72) : base.accentDark

  if (inkMode === 'ink-saver') {
    return {
      accent: '#222222',
      accentText: '#111111',
      accentSoft: '#ffffff',
      accentDark: '#111111',
      pageBg: '#ffffff',
      surface: '#ffffff',
      border: '#9ca3af',
      text: '#111111',
      muted: '#4b5563',
      tableHeaderBg: '#f3f4f6',
      tableHeaderText: '#111111',
      stripeBg: '#ffffff',
      checkboxBorder: '#4b5563',
    }
  }

  if (inkMode === 'dark') {
    const darkAccent = mixColor(accent, '#ffffff', 0.78)
    return {
      accent: darkAccent,
      accentText: getContrastText(darkAccent),
      accentSoft: mixColor(accent, '#111827', 0.24),
      accentDark: mixColor(accent, '#ffffff', 0.55),
      pageBg: '#0f172a',
      surface: '#162033',
      border: '#2c3b55',
      text: '#f8fafc',
      muted: '#94a3b8',
      tableHeaderBg: mixColor(accent, '#0f172a', 0.45),
      tableHeaderText: '#ffffff',
      stripeBg: '#131d2f',
      checkboxBorder: '#64748b',
    }
  }

  return {
    accent,
    accentText: getContrastText(accent),
    accentSoft,
    accentDark,
    pageBg: base.pageBg,
    surface: base.surface,
    border: validCustom ? mixColor(accent, '#e5e7eb', 0.25) : base.border,
    text: base.text,
    muted: base.muted,
    tableHeaderBg: accent,
    tableHeaderText: getContrastText(accent),
    stripeBg: mixColor(accentSoft, '#ffffff', 0.55),
    checkboxBorder: mixColor(accent, '#94a3b8', 0.5),
  }
}

export function formatMoney(amount: number, currency: string, showDecimals?: boolean): string {
  const safe = Number.isFinite(amount) ? amount : 0
  const negative = safe < 0
  const abs = Math.abs(safe)
  const useDec = showDecimals ?? (Math.abs(abs - Math.round(abs)) > 0.004)
  const formatted = abs.toLocaleString('en-US', {
    minimumFractionDigits: useDec ? 2 : 0,
    maximumFractionDigits: useDec ? 2 : 0,
  })
  return `${negative ? '-' : ''}${currency}${formatted}`
}

export function getFontFamily(font: PrintableEditorState['font']): string {
  switch (font) {
    case 'serif':
      return "'Newsreader', Georgia, 'Times New Roman', serif"
    case 'mono':
      return "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    case 'rounded':
      return "'Nunito', 'Quicksand', 'Inter', ui-rounded, 'Hiragino Maru Gothic ProN', system-ui, sans-serif"
    case 'sans':
    default:
      return "'Inter', system-ui, -apple-system, sans-serif"
  }
}

// Deterministic mulberry32 PRNG so shared links produce identical random grids
function mulberry32(seed: number) {
  let t = seed >>> 0
  return () => {
    t += 0x6d2b79f5
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

export function generateChallengeTiles(
  goal: number,
  length: number,
  unit: ChallengeUnit,
  style: ChallengeIncrementStyle,
  seed: number,
  completedIndices: number[]
): ChallengeTile[] {
  const count = Math.max(4, Math.min(100, Math.round(length || 30)))
  const safeGoal = Math.max(0, Number.isFinite(goal) ? goal : 0)
  const completedSet = new Set(completedIndices)
  const prefix = unit === 'weeks' ? 'Wk' : 'Day'

  if (safeGoal === 0) {
    return Array.from({ length: count }, (_, i) => ({
      index: i,
      label: `${prefix} ${i + 1}`,
      amount: 0,
      completed: completedSet.has(i),
    }))
  }

  // Decide whether to allocate in whole dollars or cents
  const useWholeUnits = safeGoal >= count && Math.abs(safeGoal - Math.round(safeGoal)) < 0.001
  const totalUnits = useWholeUnits ? Math.round(safeGoal) : Math.round(safeGoal * 100)
  const divisor = useWholeUnits ? 1 : 100

  let weights: number[] = []
  if (style === 'fixed') {
    weights = Array.from({ length: count }, () => 1)
  } else if (style === 'increasing') {
    weights = Array.from({ length: count }, (_, i) => i + 1)
  } else {
    const rand = mulberry32((seed || 42) + count * 31 + Math.round(safeGoal))
    weights = Array.from({ length: count }, () => 0.35 + rand() * 1.65)
  }

  const weightSum = weights.reduce((a, b) => a + b, 0)
  const raw = weights.map(w => Math.max(useWholeUnits ? 1 : 1, Math.floor((totalUnits * w) / weightSum)))
  let diff = totalUnits - raw.reduce((a, b) => a + b, 0)

  // Distribute rounding remainder cleanly
  let cursor = style === 'increasing' ? count - 1 : 0
  let guard = 0
  while (diff !== 0 && guard < count * 50) {
    if (diff > 0) {
      raw[cursor] += 1
      diff -= 1
    } else if (raw[cursor] > 1) {
      raw[cursor] -= 1
      diff += 1
    }
    cursor = style === 'increasing'
      ? (cursor - 1 + count) % count
      : (cursor + 1) % count
    guard++
  }

  return raw.map((val, i) => ({
    index: i,
    label: `${prefix} ${i + 1}`,
    amount: val / divisor,
    completed: completedSet.has(i),
  }))
}

export interface BudgetSummary {
  totalIncome: number
  totalPlanned: number
  totalActual: number
  remainingPlanned: number
  remainingActual: number
  byCategory: {
    category: string
    planned: number
    actual: number
    items: LineItem[]
  }[]
  splitBuckets: {
    needs: { targetPct: number; targetAmount: number; planned: number; actual: number }
    wants: { targetPct: number; targetAmount: number; planned: number; actual: number }
    savings: { targetPct: number; targetAmount: number; planned: number; actual: number }
  }
}

function classifyBucket(category: string): 'needs' | 'wants' | 'savings' {
  const c = category.toLowerCase()
  if (c.includes('sav') || c.includes('debt') || c.includes('sinking') || c.includes('emergency') || c.includes('invest')) {
    return 'savings'
  }
  if (c.includes('want') || c.includes('flex') || c.includes('fun') || c.includes('dining') || c.includes('personal') || c.includes('variable')) {
    return 'wants'
  }
  return 'needs'
}

export function computeBudgetSummary(state: PrintableEditorState): BudgetSummary {
  const totalIncome = Math.max(0, (Number(state.monthlyIncome) || 0) + (Number(state.otherIncome) || 0))
  const expenseItems = state.items.filter(item => item.category.toLowerCase() !== 'income')
  const incomeItems = state.items.filter(item => item.category.toLowerCase() === 'income')

  // If template includes Income rows directly in items (like spreadsheet), derive income if monthlyIncome is 0 or include cleanly
  const itemIncomePlanned = incomeItems.reduce((sum, i) => sum + (Number(i.planned) || 0), 0)
  const effectiveIncome = incomeItems.length > 0 && itemIncomePlanned > 0 ? itemIncomePlanned : totalIncome

  const totalPlanned = expenseItems.reduce((sum, item) => sum + (Number(item.planned) || 0), 0)
  const totalActual = expenseItems.reduce((sum, item) => sum + (Number(item.actual) || 0), 0)

  const categoryOrder: string[] = []
  const map = new Map<string, LineItem[]>()
  for (const item of state.items) {
    const cat = item.category.trim() || 'General'
    if (!map.has(cat)) {
      categoryOrder.push(cat)
      map.set(cat, [])
    }
    map.get(cat)!.push(item)
  }

  const byCategory = categoryOrder.map(category => {
    const items = map.get(category) || []
    return {
      category,
      planned: items.reduce((s, i) => s + (Number(i.planned) || 0), 0),
      actual: items.reduce((s, i) => s + (Number(i.actual) || 0), 0),
      items,
    }
  })

  const needsPct = state.splitMode === '50-30-20' ? 50 : Math.max(0, state.splitNeeds)
  const wantsPct = state.splitMode === '50-30-20' ? 30 : Math.max(0, state.splitWants)
  const savingsPct = state.splitMode === '50-30-20' ? 20 : Math.max(0, state.splitSavings)

  const buckets = {
    needs: { targetPct: needsPct, targetAmount: (effectiveIncome * needsPct) / 100, planned: 0, actual: 0 },
    wants: { targetPct: wantsPct, targetAmount: (effectiveIncome * wantsPct) / 100, planned: 0, actual: 0 },
    savings: { targetPct: savingsPct, targetAmount: (effectiveIncome * savingsPct) / 100, planned: 0, actual: 0 },
  }

  for (const item of expenseItems) {
    const b = classifyBucket(item.category)
    buckets[b].planned += Number(item.planned) || 0
    buckets[b].actual += Number(item.actual) || 0
  }

  return {
    totalIncome: effectiveIncome,
    totalPlanned,
    totalActual,
    remainingPlanned: effectiveIncome - totalPlanned,
    remainingActual: effectiveIncome - totalActual,
    byCategory,
    splitBuckets: buckets,
  }
}

export interface DebtSummary {
  orderedDebts: (DebtItem & { priority: number; remaining: number })[]
  totalStarting: number
  totalPaid: number
  totalRemaining: number
  totalMinimums: number
  monthlyBudget: number
  weightedApr: number
  estimatedMonths: number | null
  estimatedInterest: number | null
}

export function computeDebtSummary(
  debts: DebtItem[],
  extraPayment: number,
  strategy: DebtStrategy
): DebtSummary {
  const enriched = debts.map(d => {
    const balance = Math.max(0, Number(d.balance) || 0)
    const paid = Math.max(0, Math.min(balance, Number(d.paid) || 0))
    return {
      ...d,
      balance,
      paid,
      apr: Math.max(0, Number(d.apr) || 0),
      minimum: Math.max(0, Number(d.minimum) || 0),
      remaining: Math.max(0, balance - paid),
    }
  })

  const sorted = [...enriched].sort((a, b) => {
    if (strategy === 'snowball') {
      return a.remaining - b.remaining || b.apr - a.apr
    }
    return b.apr - a.apr || a.remaining - b.remaining
  })

  const orderedDebts = sorted.map((d, idx) => ({ ...d, priority: idx + 1 }))
  const totalStarting = enriched.reduce((s, d) => s + d.balance, 0)
  const totalPaid = enriched.reduce((s, d) => s + d.paid, 0)
  const totalRemaining = enriched.reduce((s, d) => s + d.remaining, 0)
  const totalMinimums = enriched.reduce((s, d) => s + d.minimum, 0)
  const safeExtra = Math.max(0, Number(extraPayment) || 0)
  const monthlyBudget = totalMinimums + safeExtra

  const weightedApr = totalRemaining > 0
    ? enriched.reduce((s, d) => s + d.remaining * d.apr, 0) / totalRemaining
    : 0

  // Simulate payoff schedule (up to 360 months)
  let estimatedMonths: number | null = 0
  let estimatedInterest: number | null = 0

  if (totalRemaining > 0) {
    const sim = orderedDebts.map(d => ({
      bal: d.remaining,
      rate: d.apr / 100 / 12,
      min: d.minimum,
    }))
    let months = 0
    let totalInt = 0
    while (months < 360) {
      const alive = sim.filter(s => s.bal > 0.01)
      if (alive.length === 0) break
      months++
      let pool = safeExtra
      // Accrue interest and pay minimums
      for (const item of sim) {
        if (item.bal <= 0.01) {
          pool += item.min // Snowball freed-up minimum
          continue
        }
        const interest = item.bal * item.rate
        totalInt += interest
        item.bal += interest
        const pay = Math.min(item.bal, item.min)
        item.bal -= pay
        if (item.bal <= 0.01) {
          pool += Math.max(0, item.min - pay)
          item.bal = 0
        }
      }
      // Apply extra pool in priority order
      for (const item of sim) {
        if (pool <= 0.01) break
        if (item.bal <= 0.01) continue
        const pay = Math.min(item.bal, pool)
        item.bal -= pay
        pool -= pay
      }
      const nextSum = sim.reduce((s, i) => s + i.bal, 0)
      if (months > 1 && nextSum > totalRemaining * 1.5 && monthlyBudget <= 0) {
        estimatedMonths = null
        estimatedInterest = null
        break
      }
    }
    const leftover = sim.reduce((s, i) => s + i.bal, 0)
    if (leftover > 1) {
      estimatedMonths = null
      estimatedInterest = null
    } else {
      estimatedMonths = months
      estimatedInterest = totalInt
    }
  }

  return {
    orderedDebts,
    totalStarting,
    totalPaid,
    totalRemaining,
    totalMinimums,
    monthlyBudget,
    weightedApr,
    estimatedMonths,
    estimatedInterest,
  }
}
