import type { Post } from './types'
import { toolsInCategory } from '@/lib/tools'
import p0 from './how-to-make-a-monthly-budget'
import p1 from './budget-categories-and-percentages'
import p2 from './50-30-20-budget-rule-examples'
import p3 from './how-to-budget-with-irregular-income'
import p4 from './biweekly-budgeting-for-beginners'
import p5 from './monthly-budget-checklist'
import p6 from './best-budget-planners-for-beginners'
import p7 from './cash-envelope-categories'
import p8 from './30-day-money-saving-challenge'
import p9 from './budget-meal-plan-for-one'
import p10 from './how-to-build-a-budget-when-broke'
import p11 from './no-spend-weekend-ideas'
import p12 from './how-to-save-1000-emergency-fund'
import p13 from './frugal-grocery-shopping-tips'
import p14 from './no-spend-month-guide'
import p15 from './how-to-pay-off-debt-fast'
import p16 from './cheap-date-ideas'
import p17 from './how-to-stop-impulse-buying'
import p18 from './budget-printables-how-to-use'
import p19 from './save-money-on-utilities'
import p20 from './low-income-budget-tips'
import p21 from './free-fun-things-to-do'
import p22 from './modern-home-office-setup-on-a-budget'
import p23 from './how-to-build-a-bare-bones-budget-for-essential-expenses'
import p24 from './weekly-budget-check-in-a-ten-minute-routine'
import p25 from './how-to-budget-when-bills-are-due-before-payday'
import p26 from './how-to-budget-for-bills-that-arrive-every-three-months'
import p27 from './how-to-create-a-budget-buffer-without-hiding-expenses'

export type { Post } from './types'

export function computeReadTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length
  return `${Math.max(3, Math.ceil(words / 220))} min`
}

function withReadTime(post: Post): Post {
  return {
    ...post,
    readTime: post.readTime || computeReadTime(post.content),
  }
}

export const posts: Post[] = [
  withReadTime(p0),
  withReadTime(p1),
  withReadTime(p2),
  withReadTime(p3),
  withReadTime(p4),
  withReadTime(p5),
  withReadTime(p6),
  withReadTime(p7),
  withReadTime(p8),
  withReadTime(p9),
  withReadTime(p10),
  withReadTime(p11),
  withReadTime(p12),
  withReadTime(p13),
  withReadTime(p14),
  withReadTime(p15),
  withReadTime(p16),
  withReadTime(p17),
  withReadTime(p18),
  withReadTime(p19),
  withReadTime(p20),
  withReadTime(p21),
  withReadTime(p22),
  withReadTime(p23),
  withReadTime(p24),
  withReadTime(p25),
  withReadTime(p26),
  withReadTime(p27),
]

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find(p => p.slug === slug)
}

export function getPostsForTool(toolSlug: string, limit = 3): Post[] {
  return posts.filter(p => p.tools?.includes(toolSlug)).slice(0, limit)
}

export function getPostsForCategory(categorySlug: string, limit = 3): Post[] {
  const toolSlugs = new Set(toolsInCategory(categorySlug).map(t => t.slug))
  const byTool = posts.filter(p => p.tools?.some(t => toolSlugs.has(t)))
  if (byTool.length >= limit) return byTool.slice(0, limit)
  const map: Record<string, string[]> = {
    budget: ['Budgeting'],
    debt: ['Debt', 'Budgeting'],
    savings: ['Savings', 'Saving'],
    school: ['School', 'Budgeting'],
    everyday: ['Food', 'Lifestyle', 'Campus life', 'Budgeting'],
    study: ['School', 'Lifestyle', 'Campus life'],
    printables: ['Budgeting', 'Savings', 'Saving', 'Food'],
  }
  const cats = map[categorySlug] || []
  const seen = new Set(byTool.map(p => p.slug))
  const byCat = posts.filter(p => !seen.has(p.slug) && cats.includes(p.category))
  return [...byTool, ...byCat].slice(0, limit)
}
