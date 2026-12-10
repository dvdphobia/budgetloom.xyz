export type PrintableTemplateId =
  | 'budget-starter-bundle'
  | '30-day-savings-challenge'
  | 'meal-planner-budget-kit'
  | 'debt-payoff-planner'
  | 'free-budget-template'
  | 'monthly-budget-worksheet'
  | 'free-budget-spreadsheet'

export type PrintableTemplateKind =
  | 'budget'
  | 'savings-challenge'
  | 'meal-planner'
  | 'debt-payoff'
  | 'spreadsheet'

export type PaperSize = 'letter' | 'a4'
export type PaperOrientation = 'portrait' | 'landscape'
export type InkMode = 'light' | 'ink-saver' | 'dark'
export type FontChoice = 'sans' | 'serif' | 'mono' | 'rounded'
export type ThemeId = 'sage' | 'minimal' | 'pastel' | 'ocean' | 'terracotta' | 'berry' | 'bold-slate'
export type PngPreset = 'sheet' | 'phone-wallpaper' | 'social-square'

export interface ThemePalette {
  id: ThemeId
  name: string
  accent: string
  accentSoft: string
  accentDark: string
  surface: string
  pageBg: string
  border: string
  text: string
  muted: string
}

export interface LineItem {
  id: string
  label: string
  category: string
  planned: number
  actual: number
  dueDate?: string
  checked?: boolean
  notes?: string
}

export interface DebtItem {
  id: string
  name: string
  balance: number
  apr: number
  minimum: number
  paid: number
  dueDate?: string
}

export interface MealDay {
  day: string
  breakfast: string
  lunch: string
  dinner: string
  snacks?: string
}

export interface ChallengeTile {
  index: number
  label: string
  amount: number
  completed: boolean
}

export type ChallengeUnit = 'days' | 'weeks'
export type ChallengeIncrementStyle = 'fixed' | 'increasing' | 'random'
export type DebtStrategy = 'snowball' | 'avalanche'
export type BudgetSplitMode = '50-30-20' | 'custom'

export interface PrintableSections {
  showMeta: boolean
  showSummary: boolean
  showProgress: boolean
  showNotes: boolean
  showBlankRows: boolean
  showFooter: boolean
  // Template-specific section toggles
  showSplitGuide: boolean
  showMilestones: boolean
  showMealGrid: boolean
  showGroceryList: boolean
  showPantryNotes: boolean
}

export interface PrintableEditorState {
  version: 1
  templateId: PrintableTemplateId
  // Content metadata
  title: string
  subtitle: string
  ownerName: string
  month: string
  year: number
  startDate: string
  currency: string
  extraBlankRows: number
  notesHeading: string
  notesText: string

  // Style
  themeId: ThemeId
  accentColor: string
  useCustomAccent: boolean
  font: FontChoice
  inkMode: InkMode
  paperSize: PaperSize
  orientation: PaperOrientation
  sections: PrintableSections

  // Budget & Spreadsheet specific
  monthlyIncome: number
  otherIncome: number
  splitMode: BudgetSplitMode
  splitNeeds: number
  splitWants: number
  splitSavings: number
  items: LineItem[]

  // Savings challenge specific
  challengeGoal: number
  challengeLength: number
  challengeUnit: ChallengeUnit
  challengeStyle: ChallengeIncrementStyle
  challengeSeed: number
  completedTileIndices: number[]

  // Debt payoff specific
  debts: DebtItem[]
  extraDebtPayment: number
  debtStrategy: DebtStrategy
  completedMilestones: number[]

  // Meal planner specific
  groceryBudget: number
  meals: MealDay[]
  pantryItems: string[]
}

export interface StarterPreset {
  id: string
  name: string
  description: string
  patch: Partial<PrintableEditorState>
}

export interface PrintableTemplateMeta {
  id: PrintableTemplateId
  kind: PrintableTemplateKind
  route: string
  toolSlug: string
  name: string
  shortName: string
  eyebrow: string
  badge: string
  seoTitle: string
  description: string
  summary: string
  category: 'printables'
  supportsWallpaperPng: boolean
  supportsCsv: boolean
  defaultState: PrintableEditorState
  presets: StarterPreset[]
  howTo: { heading: string; body: string }[]
  faqs: { q: string; a: string }[]
  related: string[]
}
