export function ToolMiniPreview({ slug, category }: { slug: string; category: string }) {
  const catFg = `var(--cat-${category}-fg, var(--primary))`
  const catBg = `var(--cat-${category}-bg, var(--primary-soft))`

  return (
    <svg
      viewBox="0 0 200 78"
      width="200"
      height="78"
      className="tc-preview-svg"
      aria-hidden="true"
    >
      {renderGraphic(slug, catFg, catBg)}
    </svg>
  )
}

function renderGraphic(slug: string, catFg: string, catBg: string) {
  switch (slug) {
    // 1. 50/30/20 budget
    case '50-30-20-budget':
      return (
        <>
          <text x="14" y="22" fontSize="10" fontWeight="700" fill="var(--text)">50 / 30 / 20</text>
          <text x="186" y="22" fontSize="10" fontWeight="700" textAnchor="end" fill={catFg}>$2,800</text>
          <rect x="14" y="32" width="84" height="12" rx="4" fill={catFg} />
          <rect x="101" y="32" width="50" height="12" rx="4" fill="var(--cat-savings-fg)" />
          <rect x="154" y="32" width="32" height="12" rx="4" fill="var(--cat-everyday-fg)" />
          <text x="14" y="60" fontSize="8.5" fill="var(--text-muted)">Needs 50%</text>
          <text x="101" y="60" fontSize="8.5" fill="var(--text-muted)">Wants 30%</text>
          <text x="186" y="60" fontSize="8.5" textAnchor="end" fill="var(--text-muted)">Save 20%</text>
        </>
      )

    // 2. Rent affordability
    case 'rent-affordability':
      return (
        <>
          <path d="M22 36L38 22L54 36V58H22V36Z" fill={catBg} stroke={catFg} strokeWidth="1.75" strokeLinejoin="round" />
          <rect x="34" y="44" width="8" height="14" rx="1.5" fill={catFg} />
          <text x="68" y="28" fontSize="9.5" fill="var(--text-muted)">30% max rent</text>
          <text x="68" y="46" fontSize="13" fontWeight="800" fill={catFg}>$720/mo</text>
          <rect x="68" y="54" width="116" height="6" rx="3" fill="var(--surface-2)" />
          <rect x="68" y="54" width="42" height="6" rx="3" fill={catFg} />
        </>
      )

    // 3. Subscription tracker
    case 'subscription-tracker':
      return (
        <>
          <rect x="14" y="13" width="172" height="15" rx="4" fill="var(--surface-2)" />
          <circle cx="24" cy="20.5" r="3.5" fill={catFg} />
          <text x="34" y="23.5" fontSize="8.5" fontWeight="600" fill="var(--text)">Music + Cloud</text>
          <text x="178" y="23.5" fontSize="8.5" fontWeight="700" textAnchor="end" fill="var(--text)">$6.98/mo</text>
          <rect x="14" y="33" width="172" height="15" rx="4" fill="var(--surface-2)" />
          <circle cx="24" cy="40.5" r="3.5" fill="var(--cat-debt-fg)" />
          <text x="34" y="43.5" fontSize="8.5" fontWeight="600" fill="var(--text)">Streaming</text>
          <text x="178" y="43.5" fontSize="8.5" fontWeight="700" textAnchor="end" fill="var(--text)">$7.99/mo</text>
          <text x="14" y="64" fontSize="9" fontWeight="700" fill="var(--text-muted)">Yearly total</text>
          <text x="186" y="64" fontSize="10" fontWeight="800" textAnchor="end" fill={catFg}>$179.64</text>
        </>
      )

    // 4. Monthly budget calculator
    case 'monthly-budget':
      return (
        <>
          <text x="14" y="21" fontSize="9" fontWeight="700" fill="var(--text-muted)">Income</text>
          <text x="186" y="21" fontSize="9.5" fontWeight="700" textAnchor="end" fill="var(--text)">$1,650</text>
          <text x="14" y="37" fontSize="9" fontWeight="700" fill="var(--text-muted)">Planned</text>
          <text x="186" y="37" fontSize="9.5" fontWeight="700" textAnchor="end" fill="var(--text)">-$1,120</text>
          <line x1="14" y1="45" x2="186" y2="45" stroke="var(--border)" strokeWidth="1" />
          <text x="14" y="61" fontSize="9.5" fontWeight="700" fill="var(--text)">Remaining</text>
          <rect x="132" y="50" width="54" height="16" rx="8" fill={catBg} />
          <text x="159" y="61" fontSize="9.5" fontWeight="800" textAnchor="middle" fill={catFg}>+$530</text>
        </>
      )

    // 5. Student loan payoff
    case 'student-loan-payoff':
      return (
        <>
          <text x="14" y="21" fontSize="9" fill="var(--text-muted)">Standard</text>
          <text x="186" y="21" fontSize="9" fontWeight="700" textAnchor="end" fill="var(--text)">120 mo</text>
          <rect x="14" y="26" width="172" height="7" rx="3.5" fill="var(--border-strong)" />
          <text x="14" y="48" fontSize="9" fontWeight="700" fill={catFg}>+$50 extra</text>
          <text x="186" y="48" fontSize="9.5" fontWeight="800" textAnchor="end" fill={catFg}>86 mo</text>
          <rect x="14" y="53" width="122" height="7" rx="3.5" fill={catFg} />
        </>
      )

    // 6. Credit card payoff
    case 'credit-card-payoff':
      return (
        <>
          <rect x="14" y="15" width="70" height="46" rx="6" fill={catBg} stroke={catFg} strokeWidth="1.4" />
          <rect x="14" y="24" width="70" height="8" fill={catFg} opacity="0.28" />
          <rect x="22" y="46" width="20" height="5" rx="2" fill={catFg} />
          <text x="96" y="28" fontSize="9" fill="var(--text-muted)">Minimum (2%)</text>
          <text x="96" y="41" fontSize="10" fontWeight="700" fill="var(--text)">44 mo · $480 int</text>
          <text x="96" y="58" fontSize="9.5" fontWeight="800" fill={catFg}>Fixed $60: 25 mo</text>
        </>
      )

    // 7. Debt snowball vs avalanche
    case 'debt-snowball-avalanche':
      return (
        <>
          <rect x="14" y="14" width="82" height="50" rx="6" fill="var(--surface-2)" stroke="var(--border)" />
          <text x="22" y="29" fontSize="8.5" fontWeight="700" fill="var(--text-muted)">SNOWBALL</text>
          <circle cx="30" cy="48" r="5" fill={catFg} opacity="0.5" />
          <circle cx="46" cy="45" r="7" fill={catFg} opacity="0.75" />
          <circle cx="66" cy="42" r="9" fill={catFg} />
          <rect x="104" y="14" width="82" height="50" rx="6" fill={catBg} stroke={catFg} strokeWidth="1.2" />
          <text x="112" y="29" fontSize="8.5" fontWeight="800" fill={catFg}>AVALANCHE</text>
          <text x="112" y="45" fontSize="10" fontWeight="800" fill="var(--text)">22% APR #1</text>
          <text x="112" y="58" fontSize="8.5" fontWeight="700" fill={catFg}>Saves $340</text>
        </>
      )

    // 8. Compound interest
    case 'compound-interest':
      return (
        <>
          <text x="14" y="22" fontSize="9.5" fontWeight="700" fill="var(--text)">5% APY</text>
          <rect x="116" y="11" width="70" height="15" rx="7.5" fill={catBg} />
          <text x="151" y="21.5" fontSize="8.5" fontWeight="800" textAnchor="middle" fill={catFg}>+$842 growth</text>
          <path d="M20 50h24v16H20zM52 44h24v22H52zM84 38h24v28H84zM116 31h24v35h-24z" fill={catBg} />
          <rect x="148" y="25" width="24" height="41" rx="3" fill={catFg} />
        </>
      )

    // 9. Emergency fund
    case 'emergency-fund':
      return (
        <>
          <text x="14" y="24" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">3-mo safety buffer</text>
          <text x="186" y="24" fontSize="11" fontWeight="800" textAnchor="end" fill={catFg}>$4,800</text>
          <rect x="14" y="35" width="54" height="12" rx="4" fill={catFg} />
          <rect x="72" y="35" width="54" height="12" rx="4" fill={catFg} opacity="0.65" />
          <rect x="130" y="35" width="56" height="12" rx="4" fill="var(--surface-2)" stroke="var(--border)" />
          <text x="14" y="63" fontSize="8.5" fill="var(--text-muted)">Mo 1</text>
          <text x="72" y="63" fontSize="8.5" fill="var(--text-muted)">Mo 2</text>
          <text x="130" y="63" fontSize="8.5" fill="var(--text-muted)">Mo 3</text>
        </>
      )

    // 10. Savings goal calculator
    case 'savings-goal-calculator':
      return (
        <>
          <text x="14" y="23" fontSize="9.5" fontWeight="700" fill="var(--text)">Goal: $1,200</text>
          <text x="186" y="23" fontSize="11" fontWeight="800" textAnchor="end" fill={catFg}>$75/mo</text>
          <rect x="14" y="34" width="172" height="11" rx="5.5" fill="var(--surface-2)" />
          <rect x="14" y="34" width="112" height="11" rx="5.5" fill={catFg} />
          <text x="14" y="61" fontSize="8.5" fill="var(--text-muted)">$300 saved · 12 months</text>
          <text x="186" y="61" fontSize="8.5" fontWeight="700" textAnchor="end" fill={catFg}>65%</text>
        </>
      )

    // 11. 30-day savings challenge generator
    case 'savings-challenge-generator':
      return (
        <>
          <text x="14" y="20" fontSize="9" fontWeight="700" fill="var(--text)">30-day sprint · $500</text>
          <path d="M14 28h31v16H14zM49 28h31v16H49zM84 28h31v16H84z" fill={catBg} stroke={catFg} />
          <path d="M119 28h31v16h-31zM154 28h31v16h-31zM14 48h31v16H14zM49 48h31v16H49zM84 48h31v16H84zM119 48h31v16h-31zM154 48h31v16h-31z" fill="var(--surface-2)" stroke="var(--border)" />
        </>
      )

    // 12. GPA calculator
    case 'gpa-calculator':
      return (
        <>
          <text x="14" y="24" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">Term GPA</text>
          <text x="186" y="30" fontSize="18" fontWeight="800" textAnchor="end" fill={catFg}>3.82</text>
          <rect x="14" y="44" width="48" height="18" rx="6" fill={catBg} />
          <text x="38" y="56" fontSize="8.5" fontWeight="700" textAnchor="middle" fill={catFg}>A · 4cr</text>
          <rect x="68" y="44" width="50" height="18" rx="6" fill={catBg} />
          <text x="93" y="56" fontSize="8.5" fontWeight="700" textAnchor="middle" fill={catFg}>A- · 3cr</text>
          <rect x="124" y="44" width="52" height="18" rx="6" fill={catBg} />
          <text x="150" y="56" fontSize="8.5" fontWeight="700" textAnchor="middle" fill={catFg}>B+ · 3cr</text>
        </>
      )

    // 13. Final grade calculator
    case 'final-grade-calculator':
      return (
        <>
          <text x="14" y="24" fontSize="9.5" fill="var(--text-muted)">Current 86% · Final 25%</text>
          <rect x="14" y="34" width="172" height="30" rx="7" fill={catBg} />
          <text x="24" y="53" fontSize="10" fontWeight="700" fill="var(--text)">Target 90% needs</text>
          <text x="176" y="53" fontSize="12.5" fontWeight="800" textAnchor="end" fill={catFg}>102%</text>
        </>
      )

    // 14. Citation helper
    case 'citation-helper':
      return (
        <>
          <rect x="14" y="14" width="44" height="16" rx="8" fill={catBg} />
          <text x="36" y="25" fontSize="8.5" fontWeight="800" textAnchor="middle" fill={catFg}>APA 7</text>
          <rect x="64" y="14" width="44" height="16" rx="8" fill="var(--surface-2)" stroke="var(--border)" />
          <text x="86" y="25" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="var(--text-muted)">MLA 9</text>
          <rect x="14" y="39" width="164" height="6" rx="3" fill="var(--border-strong)" />
          <rect x="26" y="51" width="140" height="6" rx="3" fill="var(--border)" />
          <rect x="26" y="61" width="96" height="5" rx="2.5" fill="var(--border)" />
        </>
      )

    // 15. Split the bill
    case 'split-the-bill':
      return (
        <>
          <circle cx="28" cy="25" r="9" fill={catBg} stroke={catFg} strokeWidth="1.2" />
          <text x="28" y="28.5" fontSize="9" fontWeight="800" textAnchor="middle" fill={catFg}>S</text>
          <line x1="42" y1="25" x2="96" y2="25" stroke={catFg} strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx="110" cy="25" r="9" fill="var(--surface-2)" stroke="var(--border-strong)" />
          <text x="110" y="28.5" fontSize="9" fontWeight="700" textAnchor="middle" fill="var(--text)">A</text>
          <text x="186" y="28.5" fontSize="10" fontWeight="800" textAnchor="end" fill={catFg}>$40.00</text>
          <text x="14" y="57" fontSize="9" fill="var(--text-muted)">Sam → Jordan</text>
          <text x="186" y="57" fontSize="10" fontWeight="800" textAnchor="end" fill={catFg}>$10.00</text>
        </>
      )

    // 16. Tip calculator
    case 'tip-calculator':
      return (
        <>
          <rect x="14" y="14" width="46" height="20" rx="10" fill="var(--surface-2)" stroke="var(--border)" />
          <text x="37" y="27" fontSize="9" fontWeight="700" textAnchor="middle" fill="var(--text-muted)">15%</text>
          <rect x="66" y="14" width="46" height="20" rx="10" fill={catBg} stroke={catFg} strokeWidth="1.2" />
          <text x="89" y="27" fontSize="9" fontWeight="800" textAnchor="middle" fill={catFg}>18%</text>
          <rect x="118" y="14" width="46" height="20" rx="10" fill="var(--surface-2)" stroke="var(--border)" />
          <text x="141" y="27" fontSize="9" fontWeight="700" textAnchor="middle" fill="var(--text-muted)">20%</text>
          <text x="14" y="57" fontSize="9.5" fill="var(--text-muted)">Each person</text>
          <text x="186" y="58" fontSize="13" fontWeight="800" textAnchor="end" fill="var(--text)">$25.20</text>
        </>
      )

    // 17. Hourly to salary
    case 'hourly-to-salary':
      return (
        <>
          <rect x="14" y="16" width="66" height="26" rx="7" fill="var(--surface-2)" stroke="var(--border)" />
          <text x="47" y="33" fontSize="10.5" fontWeight="700" textAnchor="middle" fill="var(--text)">$16/hr</text>
          <text x="92" y="33" fontSize="12" fontWeight="800" textAnchor="middle" fill={catFg}>→</text>
          <rect x="104" y="16" width="82" height="26" rx="7" fill={catBg} />
          <text x="145" y="33" fontSize="10.5" fontWeight="800" textAnchor="middle" fill={catFg}>$10,240</text>
          <text x="14" y="60" fontSize="8.5" fill="var(--text-muted)">20 hrs/wk · 32-wk campus year</text>
        </>
      )

    // 18. Currency converter
    case 'currency-converter':
      return (
        <>
          <rect x="14" y="18" width="68" height="28" rx="7" fill="var(--surface-2)" stroke="var(--border)" />
          <text x="48" y="36" fontSize="10.5" fontWeight="700" textAnchor="middle" fill="var(--text)">$100 USD</text>
          <text x="100" y="36" fontSize="12" fontWeight="800" textAnchor="middle" fill={catFg}>⇄</text>
          <rect x="118" y="18" width="68" height="28" rx="7" fill={catBg} />
          <text x="152" y="36" fontSize="10.5" fontWeight="800" textAnchor="middle" fill={catFg}>€92 EUR</text>
          <text x="100" y="61" fontSize="8.5" textAnchor="middle" fill="var(--text-muted)">Offline study-abroad rates</text>
        </>
      )

    // 19. Percentage calculator
    case 'percentage-calculator':
      return (
        <>
          <rect x="14" y="14" width="172" height="22" rx="6" fill="var(--surface-2)" />
          <text x="22" y="29" fontSize="9.5" fontWeight="600" fill="var(--text)">15% of 80</text>
          <text x="178" y="29" fontSize="10.5" fontWeight="800" textAnchor="end" fill={catFg}>= 12</text>
          <rect x="14" y="42" width="172" height="22" rx="6" fill={catBg} />
          <text x="22" y="57" fontSize="9.5" fontWeight="600" fill="var(--text)">80 → 92 change</text>
          <text x="178" y="57" fontSize="10.5" fontWeight="800" textAnchor="end" fill={catFg}>+15%</text>
        </>
      )

    // 20. Discount calculator
    case 'discount-calculator':
      return (
        <>
          <rect x="14" y="16" width="54" height="20" rx="10" fill={catBg} />
          <text x="41" y="29" fontSize="9.5" fontWeight="800" textAnchor="middle" fill={catFg}>25% OFF</text>
          <text x="14" y="56" fontSize="10" fill="var(--text-muted)" textDecoration="line-through">$120</text>
          <text x="50" y="56" fontSize="13" fontWeight="800" fill="var(--text)">$90</text>
          <text x="186" y="56" fontSize="9.5" fontWeight="700" textAnchor="end" fill={catFg}>Save $30</text>
        </>
      )

    // 21. Pomodoro timer
    case 'pomodoro-timer':
      return (
        <>
          <circle cx="44" cy="39" r="24" fill="none" stroke="var(--surface-2)" strokeWidth="5" />
          <circle cx="44" cy="39" r="24" fill="none" stroke={catFg} strokeWidth="5" strokeDasharray="112 151" strokeLinecap="round" transform="rotate(-90 44 39)" />
          <text x="86" y="38" fontSize="18" fontWeight="800" fill={catFg}>25:00</text>
          <text x="86" y="55" fontSize="9" fill="var(--text-muted)">Focus · 5m Break</text>
        </>
      )

    // 22. Word counter
    case 'word-counter':
      return (
        <>
          <path d="M14 16h76v5H14zM14 26h92v5H14zM14 36h64v5H14zM14 46h82v5H14z" fill="var(--border-strong)" opacity="0.65" />
          <rect x="120" y="14" width="66" height="48" rx="8" fill={catBg} />
          <text x="153" y="36" fontSize="13" fontWeight="800" textAnchor="middle" fill={catFg}>1,042</text>
          <text x="153" y="51" fontSize="8.5" fontWeight="600" textAnchor="middle" fill="var(--text-muted)">words · 5m</text>
        </>
      )

    // 23. Monthly budget template editor
    case 'budget-template':
    case 'free-budget-template':
      return (
        <>
          <rect x="14" y="10" width="172" height="58" rx="6" fill="var(--surface-2)" stroke="var(--border)" />
          <rect x="14" y="10" width="172" height="12" rx="6" fill={catBg} />
          <text x="22" y="19" fontSize="7.5" fontWeight="800" fill={catFg}>50/30/20 TEMPLATE</text>
          <text x="178" y="19" fontSize="7.5" fontWeight="700" textAnchor="end" fill={catFg}>PDF</text>
          <rect x="22" y="30" width="74" height="10" rx="3" fill="var(--surface)" />
          <rect x="104" y="30" width="74" height="10" rx="3" fill="var(--surface)" />
          <rect x="22" y="46" width="156" height="6" rx="3" fill={catFg} opacity="0.7" />
          <rect x="22" y="56" width="110" height="5" rx="2.5" fill="var(--border-strong)" />
        </>
      )

    // 24. Monthly budget worksheet editor
    case 'monthly-budget-worksheet':
      return (
        <>
          <rect x="14" y="10" width="172" height="58" rx="6" fill="var(--surface-2)" stroke="var(--border)" />
          <text x="22" y="23" fontSize="8" fontWeight="800" fill={catFg}>PLANNED vs ACTUAL</text>
          <rect x="22" y="30" width="12" height="10" rx="2" fill={catFg} />
          <rect x="40" y="32" width="66" height="6" rx="2" fill="var(--border-strong)" />
          <rect x="114" y="32" width="28" height="6" rx="2" fill={catBg} />
          <rect x="148" y="32" width="28" height="6" rx="2" fill={catBg} />
          <rect x="22" y="46" width="12" height="10" rx="2" fill="var(--surface)" stroke={catFg} />
          <rect x="40" y="48" width="58" height="6" rx="2" fill="var(--border-strong)" />
          <rect x="114" y="48" width="28" height="6" rx="2" fill="var(--surface)" />
          <rect x="148" y="48" width="28" height="6" rx="2" fill="var(--surface)" />
        </>
      )

    // 25. Budget spreadsheet builder
    case 'budget-spreadsheet':
    case 'free-budget-spreadsheet':
      return (
        <>
          <rect x="14" y="12" width="172" height="54" rx="5" fill="var(--surface-2)" stroke="var(--border)" />
          <path d="M68 12v54M126 12v54M14 28h172M14 47h172" stroke="var(--border)" />
          <rect x="15" y="13" width="170" height="14" rx="3" fill={catBg} />
          <text x="20" y="23" fontSize="7.5" fontWeight="800" fill={catFg}>ITEM</text>
          <text x="74" y="23" fontSize="7.5" fontWeight="800" fill={catFg}>PLAN</text>
          <text x="132" y="23" fontSize="7.5" fontWeight="800" fill={catFg}>CSV / DIFF</text>
        </>
      )

    // 26. Budget starter bundle
    case 'printable-budget-starter':
    case 'budget-starter-bundle':
      return (
        <>
          <rect x="28" y="14" width="66" height="54" rx="5" fill="var(--surface-2)" stroke="var(--border)" />
          <rect x="106" y="10" width="68" height="58" rx="5" fill="var(--surface)" stroke={catFg} strokeWidth="1.2" />
          <rect x="114" y="18" width="52" height="9" rx="3" fill={catBg} />
          <rect x="114" y="33" width="52" height="5" rx="2" fill="var(--border-strong)" />
          <rect x="114" y="43" width="40" height="5" rx="2" fill="var(--border)" />
          <text x="140" y="61" fontSize="8" fontWeight="800" textAnchor="middle" fill={catFg}>BUNDLE · PDF</text>
        </>
      )

    // 27. Printable 30-day savings challenge
    case 'printable-savings-challenge':
    case '30-day-savings-challenge':
      return (
        <>
          <rect x="20" y="10" width="160" height="58" rx="6" fill="var(--surface-2)" stroke={catFg} strokeWidth="1.2" />
          <text x="28" y="22" fontSize="7.5" fontWeight="800" fill={catFg}>PRINTABLE CHALLENGE</text>
          <path d="M28 28h31v14H28zM65 28h31v14H65z" fill={catBg} stroke={catFg} strokeWidth="0.9" />
          <path d="M102 28h31v14h-31zM139 28h31v14h-31zM28 46h31v14H28zM65 46h31v14H65zM102 46h31v14h-31zM139 46h31v14h-31z" fill="var(--surface)" stroke="var(--border-strong)" />
        </>
      )

    // 28. Printable meal planner
    case 'printable-meal-planner':
    case 'meal-planner-budget-kit':
      return (
        <>
          <rect x="16" y="12" width="104" height="54" rx="5" fill="var(--surface-2)" stroke="var(--border)" />
          <rect x="16" y="12" width="104" height="12" rx="4" fill={catBg} />
          <text x="24" y="21" fontSize="7.5" fontWeight="800" fill={catFg}>MON–SUN MEALS</text>
          <path d="M22 30h88v6H22zM22 42h76v6H22zM22 54h82v6H22z" fill="var(--border-strong)" opacity="0.6" />
          <rect x="128" y="12" width="56" height="54" rx="5" fill={catBg} />
          <text x="156" y="36" fontSize="9" fontWeight="800" textAnchor="middle" fill={catFg}>$85</text>
          <text x="156" y="50" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="var(--text-muted)">GROCERY</text>
        </>
      )

    // 29. Printable debt payoff planner
    case 'printable-debt-payoff':
    case 'debt-payoff-planner':
    default:
      return (
        <>
          <rect x="16" y="12" width="168" height="54" rx="5" fill="var(--surface-2)" stroke={catFg} strokeWidth="1.2" />
          <text x="24" y="25" fontSize="8" fontWeight="800" fill={catFg}>DEBT ROADMAP</text>
          <text x="176" y="25" fontSize="8" fontWeight="700" textAnchor="end" fill="var(--text-muted)">50% PAID</text>
          <rect x="24" y="31" width="152" height="7" rx="3.5" fill="var(--surface)" />
          <rect x="24" y="31" width="76" height="7" rx="3.5" fill={catFg} />
          <rect x="24" y="45" width="44" height="14" rx="4" fill={catBg} />
          <text x="46" y="55" fontSize="7.5" fontWeight="800" textAnchor="middle" fill={catFg}>✓ 25%</text>
          <rect x="74" y="45" width="44" height="14" rx="4" fill={catBg} />
          <text x="96" y="55" fontSize="7.5" fontWeight="800" textAnchor="middle" fill={catFg}>✓ 50%</text>
          <rect x="124" y="45" width="52" height="14" rx="4" fill="var(--surface)" stroke="var(--border)" />
          <text x="150" y="55" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="var(--text-muted)">100%</text>
        </>
      )
  }
}
