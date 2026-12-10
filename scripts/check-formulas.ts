import {
  LETTER_POINTS, compoundGrowth, convertCurrency, courseGpa, examScoreNeeded, formatApa, formatMla,
  percentChange, percentOf, settleRoommates, simulateCardMinimum,
  simulateDebts, splitEven, subscriptionMonthly, whatPercent,
} from '../lib/formulas'
import { builtTools, tools } from '../lib/tools'
import { toolWidgets } from '../app/components/tools/widgets'

function assert(condition: unknown, message: string) {
  if (!condition) throw new Error(message)
}

const loan = simulateDebts([{ name: 'loan', balance: 10000, apr: 5, minimum: 200 }], 0, 'avalanche')
assert(loan.paidOff, 'loan should pay off')
assert(loan.months > 50 && loan.months < 60, `loan months ${loan.months}`)
assert(loan.interest > 1000 && loan.interest < 1400, `loan interest ${loan.interest}`)

const stuck = simulateDebts([{ name: 'card', balance: 1000, apr: 24, minimum: 10 }], 0, 'avalanche')
assert(!stuck.paidOff, 'payment below interest should not pay off')

const zero = simulateDebts([
  { name: 'small', balance: 100, apr: 0, minimum: 50 },
  { name: 'big', balance: 1000, apr: 0, minimum: 50 },
], 0, 'snowball')
assert(zero.paidOff && zero.months === 20 && zero.interest === 0, `zero-interest payoff ${zero.months}`)

const sample = [
  { name: 'store', balance: 400, apr: 6, minimum: 25 },
  { name: 'card', balance: 2200, apr: 22, minimum: 55 },
  { name: 'loan', balance: 6000, apr: 5.5, minimum: 70 },
]
const snow = simulateDebts(sample, 80, 'snowball')
const ava = simulateDebts(sample, 80, 'avalanche')
assert(snow.paidOff && ava.paidOff, 'sample debts should pay off')
assert(ava.interest < snow.interest, `avalanche interest ${ava.interest} vs snowball ${snow.interest}`)

const minimum = simulateCardMinimum(1200, 19.99)
const fixed = simulateDebts([{ name: 'card', balance: 1200, apr: 19.99, minimum: 60 }], 0, 'avalanche')
assert(fixed.paidOff && minimum.paidOff && minimum.interest > fixed.interest, 'minimum should cost more interest')

const growth = compoundGrowth(1000, 100, 6, 1)
assert(growth.length === 1, 'one year')
assert(Math.abs(growth[0].balance - 2295.23) < 0.2, `compound balance ${growth[0].balance}`)
assert(growth[0].contributed === 2200, `contributed ${growth[0].contributed}`)

const gpa = courseGpa([{ credits: 3, points: 4 }, { credits: 3, points: 3 }], 0, 0)
assert(Math.abs(gpa.termGpa - 3.5) < 0.001, `gpa ${gpa.termGpa}`)

const needed = examScoreNeeded(86, 25, 90)
assert(needed !== null && Math.abs(needed - 102) < 0.01, `needed ${needed}`)
const secured = examScoreNeeded(95, 20, 70)
assert(secured !== null && secured < 0, `already secured ${secured}`)

assert(percentOf(15, 80) === 12, 'percent of')
assert(whatPercent(12, 80) === 15, 'what percent')
assert(percentChange(80, 100) === 25, 'percent change')
assert(percentChange(0, 10) === null, 'percent change from zero')

const tip = splitEven(42, 8, 18, 2)
assert(Math.abs(tip.tip - 7.56) < 0.001, 'tip')
assert(Math.abs(tip.each - (42 + tip.tax + tip.tip) / 2) < 0.001, 'split')

const room = settleRoommates(
  [{ id: 'alex', name: 'Alex' }, { id: 'jordan', name: 'Jordan' }],
  [
    { amount: 86, payerId: 'alex', splitIds: ['alex', 'jordan'] },
    { amount: 40, payerId: 'jordan', splitIds: ['alex', 'jordan'] },
  ],
)
assert(room.transfers.length === 1 && room.transfers[0].amount === 23, `transfer ${room.transfers[0]?.amount}`)

assert(Math.abs(subscriptionMonthly(60, 'year') - 5) < 0.001, 'yearly sub')
assert(convertCurrency(100, 'USD', 'EUR') === 92, 'currency')

const cite = { kind: 'website' as const, last: 'Lee', first: 'Jordan', title: 'Budgeting', container: 'BudgetLoom', year: '2026', date: '12 Oct. 2026', url: 'https://budgetloom.xyz', volume: '', issue: '', pages: '' }
assert(formatApa(cite).includes('Lee, J.'), formatApa(cite))
assert(formatMla(cite).includes('Lee, Jordan'), formatMla(cite))

assert(Object.keys(LETTER_POINTS).length >= 12, 'grade scale')

const slugs = new Set<string>()
const hrefs = new Set<string>()
for (const tool of tools) {
  assert(!slugs.has(tool.slug), `duplicate slug ${tool.slug}`)
  assert(!hrefs.has(tool.href), `duplicate href ${tool.href}`)
  slugs.add(tool.slug)
  hrefs.add(tool.href)
  for (const related of tool.related) assert(slugs.has(related) || tools.some(item => item.slug === related), `missing related ${related} from ${tool.slug}`)
  if (tool.builtHere) {
    assert(tool.href === `/tools/${tool.slug}`, `href mismatch ${tool.slug}`)
    assert(tool.faqs.length >= 2 && tool.howTo.length >= 2, `thin copy ${tool.slug}`)
    assert(toolWidgets[tool.slug], `missing widget ${tool.slug}`)
  }
}
assert(builtTools.length === Object.keys(toolWidgets).length, 'widget count')

console.log(`ok tools=${tools.length} built=${builtTools.length} avalancheInterest=${ava.interest} snowballInterest=${snow.interest}`)
