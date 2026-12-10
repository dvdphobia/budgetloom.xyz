export type ToolCategorySlug =
  | 'budget'
  | 'savings'
  | 'debt'
  | 'school'
  | 'study'
  | 'everyday'
  | 'printables'
  | 'templates'

export type ToolKind = 'calculator' | 'printable' | 'worksheet' | 'timer' | 'text'

export type ToolFaq = { q: string; a: string }

export type ToolDefinition = {
  slug: string
  href: string
  title: string
  seoTitle: string
  description: string
  summary: string
  category: ToolCategorySlug
  kind: ToolKind
  keywords: string[]
  /** Rendered by the shared /tools/[slug] template. Existing URLs stay on their own pages. */
  builtHere: boolean
  howTo: { heading: string; body: string }[]
  faqs: ToolFaq[]
  related: string[]
  applicationCategory: string
}

export const toolCategories: { slug: ToolCategorySlug; name: string; description: string }[] = [
  { slug: 'budget', name: 'Money & Budget', description: 'Plan take-home pay, rent, and the subscriptions that quietly add up.' },
  { slug: 'savings', name: 'Saving', description: 'Set a savings goal, test compound growth, and size an emergency fund.' },
  { slug: 'debt', name: 'Loans & Debt', description: 'Estimate student loan, credit card, snowball, and avalanche payoff timelines.' },
  { slug: 'school', name: 'Grades & GPA', description: 'GPA, the final exam score you still need, and a basic APA or MLA citation.' },
  { slug: 'study', name: 'Study', description: 'A pomodoro timer and a word counter for assignments. Both stay on your device.' },
  { slug: 'everyday', name: 'Bills & Roommates', description: 'Split roommate bills, calculate tips, check hourly pay, and run quick everyday math.' },
  { slug: 'printables', name: 'Printables', description: 'Interactive in-browser printable planners with live preview and instant PDF, PNG, and CSV export.' },
  { slug: 'templates', name: 'Templates', description: 'Fillable monthly budget templates, worksheets, and live spreadsheets you can export.' },
]

const planning = 'These figures are planning estimates. They are not financial, tax, or academic advice.'

export const tools: ToolDefinition[] = [
  {
    slug: '50-30-20-budget',
    href: '/tools/50-30-20-budget',
    title: '50/30/20 budget planner',
    seoTitle: 'Free 50/30/20 Budget Planner',
    description: 'Split student take-home pay into 50% needs, 30% wants, and 20% savings, then compare the guideline against your actual monthly spending in browser.',
    summary: 'Split take-home pay into needs, wants, and savings.',
    category: 'budget',
    kind: 'calculator',
    keywords: ['50/30/20', 'needs wants savings', 'paycheck', 'college budget'],
    builtHere: true,
    howTo: [
      { heading: 'Start with take-home pay', body: 'Use the money that reaches your account after taxes and payroll deductions. A campus job and a family transfer can both count if you can rely on them this month.' },
      { heading: 'Read the split as a starting point', body: 'The guideline puts about 50% toward needs, 30% toward wants, and 20% toward savings and extra debt payments. High rent or a tight work-study check often breaks that shape. Enter what you really spend and use the gap as a prompt, not a grade.' },
    ],
    faqs: [
      { q: 'Does 50/30/20 have to be exact?', a: 'No. It is a widely used starting split. Housing, tuition, and family support can make a different mix more realistic.' },
      { q: 'Should I use gross pay?', a: 'Use take-home pay for a monthly spending plan. Gross pay still has taxes and deductions taken out.' },
      { q: 'Where do student loans go?', a: 'Minimum loan payments are usually a need. Extra payments beyond the minimum fit the savings-and-debt slice.' },
    ],
    related: ['monthly-budget', 'rent-affordability', 'subscription-tracker', 'emergency-fund'],
    applicationCategory: 'FinanceApplication',
  },
  {
    slug: 'rent-affordability',
    href: '/tools/rent-affordability',
    title: 'Rent affordability calculator',
    seoTitle: 'Free Rent Affordability Calculator',
    description: 'Estimate an affordable college apartment rent from monthly take-home income and utilities using 30% or your own custom percentage in your browser.',
    summary: 'See a rent range from monthly income.',
    category: 'budget',
    kind: 'calculator',
    keywords: ['apartment', 'housing', '30 percent', 'dorm', 'utilities'],
    builtHere: true,
    howTo: [
      { heading: 'Use monthly income you can count on', body: 'For a shared apartment, enter only your share of household income if you are the one signing for your portion. Do not include a one-time refund.' },
      { heading: 'Leave room for utilities', body: 'A 30% rule of thumb is about rent, not the whole housing bill. Add the utilities you would pay on top so the leftover number is closer to real life.' },
    ],
    faqs: [
      { q: 'Is 30% a rule or a law?', a: 'It is a common budgeting guideline, not a requirement. Some leases, cities, and financial-aid packages use different limits.' },
      { q: 'Should roommates use the full rent?', a: 'Enter the rent you personally pay. If four people split a $2,000 apartment evenly, each person is planning around $500 before utilities.' },
      { q: 'What if campus housing is a flat fee?', a: 'Treat that fee as rent. Compare it with the percentage of your monthly income so you can see what is left for food and transit.' },
    ],
    related: ['50-30-20-budget', 'hourly-to-salary', 'split-the-bill', 'monthly-budget'],
    applicationCategory: 'FinanceApplication',
  },
  {
    slug: 'subscription-tracker',
    href: '/tools/subscription-tracker',
    title: 'Subscription cost tracker',
    seoTitle: 'Free Subscription Cost Tracker',
    description: 'Add weekly, monthly, and annual streaming, cloud, and app subscriptions to see your true monthly and yearly student cost saved locally in browser.',
    summary: 'Add up streaming, storage, and app subscriptions.',
    category: 'budget',
    kind: 'calculator',
    keywords: ['netflix', 'spotify', 'recurring', 'monthly cost', 'cancel'],
    builtHere: true,
    howTo: [
      { heading: 'List the charge, not the plan name you wish you had', body: 'Check a bank or card statement for the amount that actually posts. A “student” price and a regular price are different lines.' },
      { heading: 'Mix weekly, monthly, and yearly charges', body: 'The tracker converts each cadence into a monthly equivalent and a yearly total. A $60 annual software license is $5 a month, even though it hits once.' },
    ],
    faqs: [
      { q: 'Is my list uploaded?', a: 'No. If you leave the list as-is, this browser stores it in local storage on the device. Clearing site data removes it.' },
      { q: 'Do free trials count?', a: 'Add a trial only if it will start billing. Otherwise it hides the true monthly cost.' },
      { q: 'What about a charge I split with roommates?', a: 'Enter your share, or use the bill splitter and then record only the part you pay.' },
    ],
    related: ['50-30-20-budget', 'monthly-budget', 'discount-calculator'],
    applicationCategory: 'FinanceApplication',
  },
  {
    slug: 'monthly-budget',
    href: '/budget-calculator',
    title: 'Monthly budget calculator',
    seoTitle: 'Free Monthly Budget Calculator',
    description: 'Plan college income, needs, wants, and savings with planned and actual columns, local browser saving, and instant CSV export with zero sign-up.',
    summary: 'Plan a full month and export a CSV.',
    category: 'budget',
    kind: 'calculator',
    keywords: ['monthly budget', 'expenses', 'envelope', 'csv'],
    builtHere: false,
    howTo: [
      { heading: 'How to calculate your monthly budget', body: 'Use take-home income, not gross salary. Add the amount you expect to receive after taxes, insurance, retirement deductions, and other payroll deductions. Group expenses into needs, wants, and savings or debt payments, edit categories, enter planned and actual spending, and export your results for later review.' },
      { heading: 'What if the result is negative?', body: 'A negative result means the plan currently costs more than your expected income. Check flexible categories first, but do not pretend essential bills are smaller than they really are. A useful budget reflects reality.' },
      { heading: 'Is 50/30/20 required?', body: 'No. The guideline suggests up to 50% for needs, 30% for wants, and 20% for savings and additional debt payments. Housing costs, income, family size, and location can make different percentages more realistic.' },
    ],
    faqs: [
      { q: 'Does my budget save automatically?', a: 'Click Save on this device to store your numbers in your browser localStorage. Nothing is uploaded to BudgetLoom.' },
      { q: 'Can I export my budget?', a: 'Yes. Download a clean CSV file for Excel or Google Sheets, or print directly from the page.' },
      { q: 'Should I enter gross or take-home pay?', a: 'Always enter take-home pay—the amount that actually lands in your bank account after taxes and deductions.' },
    ],
    related: ['50-30-20-budget', 'budget-spreadsheet', 'budget-template', 'subscription-tracker'],
    applicationCategory: 'FinanceApplication',
  },
  {
    slug: 'student-loan-payoff',
    href: '/tools/student-loan-payoff',
    title: 'Student loan payoff calculator',
    seoTitle: 'Free Student Loan Payoff Calculator',
    description: 'Estimate student loan payoff months and total interest from your balance and APR, and see how much an extra monthly payment saves you over time.',
    summary: 'Months left, interest, and the effect of paying extra.',
    category: 'debt',
    kind: 'calculator',
    keywords: ['student loan', 'federal loan', 'apr', 'extra payment', 'payoff'],
    builtHere: true,
    howTo: [
      { heading: 'Use the balance and rate on the loan you are paying', body: 'If you have several loans, run them one at a time or move to the snowball and avalanche comparison. A weighted guess hides which loan is expensive.' },
      { heading: 'Put the required payment and any extra separately', body: 'The first payment is what you already send. Extra is money you could add without missing rent or food. The second result shows interest with that extra included.' },
    ],
    faqs: [
      { q: 'Does this include forgiveness or income-driven plans?', a: 'No. It assumes a fixed monthly payment until the balance is gone. Income-driven payments and forgiveness follow program rules this page does not model.' },
      { q: 'Why would a loan never pay off?', a: 'If the payment is less than or equal to the monthly interest, the balance does not fall. The page says so instead of inventing a date.' },
      { q: 'Is the rate APR or the daily interest factor?', a: 'Enter the annual percentage rate. The estimate compounds monthly, which can differ slightly from a servicer that accrues interest daily.' },
    ],
    related: ['credit-card-payoff', 'debt-snowball-avalanche', 'hourly-to-salary', 'printable-debt-payoff'],
    applicationCategory: 'FinanceApplication',
  },
  {
    slug: 'credit-card-payoff',
    href: '/tools/credit-card-payoff',
    title: 'Credit card payoff calculator',
    seoTitle: 'Free Credit Card Payoff Calculator',
    description: 'Compare a fixed monthly credit card payment against a typical 2% or $25 minimum to see exact payoff months and interest costs before borrowing.',
    summary: 'Fixed payment versus a typical card minimum.',
    category: 'debt',
    kind: 'calculator',
    keywords: ['credit card', 'minimum payment', 'apr', 'interest'],
    builtHere: true,
    howTo: [
      { heading: 'Read the APR on the statement, not the rewards pitch', body: 'Promotional rates end. If the statement shows a rate that is about to change, use the rate you will actually pay next month.' },
      { heading: 'Treat the minimum as a ceiling on progress', body: 'This page models a simple minimum: the greater of $25 or 2% of the balance. Your issuer may add interest on top or use a different percent. The comparison is there to show how slow a minimum can be.' },
    ],
    faqs: [
      { q: 'Is 2% my card’s real minimum?', a: 'Not necessarily. Cards differ. Use your statement’s minimum due for a decision, and use this page to see why paying only the floor costs more.' },
      { q: 'Does a fixed payment include the minimum?', a: 'Enter the total you plan to pay each month, not the amount above the minimum. A $60 payment means $60.' },
      { q: 'What about new charges?', a: 'The estimate assumes you stop adding purchases. New spending restarts the clock.' },
    ],
    related: ['debt-snowball-avalanche', 'student-loan-payoff', 'subscription-tracker'],
    applicationCategory: 'FinanceApplication',
  },
  {
    slug: 'debt-snowball-avalanche',
    href: '/tools/debt-snowball-avalanche',
    title: 'Debt snowball vs avalanche',
    seoTitle: 'Free Debt Snowball vs Avalanche Tool',
    description: 'Compare debt snowball vs. avalanche payoff timelines and total interest across student loans and credit cards using the exact same monthly budget.',
    summary: 'Compare smallest-balance and highest-interest payoff.',
    category: 'debt',
    kind: 'calculator',
    keywords: ['snowball', 'avalanche', 'debt payoff', 'extra payment'],
    builtHere: true,
    howTo: [
      { heading: 'List every debt with its minimum', body: 'The minimum is the amount you must send to that debt. Extra is money applied after every minimum is covered. Both methods pay the minimums. They disagree about where the extra goes.' },
      { heading: 'Snowball is order. Avalanche is cost.', body: 'Snowball sends extra to the smallest balance so a debt disappears sooner. Avalanche sends extra to the highest interest rate so you usually pay less interest. When the rates are similar, the totals can be close.' },
    ],
    faqs: [
      { q: 'Which method is correct?', a: 'Avalanche usually costs less interest. Snowball can be easier to stick with because a balance hits zero sooner. The page shows both from the same numbers.' },
      { q: 'What happens when a debt is paid off?', a: 'Its minimum joins the extra payment. That is the “snowball” of freed-up money, and this comparison does it for both methods.' },
      { q: 'Can I include a student loan and a card together?', a: 'Yes. Use the balance, rate, and minimum for each. The result is still an estimate, because servicers round and accrue interest differently.' },
    ],
    related: ['student-loan-payoff', 'credit-card-payoff', 'printable-debt-payoff', 'emergency-fund'],
    applicationCategory: 'FinanceApplication',
  },
  {
    slug: 'compound-interest',
    href: '/tools/compound-interest',
    title: 'Compound interest calculator',
    seoTitle: 'Free Compound Interest Calculator',
    description: 'See how a starting student savings balance and monthly deposits grow with monthly compounding, complete with a year-by-year contributions table.',
    summary: 'Growth from a starting balance and monthly deposits.',
    category: 'savings',
    kind: 'calculator',
    keywords: ['compound interest', 'savings goal', 'apy', 'investment growth'],
    builtHere: true,
    howTo: [
      { heading: 'Separate what you put in from what growth adds', body: 'The table shows contributions and growth side by side. A high ending balance can be mostly money you deposited. The growth column is the part that came from compounding.' },
      { heading: 'Use a rate you can explain', body: 'A savings account and a stock fund are not the same rate, and neither rate is promised. Try a low rate and a higher rate before you treat the result as a plan.' },
    ],
    faqs: [
      { q: 'When is the monthly deposit added?', a: 'At the end of each month, after that month’s interest. A different deposit timing changes the result slightly.' },
      { q: 'Does this subtract taxes or fees?', a: 'No. Inflation, taxes, and account fees are left out. The ending balance is a gross illustration.' },
      { q: 'What if the rate is zero?', a: 'The balance grows only by what you deposit. That is a useful check on the math.' },
    ],
    related: ['savings-goal-calculator', 'emergency-fund', '50-30-20-budget'],
    applicationCategory: 'FinanceApplication',
  },
  {
    slug: 'emergency-fund',
    href: '/tools/emergency-fund',
    title: 'Emergency fund calculator',
    seoTitle: 'Free Emergency Fund Calculator',
    description: 'Turn one month of essential student living costs into a 3, 6, or 12-month emergency fund target and calculate how long your savings pace takes.',
    summary: 'Size a starter emergency fund and the months to get there.',
    category: 'savings',
    kind: 'calculator',
    keywords: ['emergency fund', 'rainy day', 'three months', 'six months'],
    builtHere: true,
    howTo: [
      { heading: 'Count essentials, not your ideal month', body: 'Rent, utilities, groceries, transit, insurance, and minimum debt payments belong here. A spring-break trip does not. The target should cover a month you could actually live through.' },
      { heading: 'Pick a horizon you can fund', body: 'Three months is a common first target when income is uneven. Six or twelve months takes longer. A smaller target you finish beats a huge target you abandon.' },
    ],
    faqs: [
      { q: 'Should tuition be in the monthly essential number?', a: 'Only the part you pay every month. A once-a-semester bill belongs in a separate sinking fund so it does not inflate the emergency target.' },
      { q: 'What if I already have some savings?', a: 'Enter that amount. The page subtracts it from the target before it estimates months remaining.' },
      { q: 'Is this the same as investing?', a: 'No. An emergency fund is money you can reach quickly. This page does not assume investment returns.' },
    ],
    related: ['savings-goal-calculator', 'compound-interest', '50-30-20-budget', 'savings-challenge-generator'],
    applicationCategory: 'FinanceApplication',
  },
  {
    slug: 'savings-goal-calculator',
    href: '/tools/savings-goal-calculator',
    title: 'Savings goal calculator',
    seoTitle: 'Free Savings Goal Calculator',
    description: 'Divide a student savings target by the months left—assuming zero interest—to plan your exact monthly deposit and download a CSV schedule.',
    summary: 'Monthly deposit for a target with no interest.',
    category: 'savings',
    kind: 'calculator',
    keywords: ['savings goal', 'monthly deposit', 'sinking fund'],
    builtHere: false,
    howTo: [
      { heading: 'How to calculate a monthly savings goal', body: 'Subtract what you already saved from the goal, then divide by the months left. If your goal is $1,200 and you have $300 saved, the remaining $900 requires $75 per month over twelve months.' },
      { heading: 'What if my target is unrealistic?', body: 'Consider extending the timeline or starting with smaller contributions while covering necessary bills. Do not assume future interest or uncertain income will make up a funding gap.' },
      { heading: 'What does this estimate leave out?', body: 'Returns, inflation, changes in income, and account charges are excluded. Recheck your plan as your circumstances change.' },
    ],
    faqs: [
      { q: 'Does this assume savings account interest?', a: 'No. It uses plain division so your plan does not depend on APY changes. Any interest you earn is a bonus.' },
      { q: 'Can I download the monthly schedule?', a: 'Yes. Export a CSV deposit schedule to track each month toward your target.' },
      { q: 'What if I want a shorter 30-day sprint?', a: 'Try the 30-day savings challenge generator to split a smaller target into daily deposits.' },
    ],
    related: ['compound-interest', 'emergency-fund', 'savings-challenge-generator'],
    applicationCategory: 'FinanceApplication',
  },
  {
    slug: 'savings-challenge-generator',
    href: '/tools/savings-challenge-generator',
    title: '30-day savings challenge',
    seoTitle: 'Free 30-Day Savings Challenge Tool',
    description: 'Build a custom 30-day student savings challenge with varied daily deposits that total your exact dollar target, ready to print or export as CSV.',
    summary: 'A 30-day schedule that totals your goal.',
    category: 'savings',
    kind: 'calculator',
    keywords: ['savings challenge', '30 day', 'envelope'],
    builtHere: false,
    howTo: [
      { heading: 'How are the amounts calculated?', body: 'The tool distributes the goal across 30 varied daily contributions, then assigns any rounding difference so the total matches exactly. The schedule is a planning aid rather than financial advice.' },
      { heading: 'What if I miss a day?', body: 'Reschedule deposits rather than compromising rent, groceries, or other essentials. A challenge should adjust to your cash flow instead of forcing expensive borrowing.' },
    ],
    faqs: [
      { q: 'Do the 30 deposits equal my exact goal?', a: 'Yes. Any rounding cents are adjusted so the 30 daily deposits sum to the exact dollar amount you entered.' },
      { q: 'Can I print or save the schedule?', a: 'Yes. Use Print or Download schedule (CSV) right inside the tool.' },
      { q: 'Want a customizable multi-page printable?', a: 'Open the interactive 30-day savings challenge printable editor to customize themes and export Letter or A4 PDFs.' },
    ],
    related: ['savings-goal-calculator', 'emergency-fund', 'printable-savings-challenge'],
    applicationCategory: 'FinanceApplication',
  },
  {
    slug: 'gpa-calculator',
    href: '/tools/gpa-calculator',
    title: 'GPA calculator',
    seoTitle: 'Free College GPA Calculator',
    description: 'Calculate your semester GPA and cumulative college GPA from course credits, letter grades on a 4.0 scale, and prior credits locally in browser.',
    summary: 'Term and cumulative GPA on a 4.0 scale.',
    category: 'school',
    kind: 'calculator',
    keywords: ['gpa', 'grades', 'credits', 'cumulative', 'semester'],
    builtHere: true,
    howTo: [
      { heading: 'Match the grade scale your school publishes', body: 'This page uses a common 4.0 scale where A and A+ are both 4.0, A- is 3.7, and so on down to F at 0. Some departments use plus and minus differently, and some cap a weighted or honors scale above 4.0.' },
      { heading: 'Add prior credits only if you know the old GPA', body: 'Cumulative GPA needs both the previous GPA and the credits that produced it. If you only want this term, leave the prior fields at zero.' },
    ],
    faqs: [
      { q: 'Do pass/fail classes belong here?', a: 'Usually not, if they do not affect GPA. Leave them off unless your registrar assigns them grade points.' },
      { q: 'Are labs separate credits?', a: 'Enter the credit hours the transcript will show. A 4-credit course with a lab section is one row if it receives one grade.' },
      { q: 'Can I use this for high school?', a: 'Only if the school uses this 4.0 scale. Weighted high-school GPAs often add extra points for honors classes, which this page does not do.' },
    ],
    related: ['final-grade-calculator', 'citation-helper', 'pomodoro-timer'],
    applicationCategory: 'EducationalApplication',
  },
  {
    slug: 'final-grade-calculator',
    href: '/tools/final-grade-calculator',
    title: 'Final exam grade calculator',
    seoTitle: 'Free Final Exam Grade Calculator',
    description: 'Find the exact final exam score needed to hit your target college course grade, and preview your final average across different exam scores.',
    summary: 'The final score a target course grade requires.',
    category: 'school',
    kind: 'calculator',
    keywords: ['final exam', 'what do I need', 'course grade', 'weight'],
    builtHere: true,
    howTo: [
      { heading: 'Use the weight from the syllabus', body: 'If the final is 20% of the course, enter 20. Your current grade should be the average of the other 80%, on the same 0–100 scale the syllabus uses.' },
      { heading: 'A result over 100 means the target is out of reach', body: 'The page still shows the score the math requires. If it is above 100, the target needs a higher current grade or a lower goal. A result below 0 means the target is already secure even with a zero on the final.' },
    ],
    faqs: [
      { q: 'What if the final replaces the lowest test?', a: 'This calculator assumes the current grade and the final stay in their stated weights. A drop-lowest rule has to be applied before you enter the current grade.' },
      { q: 'Can the current grade include extra credit?', a: 'Yes, if that extra credit is already in the percentage you type. Do not add it a second time.' },
      { q: 'Does this curve the class?', a: 'No. It is a weighted average of two numbers you supply.' },
    ],
    related: ['gpa-calculator', 'pomodoro-timer', 'word-counter'],
    applicationCategory: 'EducationalApplication',
  },
  {
    slug: 'citation-helper',
    href: '/tools/citation-helper',
    title: 'Citation helper',
    seoTitle: 'Free APA and MLA Citation Helper',
    description: 'Format clean APA 7th and MLA 9th edition citations for websites, books, and journal articles directly in your browser with zero uploads or accounts.',
    summary: 'Draft an APA 7 or MLA 9 citation on this device.',
    category: 'school',
    kind: 'text',
    keywords: ['apa', 'mla', 'bibliography', 'works cited', 'cite a website'],
    builtHere: true,
    howTo: [
      { heading: 'Fill the source you actually used', body: 'Author, title, site or publisher, and date should come from the page or title page. A citation manager and a classmate’s bibliography can both be wrong.' },
      { heading: 'Treat the result as a draft', body: 'APA 7 and MLA 9 have extra rules for group authors, translated books, DOIs, and missing dates. Compare the draft with the style guide your class assigned before you submit it.' },
    ],
    faqs: [
      { q: 'Which edition is this?', a: 'The patterns follow APA 7th edition and MLA 9th edition for the simple website, book, and article cases. They do not cover every source type.' },
      { q: 'Do you look the source up online?', a: 'No. The helper only formats the fields you type. Nothing is sent to a citation database.' },
      { q: 'What if there is no author?', a: 'Leave the name blank. The title moves to the front, which is the usual pattern, and you should still confirm the exact punctuation.' },
    ],
    related: ['word-counter', 'gpa-calculator', 'pomodoro-timer'],
    applicationCategory: 'EducationalApplication',
  },
  {
    slug: 'split-the-bill',
    href: '/tools/split-the-bill',
    title: 'Split the bill',
    seoTitle: 'Free Bill Splitter & Roommate Math',
    description: 'Split a restaurant check evenly or divide shared college apartment rent, groceries, and utilities by who paid and who shares each monthly bill.',
    summary: 'Even splits and roommate paybacks.',
    category: 'everyday',
    kind: 'calculator',
    keywords: ['roommates', 'venmo', 'splitwise', 'dinner', 'utilities'],
    builtHere: true,
    howTo: [
      { heading: 'Even split is for one shared check', body: 'Enter the subtotal, tax percent, and tip percent. The tip is calculated on the pre-tax subtotal. Add people so the total divides evenly.' },
      { heading: 'Roommate mode tracks who already paid', body: 'Each expense has a payer and a set of people who share it. Someone who paid is often also on the share list. The payoff list is the smallest set of transfers that settles the group.' },
      { heading: 'Worked roommate example', body: 'Say three roommates share a $90 internet bill paid by Alex and a $60 grocery run paid by Jordan. The total is $150, or $50 per person. Alex already paid $90 (+$40), Jordan paid $60 (+$10), and Sam paid $0 (-$50), so Sam pays Alex $40 and Jordan $10 to settle everything in two transfers.' },
    ],
    faqs: [
      { q: 'Should the person who paid also be in the split?', a: 'Yes, if they used the thing they bought. Uncheck them only when they paid on behalf of everyone else and did not share the cost.' },
      { q: 'Does this send payment requests?', a: 'No. It only shows who owes whom. You move the money however your household already does.' },
      { q: 'What if we split rent by room size?', a: 'Add rent as its own expense and check only the people who share that amount. Uneven shares need separate expense lines that each person is on.' },
    ],
    related: ['tip-calculator', 'rent-affordability', 'subscription-tracker'],
    applicationCategory: 'FinanceApplication',
  },
  {
    slug: 'tip-calculator',
    href: '/tools/tip-calculator',
    title: 'Tip calculator',
    seoTitle: 'Free Tip Calculator',
    description: 'Calculate a pre-tax restaurant tip, add local sales tax, and split the exact total per person quickly in your browser with zero sign-up needed.',
    summary: 'Tip, tax, and the amount per person.',
    category: 'everyday',
    kind: 'calculator',
    keywords: ['tip', 'gratuity', 'restaurant', 'split check'],
    builtHere: true,
    howTo: [
      { heading: 'Tip on the subtotal', body: 'The percentage applies to the bill before tax. If you prefer to tip on the after-tax total, raise the percentage slightly or add the tax into the bill and set tax to zero.' },
      { heading: 'Round in real life if you want', body: 'The result is exact. Paying the next whole dollar is a choice you can make at the table; the page shows the unrounded math first.' },
      { heading: 'Worked restaurant example', body: 'On a $60 pre-tax meal with 8% tax ($4.80) and an 18% tip ($10.80), the combined total is $75.60. Split three ways, each person owes $25.20 before deciding whether to round up.' },
    ],
    faqs: [
      { q: 'Is tax included in the tip?', a: 'Not by default. Tax is added after the tip is calculated on the subtotal.' },
      { q: 'What tip percent should I use?', a: 'That is a local custom and a service decision, not a formula. The field starts at 18% so you can change it.' },
      { q: 'Can I split an uneven check?', a: 'Use the bill splitter’s roommate mode when people ordered different totals. This page divides one total evenly.' },
    ],
    related: ['split-the-bill', 'percentage-calculator', 'discount-calculator'],
    applicationCategory: 'FinanceApplication',
  },
  {
    slug: 'hourly-to-salary',
    href: '/tools/hourly-to-salary',
    title: 'Hourly to salary calculator',
    seoTitle: 'Free Hourly to Salary Calculator',
    description: 'Convert an hourly campus job wage into weekly, monthly, and semester or full-year pay, or convert a yearly salary offer back to an hourly rate.',
    summary: 'Hourly wage, semester hours, or a full-year salary.',
    category: 'everyday',
    kind: 'calculator',
    keywords: ['hourly', 'salary', 'work study', 'paycheck', 'wage'],
    builtHere: true,
    howTo: [
      { heading: 'Set the weeks you will actually work', body: 'A campus job that stops in summer is not 52 weeks. A 15-week semester at 12 hours a week is a different yearly total than a full-time 40-hour job.' },
      { heading: 'This is gross pay', body: 'Taxes, union dues, and benefit deductions are not removed. Take-home pay is lower. Use the budget planner after you know what hits your account.' },
    ],
    faqs: [
      { q: 'Does overtime count?', a: 'Only if you fold an average overtime premium into the hourly rate or the hours. The page multiplies one rate by the hours you enter.' },
      { q: 'Why does monthly pay not match my check?', a: 'Monthly here is the annual total divided by 12. Biweekly paychecks are annual divided by 26, so two months a year contain three checks.' },
      { q: 'Can I go from salary back to hourly?', a: 'Yes. Switch direction and enter the yearly amount. The hourly result uses the same hours and weeks.' },
    ],
    related: ['rent-affordability', '50-30-20-budget', 'student-loan-payoff'],
    applicationCategory: 'FinanceApplication',
  },
  {
    slug: 'currency-converter',
    href: '/tools/currency-converter',
    title: 'Currency converter',
    seoTitle: 'Free Planning Currency Converter',
    description: 'Sketch a study-abroad or travel budget using bundled offline planning exchange rates across 10 major currencies with zero external API tracking.',
    summary: 'Rough conversions using rates bundled in the page.',
    category: 'everyday',
    kind: 'calculator',
    keywords: ['currency', 'exchange', 'study abroad', 'usd', 'eur'],
    builtHere: true,
    howTo: [
      { heading: 'Use it to sketch a study-abroad budget', body: 'A static rate is enough to see whether a rent listing is in the right neighborhood. It is not the rate a bank, card, or airport desk will give you.' },
      { heading: 'Check the rate before you transfer money', body: 'Cards and transfer services add spreads and fees. Look up the provider’s rate on the day you pay. This page never contacts an exchange-rate service.' },
    ],
    faqs: [
      { q: 'Are the rates live?', a: 'No. They are a fixed snapshot stored in the site code so the tool works offline and sends nothing to a rate API.' },
      { q: 'Which currencies are included?', a: 'US dollar, euro, pound, Canadian dollar, Australian dollar, rupee, peso, yen, yuan, and Brazilian real.' },
      { q: 'Why might my card charge a different amount?', a: 'Networks add a conversion spread and sometimes a foreign-transaction fee. Those are outside this estimate.' },
    ],
    related: ['split-the-bill', 'percentage-calculator', 'rent-affordability'],
    applicationCategory: 'UtilitiesApplication',
  },
  {
    slug: 'percentage-calculator',
    href: '/tools/percentage-calculator',
    title: 'Percentage calculator',
    seoTitle: 'Free Percentage Calculator',
    description: 'Find a percent of any number, check what percent a college quiz score represents, or measure percentage increase and decrease between two values.',
    summary: 'Percent of, percent share, and percent change.',
    category: 'everyday',
    kind: 'calculator',
    keywords: ['percent', 'percentage', 'increase', 'decrease', 'grade percent'],
    builtHere: true,
    howTo: [
      { heading: 'Pick the question you actually have', body: '“What is 15% of 80?” is different from “12 is what percent of 80?” and from “the price moved from 80 to 92.” Each mode uses the inputs in a different order.' },
      { heading: 'Percent change needs a real starting number', body: 'Change is measured against the first amount. If the first amount is zero, percent change is undefined, and the page says so.' },
      { heading: 'Worked example for grades and prices', body: 'If a textbook increases from $80 to $92, the difference is $12. Dividing $12 by the original $80 gives 0.15, or a +15% price increase. For a quiz score of 42 out of 50, dividing 42 by 50 gives 84%.' },
    ],
    faqs: [
      { q: 'Is a grade of 45 out of 50 the same mode?', a: 'Use “X is what percent of Y.” Enter 45 as the part and 50 as the whole.' },
      { q: 'How is percent change signed?', a: 'An increase is positive and a decrease is negative. Doubling is a 100% increase, not a 200% increase.' },
      { q: 'Can I calculate a discount here?', a: 'Yes, but the discount calculator also adds sales tax and shows the amount saved.' },
    ],
    related: ['discount-calculator', 'tip-calculator', 'final-grade-calculator'],
    applicationCategory: 'UtilitiesApplication',
  },
  {
    slug: 'discount-calculator',
    href: '/tools/discount-calculator',
    title: 'Discount calculator',
    seoTitle: 'Free Discount & Sale Price Tool',
    description: 'Calculate a discounted sale price, total dollars saved, and final checkout total after local sales tax on textbooks, gear, or campus supplies.',
    summary: 'Sale price, savings, and tax on the discounted amount.',
    category: 'everyday',
    kind: 'calculator',
    keywords: ['discount', 'sale', 'percent off', 'coupon', 'sales tax'],
    builtHere: true,
    howTo: [
      { heading: 'Apply the discount before tax', body: 'The sale price is the original price times the percent off. Sales tax, if you enter one, is calculated on that sale price rather than the original.' },
      { heading: 'Stack coupons carefully', body: 'This page applies one discount. If a store takes 20% and then another 10% off the reduced price, run it twice. That is not the same as 30% off.' },
      { heading: 'Worked checkout example', body: 'Suppose a $120 backpack is 25% off in a region with 7% sales tax. You save $30, bringing the subtotal to $90. Sales tax of 7% on $90 adds $6.30, for a final checkout price of $96.30.' },
    ],
    faqs: [
      { q: 'Does “percent off” mean I pay that percent?', a: 'No. 25% off a $40 item means you save $10 and pay $30 before tax.' },
      { q: 'What if my state has no sales tax on this item?', a: 'Leave the tax rate at zero. Clothing, groceries, and textbooks are taxed differently by state.' },
      { q: 'Can I include a tip?', a: 'Use the tip calculator for a restaurant bill. This one is for a marked-down price.' },
    ],
    related: ['percentage-calculator', 'tip-calculator', 'subscription-tracker'],
    applicationCategory: 'UtilitiesApplication',
  },
  {
    slug: 'pomodoro-timer',
    href: '/tools/pomodoro-timer',
    title: 'Pomodoro study timer',
    seoTitle: 'Free Pomodoro Study Timer',
    description: 'Run customizable 25-minute focus blocks with 5-minute short breaks and 15-minute long breaks right in your browser tab with optional audio tone.',
    summary: '25/5 study timer with a longer break after four sessions.',
    category: 'study',
    kind: 'timer',
    keywords: ['pomodoro', 'study timer', 'focus', 'break', '25 minutes'],
    builtHere: true,
    howTo: [
      { heading: 'Work for one block, then stop', body: 'The classic block is 25 minutes of focus and 5 minutes of break. After four focus blocks, the timer switches to a 15-minute break. Change the lengths before you start if your class schedule needs a different block.' },
      { heading: 'Leave the tab open', body: 'The timer uses this page’s clock. Closing the tab or the browser stops it. A sound plays at the end only if you turned sound on and started the timer yourself.' },
      { heading: 'Worked study cycle example', body: 'Four classic 25-minute focus blocks with three 5-minute breaks and one 15-minute long break cover 130 minutes (just over two hours) of structured reading or problem sets without marathon burnout.' },
    ],
    faqs: [
      { q: 'Do you track my study sessions?', a: 'No. The round count lives in the page until you refresh or leave. It is not saved to an account.' },
      { q: 'Can I change 25 and 5?', a: 'Yes. Edit the minute fields while the timer is paused. The next session uses the new length.' },
      { q: 'Will it notify me if the tab is in the background?', a: 'Browsers may slow timers in background tabs. Keep the tab nearby if the break needs to start on time.' },
    ],
    related: ['word-counter', 'gpa-calculator', 'final-grade-calculator'],
    applicationCategory: 'EducationalApplication',
  },
  {
    slug: 'word-counter',
    href: '/tools/word-counter',
    title: 'Word and character counter',
    seoTitle: 'Free Word and Character Counter',
    description: 'Count essay words, characters with and without spaces, sentences, paragraphs, and reading or speaking time locally in your browser as you type.',
    summary: 'Words, characters, and reading time for a draft.',
    category: 'study',
    kind: 'text',
    keywords: ['word count', 'character count', 'essay', 'reading time'],
    builtHere: true,
    howTo: [
      { heading: 'Paste the draft you are about to submit', body: 'The counter updates as you type. Words are split on whitespace. Characters include spaces, and a second total leaves spaces out for limits that work that way.' },
      { heading: 'Reading time is a rough pace', body: 'Reading time uses 200 words a minute. Speaking time uses 130. A technical paragraph takes longer than a text message, so treat the minutes as a guide.' },
      { heading: 'Worked assignment check', body: 'A typical double-spaced 12-point Times New Roman essay runs about 250 to 275 words per page, so a 1,000-word draft lands near four pages and takes roughly 5 minutes to read silently or 7 to 8 minutes when read aloud for a presentation.' },
    ],
    faqs: [
      { q: 'Is my essay uploaded?', a: 'No. The count happens in the browser. BudgetLoom does not receive the text.' },
      { q: 'Do hyphenated words count as one?', a: 'Yes, if there is no space. “Part-time” is one word in this counter.' },
      { q: 'Why is the sentence count imperfect?', a: 'It splits on periods, question marks, and exclamation points. Abbreviations and decimals can add an extra split.' },
    ],
    related: ['citation-helper', 'pomodoro-timer', 'final-grade-calculator'],
    applicationCategory: 'UtilitiesApplication',
  },
  {
    slug: 'budget-template',
    href: '/free-budget-template',
    title: 'Monthly budget template editor',
    seoTitle: 'Free Monthly Budget Template Editor',
    description: 'Customize a free student monthly budget template with take-home pay, 50/30/20 or custom splits, editable rows, and instant PDF, PNG, or CSV.',
    summary: 'Customize a 50/30/20 monthly budget sheet and export PDF, PNG, or CSV.',
    category: 'templates',
    kind: 'printable',
    keywords: ['pdf', 'printable', 'budget template', '50/30/20', 'editor', 'png'],
    builtHere: false,
    howTo: [],
    faqs: [],
    related: ['monthly-budget', 'monthly-budget-worksheet', 'budget-spreadsheet'],
    applicationCategory: 'FinanceApplication',
  },
  {
    slug: 'monthly-budget-worksheet',
    href: '/monthly-budget-worksheet',
    title: 'Monthly budget worksheet editor',
    seoTitle: 'Free Monthly Budget Worksheet Editor',
    description: 'Fill out a student monthly budget worksheet with income, fixed bills, flexible spending, due dates, auto-totals, and PDF, PNG, or CSV export.',
    summary: 'Fillable monthly worksheet with auto-totals and PDF/CSV export.',
    category: 'templates',
    kind: 'worksheet',
    keywords: ['worksheet', 'printable', 'fillable', 'example budget', 'pdf'],
    builtHere: false,
    howTo: [],
    faqs: [],
    related: ['budget-template', 'monthly-budget', '50-30-20-budget'],
    applicationCategory: 'FinanceApplication',
  },
  {
    slug: 'budget-spreadsheet',
    href: '/free-budget-spreadsheet',
    title: 'Budget spreadsheet builder',
    seoTitle: 'Free Budget Spreadsheet Builder',
    description: 'Edit a live student monthly budget spreadsheet in your browser with planned, actual, and variance columns, then export CSV, PDF, or PNG free.',
    summary: 'Live monthly budget spreadsheet with CSV, PDF, and PNG export.',
    category: 'templates',
    kind: 'worksheet',
    keywords: ['spreadsheet', 'csv', 'excel', 'google sheets', 'editor'],
    builtHere: false,
    howTo: [],
    faqs: [],
    related: ['monthly-budget', 'budget-template', '50-30-20-budget'],
    applicationCategory: 'FinanceApplication',
  },
  {
    slug: 'printable-budget-starter',
    href: '/printables/budget-starter-bundle',
    title: 'Budget starter bundle editor',
    seoTitle: 'Printable Budget Starter Bundle Editor',
    description: 'Customize a free student monthly budget, expense log, savings tracker, and debt sheet live in your browser, then export PDF, PNG, or CSV files.',
    summary: 'Interactive starter budget bundle with PDF, PNG, and CSV export.',
    category: 'printables',
    kind: 'printable',
    keywords: ['printable', 'starter bundle', 'pdf', 'png', 'budget editor'],
    builtHere: false,
    howTo: [],
    faqs: [],
    related: ['budget-template', 'monthly-budget', 'printable-debt-payoff'],
    applicationCategory: 'FinanceApplication',
  },
  {
    slug: 'printable-savings-challenge',
    href: '/printables/30-day-savings-challenge',
    title: '30-day savings challenge editor',
    seoTitle: 'Printable Savings Challenge Editor',
    description: 'Build a printable 30-day or 52-week student savings challenge with custom goals, varied deposits, clickable tiles, and PDF or PNG wallpaper.',
    summary: 'Interactive savings challenge grid with PDF and phone wallpaper PNG export.',
    category: 'printables',
    kind: 'printable',
    keywords: ['savings challenge', 'printable', '30 day', '52 week', 'wallpaper'],
    builtHere: false,
    howTo: [],
    faqs: [],
    related: ['savings-challenge-generator', 'savings-goal-calculator', 'emergency-fund'],
    applicationCategory: 'FinanceApplication',
  },
  {
    slug: 'printable-meal-planner',
    href: '/printables/meal-planner-budget-kit',
    title: 'Meal planner budget kit editor',
    seoTitle: 'Printable Meal & Grocery Budget Editor',
    description: 'Plan seven days of student meals, build a categorized grocery budget list with live totals, track pantry staples, and export PDF, PNG, or CSV.',
    summary: 'Interactive weekly meal planner and grocery budget with PDF/CSV export.',
    category: 'printables',
    kind: 'printable',
    keywords: ['meal plan', 'grocery', 'printable', 'budget', 'editor'],
    builtHere: false,
    howTo: [],
    faqs: [],
    related: ['monthly-budget', 'discount-calculator', 'budget-template'],
    applicationCategory: 'FinanceApplication',
  },
  {
    slug: 'printable-debt-payoff',
    href: '/printables/debt-payoff-planner',
    title: 'Debt payoff planner editor',
    seoTitle: 'Printable Debt Payoff Planner Editor',
    description: 'Enter student loans or cards, APRs, and minimums, sort by Snowball or Avalanche, track payoff milestones, and export print-ready PDF, PNG, or CSV.',
    summary: 'Interactive Snowball & Avalanche debt tracker with PDF and CSV export.',
    category: 'printables',
    kind: 'printable',
    keywords: ['debt printable', 'snowball', 'avalanche', 'editor', 'pdf'],
    builtHere: false,
    howTo: [],
    faqs: [],
    related: ['debt-snowball-avalanche', 'student-loan-payoff', 'credit-card-payoff'],
    applicationCategory: 'FinanceApplication',
  },
]

export function getCategory(slug: string) {
  return toolCategories.find(category => category.slug === slug)
}

export function getTool(slug: string) {
  return tools.find(tool => tool.slug === slug)
}

export function getRelated(tool: ToolDefinition): ToolDefinition[] {
  return tool.related
    .map(slug => getTool(slug))
    .filter((item): item is ToolDefinition => Boolean(item))
}

export function toolsInCategory(slug: string): ToolDefinition[] {
  return tools.filter(tool => tool.category === slug)
}

export const builtTools = tools.filter(tool => tool.builtHere)

export const kindLabel: Record<ToolKind, string> = {
  calculator: 'Calculator',
  printable: 'Printable',
  worksheet: 'Worksheet',
  timer: 'Timer',
  text: 'In browser',
}

export function getToolTypeLabel(tool: Pick<ToolDefinition, 'category' | 'kind'>): string {
  if (tool.category === 'templates' && tool.kind === 'printable') return 'Template'
  if (tool.kind === 'printable') return 'Printable'
  if (tool.kind === 'worksheet') return 'Worksheet'
  if (tool.kind === 'calculator') return 'Calculator'
  if (tool.kind === 'timer') return 'Timer'
  return 'Tool'
}

export const PLANNING_NOTE = planning
