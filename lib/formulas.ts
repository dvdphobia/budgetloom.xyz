/** Planning math for in-browser tools. These are estimates, not advice. */

export function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100
}

export function parseAmount(value: string): number {
  const n = Number(value)
  if (!Number.isFinite(n) || n < 0) return 0
  return n
}

export function formatMoney(n: number, currency = 'USD'): string {
  if (!Number.isFinite(n)) return '—'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: currency === 'JPY' ? 0 : 2,
  }).format(n)
}

export function formatMonths(months: number, paidOff: boolean): string {
  if (!paidOff || !Number.isFinite(months)) return 'More than 50 years'
  const whole = Math.max(0, Math.round(months))
  const years = Math.floor(whole / 12)
  const rest = whole % 12
  const yearLabel = `${years} year${years === 1 ? '' : 's'}`
  const monthLabel = `${rest} month${rest === 1 ? '' : 's'}`
  if (years === 0) return monthLabel
  if (rest === 0) return yearLabel
  return `${yearLabel}, ${monthLabel}`
}

export type DebtInput = { name: string; balance: number; apr: number; minimum: number }

export type PayoffResult = {
  months: number
  interest: number
  totalPaid: number
  paidOff: boolean
}

const PAYOFF_CAP = 600

export function simulateDebts(
  debts: DebtInput[],
  extra: number,
  method: 'snowball' | 'avalanche',
): PayoffResult {
  const items = debts
    .filter(d => d.balance > 0)
    .map(d => ({
      balance: round2(d.balance),
      apr: Math.max(0, d.apr),
      minimum: round2(Math.max(0, d.minimum)),
    }))

  let months = 0
  let interest = 0
  let totalPaid = 0
  const extraPay = round2(Math.max(0, extra))

  while (items.some(d => d.balance > 0.004) && months < PAYOFF_CAP) {
    months += 1
    for (const d of items) {
      if (d.balance <= 0) continue
      const accrued = round2(d.balance * (d.apr / 100) / 12)
      d.balance = round2(d.balance + accrued)
      interest = round2(interest + accrued)
    }
    for (const d of items) {
      if (d.balance <= 0) continue
      const pay = Math.min(d.balance, d.minimum)
      d.balance = round2(d.balance - pay)
      totalPaid = round2(totalPaid + pay)
    }
    let left = extraPay
    const order = items
      .filter(d => d.balance > 0.004)
      .sort((a, b) => method === 'snowball'
        ? a.balance - b.balance || b.apr - a.apr
        : b.apr - a.apr || a.balance - b.balance)
    for (const d of order) {
      if (left <= 0) break
      const pay = Math.min(d.balance, left)
      d.balance = round2(d.balance - pay)
      left = round2(left - pay)
      totalPaid = round2(totalPaid + pay)
    }
  }

  const paidOff = items.every(d => d.balance <= 0.004)
  return { months, interest, totalPaid, paidOff }
}

export function simulateCardMinimum(
  balance: number,
  aprPercent: number,
  percent = 2,
  floor = 25,
): PayoffResult {
  let bal = round2(Math.max(0, balance))
  let interest = 0
  let totalPaid = 0
  let months = 0
  const rate = Math.max(0, aprPercent) / 100 / 12

  while (bal > 0.004 && months < PAYOFF_CAP) {
    const accrued = round2(bal * rate)
    const due = round2(Math.max(floor, bal * (percent / 100)))
    if (due <= accrued && bal > floor) {
      return { months, interest, totalPaid, paidOff: false }
    }
    const payment = Math.min(round2(bal + accrued), due)
    bal = round2(bal + accrued - payment)
    interest = round2(interest + accrued)
    totalPaid = round2(totalPaid + payment)
    months += 1
  }

  return { months, interest, totalPaid, paidOff: bal <= 0.004 }
}

export type GrowthRow = { year: number; balance: number; contributed: number; growth: number }

/** Monthly compounding, deposit at the end of each month. */
export function compoundGrowth(
  principal: number,
  monthly: number,
  annualPercent: number,
  years: number,
): GrowthRow[] {
  const safeYears = Math.min(50, Math.max(0, Math.floor(years)))
  const r = Math.max(0, annualPercent) / 100 / 12
  let balance = Math.max(0, principal)
  let contributed = balance
  const deposit = Math.max(0, monthly)
  const rows: GrowthRow[] = []
  for (let year = 1; year <= safeYears; year += 1) {
    for (let month = 0; month < 12; month += 1) {
      balance = balance * (1 + r) + deposit
      contributed += deposit
    }
    rows.push({
      year,
      balance: round2(balance),
      contributed: round2(contributed),
      growth: round2(balance - contributed),
    })
  }
  return rows
}

export const LETTER_POINTS: Record<string, number> = {
  'A+': 4, A: 4, 'A-': 3.7,
  'B+': 3.3, B: 3, 'B-': 2.7,
  'C+': 2.3, C: 2, 'C-': 1.7,
  'D+': 1.3, D: 1, 'D-': 0.7,
  F: 0,
}

export function courseGpa(courses: { credits: number; points: number }[], priorGpa: number, priorCredits: number) {
  const earned = courses.reduce((sum, course) => sum + Math.max(0, course.credits) * course.points, 0)
  const credits = courses.reduce((sum, course) => sum + Math.max(0, course.credits), 0)
  const priorPoints = Math.max(0, priorGpa) * Math.max(0, priorCredits)
  const totalCredits = credits + Math.max(0, priorCredits)
  return {
    termGpa: credits > 0 ? earned / credits : 0,
    cumulativeGpa: totalCredits > 0 ? (earned + priorPoints) / totalCredits : 0,
    credits,
    totalCredits,
  }
}

export function examScoreNeeded(current: number, finalWeightPercent: number, desired: number): number | null {
  const weight = finalWeightPercent / 100
  if (!(weight > 0 && weight <= 1)) return null
  return (desired - current * (1 - weight)) / weight
}

export function projectedGrade(current: number, finalWeightPercent: number, examScore: number): number | null {
  const weight = finalWeightPercent / 100
  if (!(weight > 0 && weight <= 1)) return null
  return current * (1 - weight) + examScore * weight
}

export function percentOf(percent: number, base: number): number {
  return base * percent / 100
}

export function whatPercent(part: number, whole: number): number | null {
  if (whole === 0) return null
  return part / whole * 100
}

export function percentChange(from: number, to: number): number | null {
  if (from === 0) return null
  return (to - from) / from * 100
}

export function splitEven(subtotal: number, taxPercent: number, tipPercent: number, people: number) {
  const tax = subtotal * taxPercent / 100
  const tip = subtotal * tipPercent / 100
  const total = subtotal + tax + tip
  const count = Math.max(1, Math.floor(people))
  return { tax, tip, total, each: total / count, count }
}

export type Roommate = { id: string; name: string }
export type SharedExpense = { amount: number; payerId: string; splitIds: string[] }

export function settleRoommates(people: Roommate[], expenses: SharedExpense[]) {
  const net = new Map(people.map(person => [person.id, 0]))
  for (const expense of expenses) {
    const sharers = expense.splitIds.filter(id => net.has(id))
    if (!sharers.length || expense.amount <= 0 || !net.has(expense.payerId)) continue
    const share = expense.amount / sharers.length
    net.set(expense.payerId, (net.get(expense.payerId) || 0) + expense.amount)
    for (const id of sharers) net.set(id, (net.get(id) || 0) - share)
  }

  const creditors = [...net.entries()]
    .filter(([, value]) => value > 0.009)
    .map(([id, value]) => ({ id, value }))
    .sort((a, b) => b.value - a.value)
  const debtors = [...net.entries()]
    .filter(([, value]) => value < -0.009)
    .map(([id, value]) => ({ id, value: -value }))
    .sort((a, b) => b.value - a.value)

  const transfers: { fromId: string; toId: string; amount: number }[] = []
  let i = 0
  let j = 0
  while (i < debtors.length && j < creditors.length) {
    const amount = Math.min(debtors[i].value, creditors[j].value)
    transfers.push({ fromId: debtors[i].id, toId: creditors[j].id, amount: round2(amount) })
    debtors[i].value = round2(debtors[i].value - amount)
    creditors[j].value = round2(creditors[j].value - amount)
    if (debtors[i].value <= 0.009) i += 1
    if (creditors[j].value <= 0.009) j += 1
  }

  return {
    nets: people.map(person => ({ id: person.id, name: person.name, net: round2(net.get(person.id) || 0) })),
    transfers: transfers.map(transfer => ({
      ...transfer,
      from: people.find(person => person.id === transfer.fromId)?.name || 'Someone',
      to: people.find(person => person.id === transfer.toId)?.name || 'Someone',
    })),
  }
}

export function payFromHourly(hourly: number, hoursPerWeek: number, weeksPerYear: number) {
  const annual = hourly * hoursPerWeek * weeksPerYear
  return { annual, monthly: annual / 12, weekly: hourly * hoursPerWeek }
}

export function hourlyFromSalary(annual: number, hoursPerWeek: number, weeksPerYear: number) {
  const hours = hoursPerWeek * weeksPerYear
  return hours > 0 ? annual / hours : 0
}

export function subscriptionMonthly(cost: number, every: 'week' | 'month' | 'year'): number {
  if (every === 'week') return cost * 52 / 12
  if (every === 'year') return cost / 12
  return cost
}

/** Units of each currency per 1 USD. Static planning snapshot, not a market quote. */
export const CURRENCY_RATES: { code: string; name: string; perUsd: number }[] = [
  { code: 'USD', name: 'US dollar', perUsd: 1 },
  { code: 'EUR', name: 'Euro', perUsd: 0.92 },
  { code: 'GBP', name: 'British pound', perUsd: 0.79 },
  { code: 'CAD', name: 'Canadian dollar', perUsd: 1.4 },
  { code: 'AUD', name: 'Australian dollar', perUsd: 1.54 },
  { code: 'INR', name: 'Indian rupee', perUsd: 85 },
  { code: 'MXN', name: 'Mexican peso', perUsd: 20 },
  { code: 'JPY', name: 'Japanese yen', perUsd: 150 },
  { code: 'CNY', name: 'Chinese yuan', perUsd: 7.2 },
  { code: 'BRL', name: 'Brazilian real', perUsd: 5.6 },
]

export const CURRENCY_RATE_NOTE = 'Static planning rates bundled with this page. They are not live quotes and are not for sending money.'

export function convertCurrency(amount: number, fromCode: string, toCode: string): number | null {
  const from = CURRENCY_RATES.find(rate => rate.code === fromCode)
  const to = CURRENCY_RATES.find(rate => rate.code === toCode)
  if (!from || !to || from.perUsd === 0) return null
  return amount / from.perUsd * to.perUsd
}

export type CitationInput = {
  kind: 'website' | 'book' | 'article'
  last: string
  first: string
  title: string
  container: string
  year: string
  date: string
  url: string
  volume: string
  issue: string
  pages: string
}

function clean(value: string): string {
  return value.trim().replace(/\s+/g, ' ')
}

export function formatApa(input: CitationInput): string {
  const last = clean(input.last)
  const first = clean(input.first)
  const author = last && first ? `${last}, ${first.charAt(0)}.` : last
  const year = clean(input.year) || 'n.d.'
  const title = clean(input.title) || 'Untitled'
  const container = clean(input.container)
  const url = clean(input.url)
  const volume = clean(input.volume)
  const issue = clean(input.issue)
  const pages = clean(input.pages)

  if (input.kind === 'book') {
    return [author, `(${year}).`, `${title}.`, container ? `${container}.` : '', url]
      .filter(Boolean).join(' ').replace(/\s+\./g, '.').replace(/\s{2,}/g, ' ')
  }
  if (input.kind === 'article') {
    const vol = volume ? `${volume}${issue ? `(${issue})` : ''}` : ''
    const tail = [vol, pages].filter(Boolean).join(', ')
    return [author, `(${year}).`, `${title}.`, container ? `${container}${tail ? ',' : '.'}` : '', tail ? `${tail}.` : '', url]
      .filter(Boolean).join(' ').replace(/\s+\./g, '.').replace(/\s{2,}/g, ' ')
  }
  const when = clean(input.date) ? `${year}, ${clean(input.date)}` : year
  return [author, `(${when}).`, `${title}.`, container ? `${container}.` : '', url]
    .filter(Boolean).join(' ').replace(/\s+\./g, '.').replace(/\s{2,}/g, ' ')
}

export function formatMla(input: CitationInput): string {
  const last = clean(input.last)
  const first = clean(input.first)
  const author = last && first ? `${last}, ${first}.` : last ? `${last}.` : ''
  const title = clean(input.title) || 'Untitled'
  const container = clean(input.container)
  const year = clean(input.year)
  const date = clean(input.date) || year
  const url = clean(input.url)
  const volume = clean(input.volume)
  const issue = clean(input.issue)
  const pages = clean(input.pages)

  if (input.kind === 'book') {
    return [author, `${title}.`, container ? `${container},` : '', year ? `${year}.` : '', url]
      .filter(Boolean).join(' ').replace(/\s+\./g, '.').replace(/\s{2,}/g, ' ')
  }
  if (input.kind === 'article') {
    const vol = [volume ? `vol. ${volume}` : '', issue ? `no. ${issue}` : '', year, pages].filter(Boolean).join(', ')
    return [author, `"${title}."`, container ? `${container},` : '', vol ? `${vol}.` : '', url]
      .filter(Boolean).join(' ').replace(/\s+\./g, '.').replace(/\s{2,}/g, ' ')
  }
  return [author, `"${title}."`, container ? `${container},` : '', date ? `${date},` : '', url]
    .filter(Boolean).join(' ').replace(/\s+,/g, ',').replace(/\s{2,}/g, ' ').replace(/,\s*$/g, '')
}

export function countText(text: string) {
  const trimmed = text.trim()
  const words = trimmed ? trimmed.split(/\s+/).length : 0
  const characters = text.length
  const charactersNoSpaces = text.replace(/\s/g, '').length
  const sentences = trimmed ? trimmed.split(/[.!?]+/).filter(part => part.trim()).length : 0
  const paragraphs = text.split(/\n+/).filter(part => part.trim()).length
  return {
    words,
    characters,
    charactersNoSpaces,
    sentences,
    paragraphs,
    readingMinutes: words === 0 ? 0 : Math.max(1, Math.ceil(words / 200)),
    speakingMinutes: words === 0 ? 0 : Math.max(1, Math.ceil(words / 130)),
  }
}
