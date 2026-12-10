# BudgetLoom Content Plan & Style Guide

**Updated:** 2026-12-10  
**Scope:** Audit and rewrite of all 28 existing posts (19 rewrite, 8 merge via 301, 1 retire via 301), plus 15 new student-first guide ideas (5 drafted).

---

## 1. Writing Style Guide (College-Student Standard)

Every rewritten and new guide on BudgetLoom follows these rules:

1. **Audience & voice:** Friendly, direct, practical second person ("you") written for college students juggling part-time pay, roommates, dorm or off-campus rent, groceries, student loans, and semester expenses. Zero preachy fluff or generic finance clichés.
2. **Short intro (<60 words):** Open with the exact student money or school problem and what you will walk away with—under 60 words before the first heading or tool callout.
3. **Tool-first pairing:** Place a `[[tool:slug]]` callout (or `[[embed:slug]]` interactive calculator for `builtHere` tools) near the top of the guide after the intro/first section. Every post also declares `tools: ['primary-slug', ...]` so `ArticleLayout` renders the end "Try the tool" card and tools link back to matching guides.
4. **Worked example with clearly hypothetical numbers:** Include at least one concrete dollar or grade calculation clearly framed as an example ("Say you earn $1,200 a month..." or "Suppose three roommates share..."). Never present illustrative numbers as national averages.
5. **No invented statistics:** Any factual claim, tax rule, federal loan detail, or policy threshold must cite a primary source (`studentaid.gov`, `consumerfinance.gov`, `irs.gov`, `bls.gov`, `ed.gov`, `federalreserve.gov`, `usda.gov`, or a university registrar guide) in `## Sources`.
6. **Skimmable structure:** 900–1,600 words (`readTime` computed at 220 wpm, minimum 3 min). Use descriptive `##` headings (so ≥4 `##` sections trigger the sticky/collapsible TOC), short 2–4 line paragraphs, bullet/numbered steps, simple pipe tables, and `> ` callout tips where helpful.
7. **FAQ & Sources:** Include `## FAQ` with `###` questions where readers commonly get stuck (rendered automatically via `FaqList` + `FAQPage` schema), and `## Sources` when citing external references.
8. **Technical format:** Store each post in `lib/posts/<slug>.ts` with `seoTitle`, `keyword`, `intent`, `tools`, `updated: '2026-12-10'`, and optional `affiliate` (only when a physical item genuinely fits—no keyword-triggered auto-links). Avoid backticks and `${` inside post content strings.
9. **Blog categories:** `Budgeting`, `Saving`, `Debt`, `Food`, `School`, `Campus life`.

---

## 2. Existing Posts Decision Log (28 Posts)

### Rewritten (19 posts — slug kept, `updated: '2026-12-10'`, original `date` kept)

| Batch | Slug | Decision | New Title | Target Keyword | Search Intent | Paired Tools |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `how-to-make-a-monthly-budget` | Rewrite (+ fold 2 merged) | How to Make a Monthly Budget in College (Step by Step) | how to make a monthly budget in college | Learn how to build a student monthly budget with irregular bills & buffer | `monthly-budget`, `budget-template` |
| 1 | `budget-categories-and-percentages` | Rewrite | Student Budget Categories and Realistic Percentages | student budget categories | Decide how to split a college budget by category | `50-30-20-budget`, `monthly-budget` |
| 1 | `50-30-20-budget-rule-examples` | Rewrite | The 50/30/20 Budget Rule for College Students (With Examples) | 50 30 20 rule for college students | Apply or adapt 50/30/20 on student income | `50-30-20-budget`, `rent-affordability` |
| 1 | `how-to-budget-with-irregular-income` | Rewrite | How to Budget With Irregular Income from Shifts, Tips & Gig Work | how to budget with irregular income | Budget fluctuating part-time, tip, or gig income | `hourly-to-salary`, `monthly-budget` |
| 1 | `biweekly-budgeting-for-beginners` | Rewrite (+ fold 1 merged) | Biweekly Budgeting When Rent Is Due Before Payday | biweekly budget for students | Align biweekly campus paychecks with rent and bill due dates | `monthly-budget`, `monthly-budget-worksheet` |
| 2 | `monthly-budget-checklist` | Rewrite (+ fold 1 merged) | Monthly Budget Checklist & 10-Minute Weekly Money Routine | monthly budget checklist | Follow a monthly and weekly review checklist | `monthly-budget-worksheet`, `subscription-tracker` |
| 2 | `cash-envelope-categories` | Rewrite | Cash & Digital Envelope Categories for College Students | cash envelope categories | Set up physical or digital envelopes for tight categories | `printable-budget-starter`, `50-30-20-budget` (`cashEnvelopes`) |
| 2 | `how-to-build-a-budget-when-broke` | Rewrite (+ fold 2 merged) | How to Build a Bare-Bones Budget When Money Is Tight | how to budget when broke college | Build a survival essentials-first budget during a cash crunch | `monthly-budget`, `emergency-fund` |
| 2 | `30-day-money-saving-challenge` | Rewrite | The 30-Day Money-Saving Challenge for Students | 30 day money saving challenge | Run a realistic 30-day savings sprint | `savings-challenge-generator`, `printable-savings-challenge` |
| 2 | `how-to-save-1000-emergency-fund` | Rewrite | How to Build a $500–$1,000 Student Emergency Fund | student emergency fund | Build a starter emergency buffer on student cash flow | `emergency-fund`, `savings-goal-calculator` |
| 3 | `budget-meal-plan-for-one` | Rewrite | College Budget Meal Plan for One (Cheap & Repeatable) | cheap meal plan for college students | Plan a week of low-cost dorm or apartment meals for one | `printable-meal-planner`, `discount-calculator` (`mealPrepContainers`) |
| 3 | `frugal-grocery-shopping-tips` | Rewrite | How to Save Money on Groceries in College (15 Practical Habits) | how to save money on groceries college | Cut weekly campus grocery bills without living on instant noodles | `printable-meal-planner`, `discount-calculator` |
| 3 | `no-spend-month-guide` | Rewrite (+ fold 1 merged) | No-Spend Weekend, Week, or Month: A Realistic Student Reset | no spend challenge guide | Reset impulse spending for a weekend, week, or month | `savings-goal-calculator`, `savings-challenge-generator` |
| 3 | `how-to-pay-off-debt-fast` | Rewrite | How to Pay Off Credit Card Debt in College Without Wrecking Rent | pay off credit card debt college | Pay down student credit card balances faster | `credit-card-payoff`, `debt-snowball-avalanche` |
| 3 | `cheap-date-ideas` | Rewrite | 35 Cheap College Date Ideas That Don’t Drain Your Checking Account | cheap college date ideas | Plan fun low-cost dates on campus or off | `split-the-bill`, `tip-calculator` |
| 4 | `how-to-stop-impulse-buying` | Rewrite | How to Stop Impulse Buying on Campus (7 Rules That Stick) | how to stop impulse buying | Curb late-night delivery and online impulse spending | `subscription-tracker`, `discount-calculator` |
| 4 | `budget-printables-how-to-use` | Rewrite (+ fold 1 merged) | How to Use Interactive Budget Printables (Plus Paper vs Digital) | how to use budget printables | Pick and customize printable templates vs planners | `printable-budget-starter`, `budget-template` (`budgetPlannerNotebook`) |
| 4 | `save-money-on-utilities` | Rewrite | How to Lower Electric, Water & Wi-Fi Bills in a Student Apartment | save money on apartment utilities | Cut utility costs and split bills with roommates | `split-the-bill`, `rent-affordability` |
| 4 | `free-fun-things-to-do` | Rewrite | 60 Free Things to Do in College Instead of Spending Money | free things to do in college | Find free campus and weekend activities | `savings-challenge-generator`, `pomodoro-timer` |

### Merged (8 posts — 301 redirect to target, useful points folded in, old file deleted)

| Old Slug | Decision | 301 Redirect Target | Folded Into |
| --- | --- | --- | --- |
| `how-to-budget-for-bills-that-arrive-every-three-months` | Merge | `/blog/how-to-make-a-monthly-budget` | Sinking funds section in `how-to-make-a-monthly-budget` |
| `how-to-create-a-budget-buffer-without-hiding-expenses` | Merge | `/blog/how-to-make-a-monthly-budget` | Transparent buffer section in `how-to-make-a-monthly-budget` |
| `how-to-budget-when-bills-are-due-before-payday` | Merge | `/blog/biweekly-budgeting-for-beginners` | Early-month rent timing section in `biweekly-budgeting-for-beginners` |
| `weekly-budget-check-in-a-ten-minute-routine` | Merge | `/blog/monthly-budget-checklist` | 10-minute Sunday check-in section in `monthly-budget-checklist` |
| `how-to-build-a-bare-bones-budget-for-essential-expenses` | Merge | `/blog/how-to-build-a-budget-when-broke` | Bare-bones priority tiers in `how-to-build-a-budget-when-broke` |
| `low-income-budget-tips` | Merge | `/blog/how-to-build-a-budget-when-broke` | Tight-income strategies in `how-to-build-a-budget-when-broke` |
| `no-spend-weekend-ideas` | Merge | `/blog/no-spend-month-guide` | Weekend reset ideas in `no-spend-month-guide` |
| `best-budget-planners-for-beginners` | Merge | `/blog/budget-printables-how-to-use` | Paper vs interactive printable comparison in `budget-printables-how-to-use` |

### Retired (1 post — 301 redirect to category, old file deleted)

| Old Slug | Decision | 301 Redirect Target | Reason |
| --- | --- | --- | --- |
| `modern-home-office-setup-on-a-budget` | Retire | `/tools/category/study` | Off-topic desk hardware funnel; not core to student money & school tools |

---

## 3. New Student Guide Ideas (15 Proposed, Top 5 Drafted)

### Drafted in Phase 4 (5 new posts)

| Slug | Title | Category | Target Keyword | Paired Tools |
| --- | --- | --- | --- | --- |
| `how-to-budget-on-a-student-income` | How to Budget on a Student Income (Semester & Monthly Plan) | Budgeting | how to budget on a student income | `50-30-20-budget` (`[[embed:50-30-20-budget]]`), `monthly-budget` |
| `how-to-pay-off-student-loans-faster` | How to Pay Off Student Loans Faster (Without Missing Rent) | Debt | how to pay off student loans faster | `student-loan-payoff`, `debt-snowball-avalanche` |
| `how-to-split-rent-with-roommates` | How to Split Rent and Utilities Fairly With Roommates | Campus life | how to split rent with roommates | `split-the-bill`, `rent-affordability` |
| `how-to-raise-your-gpa` | How to Raise Your GPA: The Exact Credit Math & Action Plan | School | how to raise your gpa | `gpa-calculator` (`[[embed:gpa-calculator]]`), `final-grade-calculator` |
| `what-grade-do-i-need-on-my-final` | What Grade Do I Need on My Final Exam? (Formula + Examples) | School | what grade do i need on my final | `final-grade-calculator` (`[[embed:final-grade-calculator]]`), `gpa-calculator` |

### Backlog Ideas (10 additional tool-paired topics)

6. `how-much-rent-can-i-afford-as-a-student` — paired with `rent-affordability`
7. `credit-card-basics-for-college-students` — paired with `credit-card-payoff`
8. `student-subscription-audit` — paired with `subscription-tracker`
9. `hourly-pay-to-monthly-budget` — paired with `hourly-to-salary`
10. `compound-interest-for-college-students` — paired with `compound-interest`
11. `pomodoro-technique-for-studying` — paired with `pomodoro-timer`
12. `apa-vs-mla-citation-guide` — paired with `citation-helper`
13. `how-much-to-tip-in-the-us` — paired with `tip-calculator`
14. `study-abroad-budget` — paired with `currency-converter`
15. `how-many-pages-is-1000-words` — paired with `word-counter`
