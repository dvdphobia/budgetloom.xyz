import type { Post } from './types'
import { toolsInCategory } from '@/lib/tools'
import howToMakeAMonthlyBudget from './how-to-make-a-monthly-budget'
import budgetCategoriesAndPercentages from './budget-categories-and-percentages'
import fiftyThirtyTwentyExamples from './50-30-20-budget-rule-examples'
import howToBudgetWithIrregularIncome from './how-to-budget-with-irregular-income'
import biweeklyBudgetingForBeginners from './biweekly-budgeting-for-beginners'
import monthlyBudgetChecklist from './monthly-budget-checklist'
import cashEnvelopeCategories from './cash-envelope-categories'
import thirtyDayMoneySavingChallenge from './30-day-money-saving-challenge'
import budgetMealPlanForOne from './budget-meal-plan-for-one'
import howToBuildABudgetWhenBroke from './how-to-build-a-budget-when-broke'
import howToSave1000EmergencyFund from './how-to-save-1000-emergency-fund'
import frugalGroceryShoppingTips from './frugal-grocery-shopping-tips'
import noSpendMonthGuide from './no-spend-month-guide'
import howToPayOffDebtFast from './how-to-pay-off-debt-fast'
import cheapDateIdeas from './cheap-date-ideas'
import howToStopImpulseBuying from './how-to-stop-impulse-buying'
import budgetPrintablesHowToUse from './budget-printables-how-to-use'
import saveMoneyOnUtilities from './save-money-on-utilities'
import freeFunThingsToDo from './free-fun-things-to-do'
import howToBudgetOnAStudentIncome from './how-to-budget-on-a-student-income'
import howToPayOffStudentLoansFaster from './how-to-pay-off-student-loans-faster'
import howToSplitRentWithRoommates from './how-to-split-rent-with-roommates'
import howToRaiseYourGpa from './how-to-raise-your-gpa'
import whatGradeDoINeedOnMyFinal from './what-grade-do-i-need-on-my-final'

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
  withReadTime(howToMakeAMonthlyBudget),
  withReadTime(budgetCategoriesAndPercentages),
  withReadTime(fiftyThirtyTwentyExamples),
  withReadTime(howToBudgetWithIrregularIncome),
  withReadTime(biweeklyBudgetingForBeginners),
  withReadTime(monthlyBudgetChecklist),
  withReadTime(cashEnvelopeCategories),
  withReadTime(thirtyDayMoneySavingChallenge),
  withReadTime(budgetMealPlanForOne),
  withReadTime(howToBuildABudgetWhenBroke),
  withReadTime(howToSave1000EmergencyFund),
  withReadTime(frugalGroceryShoppingTips),
  withReadTime(noSpendMonthGuide),
  withReadTime(howToPayOffDebtFast),
  withReadTime(cheapDateIdeas),
  withReadTime(howToStopImpulseBuying),
  withReadTime(budgetPrintablesHowToUse),
  withReadTime(saveMoneyOnUtilities),
  withReadTime(freeFunThingsToDo),
  withReadTime(howToBudgetOnAStudentIncome),
  withReadTime(howToPayOffStudentLoansFaster),
  withReadTime(howToSplitRentWithRoommates),
  withReadTime(howToRaiseYourGpa),
  withReadTime(whatGradeDoINeedOnMyFinal),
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
    templates: ['Budgeting', 'Savings', 'Saving'],
  }
  const cats = map[categorySlug] || []
  const seen = new Set(byTool.map(p => p.slug))
  const byCat = posts.filter(p => !seen.has(p.slug) && cats.includes(p.category))
  return [...byTool, ...byCat].slice(0, limit)
}
