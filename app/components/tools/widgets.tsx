import dynamic from 'next/dynamic'
import type { ComponentType } from 'react'

export const toolWidgets: Record<string, ComponentType> = {
  '50-30-20-budget': dynamic(() => import('./BudgetCalculators').then(module => ({ default: module.FiftyThirtyTwenty }))),
  'rent-affordability': dynamic(() => import('./BudgetCalculators').then(module => ({ default: module.RentAffordability }))),
  'subscription-tracker': dynamic(() => import('./BudgetCalculators').then(module => ({ default: module.SubscriptionTracker }))),
  'student-loan-payoff': dynamic(() => import('./DebtCalculators').then(module => ({ default: module.StudentLoanPayoff }))),
  'credit-card-payoff': dynamic(() => import('./DebtCalculators').then(module => ({ default: module.CreditCardPayoff }))),
  'debt-snowball-avalanche': dynamic(() => import('./DebtCalculators').then(module => ({ default: module.DebtSnowballAvalanche }))),
  'compound-interest': dynamic(() => import('./SavingsSchoolStudy').then(module => ({ default: module.CompoundInterest }))),
  'emergency-fund': dynamic(() => import('./SavingsSchoolStudy').then(module => ({ default: module.EmergencyFund }))),
  'gpa-calculator': dynamic(() => import('./SavingsSchoolStudy').then(module => ({ default: module.GpaCalculator }))),
  'final-grade-calculator': dynamic(() => import('./SavingsSchoolStudy').then(module => ({ default: module.FinalGradeCalculator }))),
  'citation-helper': dynamic(() => import('./SavingsSchoolStudy').then(module => ({ default: module.CitationHelper }))),
  'pomodoro-timer': dynamic(() => import('./SavingsSchoolStudy').then(module => ({ default: module.PomodoroTimer }))),
  'word-counter': dynamic(() => import('./SavingsSchoolStudy').then(module => ({ default: module.WordCounter }))),
  'split-the-bill': dynamic(() => import('./EverydayCalculators').then(module => ({ default: module.SplitTheBill }))),
  'tip-calculator': dynamic(() => import('./EverydayCalculators').then(module => ({ default: module.TipCalculator }))),
  'hourly-to-salary': dynamic(() => import('./EverydayCalculators').then(module => ({ default: module.HourlyToSalary }))),
  'currency-converter': dynamic(() => import('./EverydayCalculators').then(module => ({ default: module.CurrencyConverter }))),
  'percentage-calculator': dynamic(() => import('./EverydayCalculators').then(module => ({ default: module.PercentageCalculator }))),
  'discount-calculator': dynamic(() => import('./EverydayCalculators').then(module => ({ default: module.DiscountCalculator }))),
}
