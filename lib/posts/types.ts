export interface Post {
  slug: string
  title: string
  description: string
  date: string
  updated?: string
  seoTitle?: string
  keyword?: string
  intent?: string
  category: string
  readTime: string
  tools?: string[]
  affiliate?: 'budgetPlannerNotebook' | 'cashEnvelopes' | 'mealPrepContainers'
  content: string
}
