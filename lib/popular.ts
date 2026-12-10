import type { ToolCategorySlug } from './tools'

export const popularThisWeek = {
  updated: '2026-12-10',
  label: 'Curated weekly',
  tools: [
    'gpa-calculator',
    'student-loan-payoff',
    'split-the-bill',
    '50-30-20-budget',
    'final-grade-calculator',
    'rent-affordability',
  ],
}

export const newTools = [
  'budget-template',
  'monthly-budget-worksheet',
  'budget-spreadsheet',
  'printable-budget-starter',
]

export const featuredGuides = [
  'how-to-budget-on-a-student-income',
  'how-to-pay-off-student-loans-faster',
  'how-to-split-rent-with-roommates',
  'how-to-raise-your-gpa',
  'what-grade-do-i-need-on-my-final',
]

export const mostUsedTools: string[] = [
  'gpa-calculator',
  'final-grade-calculator',
  '50-30-20-budget',
  'monthly-budget',
  'student-loan-payoff',
  'split-the-bill',
  'rent-affordability',
  'savings-goal-calculator',
  'pomodoro-timer',
  'word-counter',
  'citation-helper',
  'budget-template',
  'credit-card-payoff',
  'debt-snowball-avalanche',
  'emergency-fund',
  'compound-interest',
  'subscription-tracker',
  'hourly-to-salary',
  'budget-spreadsheet',
  'printable-budget-starter',
]

export const commonTasks: { label: string; href: string }[] = [
  { label: 'Calculate GPA', href: '/tools/gpa-calculator' },
  { label: 'Final exam score', href: '/tools/final-grade-calculator' },
  { label: 'Split rent & bills', href: '/tools/split-the-bill' },
  { label: '50/30/20 budget', href: '/tools/50-30-20-budget' },
  { label: 'Student loan payoff', href: '/tools/student-loan-payoff' },
  { label: 'Savings goal', href: '/tools/savings-goal-calculator' },
  { label: 'Pomodoro timer', href: '/tools/pomodoro-timer' },
  { label: 'Word counter', href: '/tools/word-counter' },
  { label: 'APA / MLA citation', href: '/tools/citation-helper' },
  { label: 'Monthly budget sheet', href: '/free-budget-template' },
  { label: '30-day savings sprint', href: '/tools/savings-challenge-generator' },
  { label: 'Rent affordability', href: '/tools/rent-affordability' },
]

export const quickStartChips: { label: string; href: string; category: ToolCategorySlug }[] = [
  { label: 'Budget', href: '#cat-budget', category: 'budget' },
  { label: 'Save', href: '#cat-savings', category: 'savings' },
  { label: 'Loans', href: '#cat-debt', category: 'debt' },
  { label: 'Grades / GPA', href: '#cat-school', category: 'school' },
  { label: 'Study', href: '#cat-study', category: 'study' },
  { label: 'Split bills', href: '#cat-everyday', category: 'everyday' },
  { label: 'Printables', href: '#cat-printables', category: 'printables' },
  { label: 'Templates', href: '#cat-templates', category: 'templates' },
]

export const featuredByCategory: Record<ToolCategorySlug, string[]> = {
  budget: ['50-30-20-budget', 'monthly-budget', 'rent-affordability'],
  savings: ['savings-goal-calculator', 'compound-interest', 'emergency-fund'],
  debt: ['student-loan-payoff', 'debt-snowball-avalanche', 'credit-card-payoff'],
  school: ['gpa-calculator', 'final-grade-calculator', 'citation-helper'],
  study: ['pomodoro-timer', 'word-counter'],
  everyday: ['split-the-bill', 'tip-calculator', 'hourly-to-salary'],
  printables: ['printable-budget-starter', 'printable-savings-challenge', 'printable-meal-planner'],
  templates: ['budget-template', 'monthly-budget-worksheet', 'budget-spreadsheet'],
}
