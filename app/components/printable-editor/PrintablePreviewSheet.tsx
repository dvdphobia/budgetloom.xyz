'use client'

import React from 'react'
import {
  computeBudgetSummary,
  computeDebtSummary,
  formatMoney,
  generateChallengeTiles,
  getFontFamily,
  resolveSheetColors,
} from '@/lib/printable-editor/calculations'
import type { PrintableEditorState, PrintableTemplateKind } from '@/lib/printable-editor/types'

interface PrintablePreviewSheetProps {
  state: PrintableEditorState
  kind: PrintableTemplateKind
  sheetRef: React.RefObject<HTMLDivElement>
  onToggleItemChecked: (id: string) => void
  onToggleChallengeTile: (index: number) => void
  onToggleDebtMilestone: (index: number) => void
}

const DEBT_MILESTONES = [
  { label: '10% Paid', pct: 10 },
  { label: '25% Paid', pct: 25 },
  { label: '50% Halfway', pct: 50 },
  { label: '75% Paid', pct: 75 },
  { label: '90% Almost!', pct: 90 },
  { label: '100% Debt-Free', pct: 100 },
]

export default function PrintablePreviewSheet({
  state,
  kind,
  sheetRef,
  onToggleItemChecked,
  onToggleChallengeTile,
  onToggleDebtMilestone,
}: PrintablePreviewSheetProps) {
  const colors = resolveSheetColors(
    state.themeId,
    state.accentColor,
    state.useCustomAccent,
    state.inkMode
  )
  const fontFamily = getFontFamily(state.font)
  const isInkSaver = state.inkMode === 'ink-saver'
  const isLandscape = state.orientation === 'landscape'
  const periodLabel = [state.month, state.year].filter(Boolean).join(' ')
  const blankCount = state.sections.showBlankRows ? Math.max(0, Math.min(12, state.extraBlankRows)) : 0

  // Aspect-friendly width sizing for crisp preview & 1:1 export match
  const sheetWidthPx = isLandscape ? 920 : 720
  const minHeightPx = isLandscape
    ? (state.paperSize === 'a4' ? 650 : 710)
    : (state.paperSize === 'a4' ? 1018 : 932)

  return (
    <div className="printable-sheet-stage" data-orientation={state.orientation} data-paper={state.paperSize}>
      <div
        ref={sheetRef}
        className="printable-sheet-page"
        style={{
          width: `${sheetWidthPx}px`,
          minHeight: `${minHeightPx}px`,
          backgroundColor: colors.pageBg,
          color: colors.text,
          fontFamily,
          borderColor: colors.border,
          padding: isLandscape ? '28px 32px 24px' : '32px 34px 26px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Top Accent Strip */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: isInkSaver ? '3px' : '8px',
            backgroundColor: colors.accent,
          }}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Sheet Header */}
          <header
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: '16px',
              paddingBottom: '12px',
              borderBottom: `1.5px solid ${colors.border}`,
            }}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.09em',
                  textTransform: 'uppercase',
                  color: isInkSaver ? colors.muted : colors.accent,
                  marginBottom: '4px',
                }}
              >
                BudgetLoom · {state.paperSize === 'a4' ? 'A4' : 'US Letter'} · {isLandscape ? 'Landscape' : 'Portrait'}
              </div>
              <h2
                style={{
                  margin: 0,
                  fontSize: '24px',
                  lineHeight: 1.15,
                  fontWeight: 800,
                  letterSpacing: '-0.025em',
                  color: colors.text,
                  wordBreak: 'break-word',
                }}
              >
                {state.title || 'Untitled Sheet'}
              </h2>
              {state.subtitle && (
                <p
                  style={{
                    margin: '5px 0 0',
                    fontSize: '12px',
                    lineHeight: 1.45,
                    color: colors.muted,
                  }}
                >
                  {state.subtitle}
                </p>
              )}
            </div>

            {state.sections.showMeta && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '5px',
                  minWidth: '175px',
                  padding: '9px 11px',
                  borderRadius: '10px',
                  backgroundColor: colors.surface,
                  border: `1px solid ${colors.border}`,
                  fontSize: '11px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                  <span style={{ color: colors.muted, fontWeight: 600 }}>Period</span>
                  <strong style={{ color: colors.text }}>{periodLabel || '________'}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                  <span style={{ color: colors.muted, fontWeight: 600 }}>Name</span>
                  <strong style={{ color: colors.text }}>{state.ownerName || '____________'}</strong>
                </div>
                {state.startDate && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                    <span style={{ color: colors.muted, fontWeight: 600 }}>Start</span>
                    <strong style={{ color: colors.text }}>{state.startDate}</strong>
                  </div>
                )}
              </div>
            )}
          </header>

          {/* Body per template kind */}
          {kind === 'savings-challenge' && (
            <SavingsChallengeBody
              state={state}
              colors={colors}
              isInkSaver={isInkSaver}
              isLandscape={isLandscape}
              onToggleTile={onToggleChallengeTile}
            />
          )}

          {kind === 'debt-payoff' && (
            <DebtPayoffBody
              state={state}
              colors={colors}
              isInkSaver={isInkSaver}
              blankCount={blankCount}
              onToggleMilestone={onToggleDebtMilestone}
            />
          )}

          {kind === 'meal-planner' && (
            <MealPlannerBody
              state={state}
              colors={colors}
              isInkSaver={isInkSaver}
              blankCount={blankCount}
              onToggleItem={onToggleItemChecked}
            />
          )}

          {(kind === 'budget' || kind === 'spreadsheet') && (
            <BudgetBody
              state={state}
              kind={kind}
              colors={colors}
              isInkSaver={isInkSaver}
              blankCount={blankCount}
              onToggleItem={onToggleItemChecked}
            />
          )}

          {/* Notes section */}
          {state.sections.showNotes && (
            <section
              style={{
                borderRadius: '10px',
                border: `1px solid ${colors.border}`,
                backgroundColor: colors.surface,
                padding: '11px 14px',
              }}
            >
              <div
                style={{
                  fontSize: '10.5px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: isInkSaver ? colors.text : colors.accentDark,
                  marginBottom: '5px',
                }}
              >
                {state.notesHeading || 'Notes'}
              </div>
              {state.notesText ? (
                <p
                  style={{
                    margin: 0,
                    fontSize: '11.5px',
                    lineHeight: 1.5,
                    color: colors.muted,
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {state.notesText}
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '6px' }}>
                  <div style={{ borderBottom: `1px dashed ${colors.border}` }} />
                  <div style={{ borderBottom: `1px dashed ${colors.border}` }} />
                </div>
              )}
            </section>
          )}
        </div>

        {/* Clean BudgetLoom Footer (never any sponsor!) */}
        {state.sections.showFooter && (
          <footer
            style={{
              marginTop: '18px',
              paddingTop: '9px',
              borderTop: `1px solid ${colors.border}`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '9.5px',
              color: colors.muted,
            }}
          >
            <span>BudgetLoom · budgetloom.xyz</span>
            <span>Personal use printable · Customized in browser</span>
          </footer>
        )}
      </div>
    </div>
  )
}

function SummaryCard({
  label,
  value,
  sub,
  colors,
  highlight = false,
  isInkSaver = false,
}: {
  label: string
  value: string
  sub?: string
  colors: ReturnType<typeof resolveSheetColors>
  highlight?: boolean
  isInkSaver?: boolean
}) {
  return (
    <div
      style={{
        padding: '10px 12px',
        borderRadius: '10px',
        border: `1px solid ${highlight && !isInkSaver ? colors.accent : colors.border}`,
        backgroundColor: highlight && !isInkSaver ? colors.accentSoft : colors.surface,
      }}
    >
      <div
        style={{
          fontSize: '9.5px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          color: colors.muted,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: '17px',
          fontWeight: 800,
          letterSpacing: '-0.02em',
          color: highlight && !isInkSaver ? colors.accentDark : colors.text,
          marginTop: '2px',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {value}
      </div>
      {sub && (
        <div style={{ fontSize: '9.5px', color: colors.muted, marginTop: '2px' }}>{sub}</div>
      )}
    </div>
  )
}

function BudgetBody({
  state,
  kind,
  colors,
  isInkSaver,
  blankCount,
  onToggleItem,
}: {
  state: PrintableEditorState
  kind: 'budget' | 'spreadsheet'
  colors: ReturnType<typeof resolveSheetColors>
  isInkSaver: boolean
  blankCount: number
  onToggleItem: (id: string) => void
}) {
  const summary = computeBudgetSummary(state)
  const isSpreadsheet = kind === 'spreadsheet'
  const c = state.currency

  const splitRows = [
    { key: 'Needs', ...summary.splitBuckets.needs },
    { key: 'Wants', ...summary.splitBuckets.wants },
    { key: 'Savings & Debt', ...summary.splitBuckets.savings },
  ]

  return (
    <>
      {state.sections.showSummary && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '9px' }}>
          <SummaryCard
            label="Total Income"
            value={formatMoney(summary.totalIncome, c)}
            sub={state.otherIncome > 0 ? `Includes ${formatMoney(state.otherIncome, c)} extra` : 'Monthly take-home'}
            colors={colors}
            isInkSaver={isInkSaver}
          />
          <SummaryCard
            label="Planned Total"
            value={formatMoney(summary.totalPlanned, c)}
            sub={`${summary.totalIncome > 0 ? Math.round((summary.totalPlanned / summary.totalIncome) * 100) : 0}% of income`}
            colors={colors}
            isInkSaver={isInkSaver}
          />
          <SummaryCard
            label="Actual Spent"
            value={formatMoney(summary.totalActual, c)}
            sub={`${state.items.filter(i => i.checked).length}/${state.items.length} checked`}
            colors={colors}
            isInkSaver={isInkSaver}
          />
          <SummaryCard
            label="Cash Remaining"
            value={formatMoney(summary.remainingActual, c)}
            sub={`Planned left: ${formatMoney(summary.remainingPlanned, c)}`}
            colors={colors}
            highlight
            isInkSaver={isInkSaver}
          />
        </div>
      )}

      {state.sections.showSplitGuide && !isSpreadsheet && (
        <div
          style={{
            padding: '10px 12px',
            borderRadius: '10px',
            border: `1px solid ${colors.border}`,
            backgroundColor: colors.surface,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '7px' }}>
            <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: colors.muted }}>
              {state.splitMode === '50-30-20' ? '50 / 30 / 20 Guideline Check' : `Custom Split (${state.splitNeeds}/${state.splitWants}/${state.splitSavings})`}
            </span>
            <span style={{ fontSize: '10px', color: colors.muted }}>Target vs. Planned</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
            {splitRows.map(row => {
              const pctOfTarget = row.targetAmount > 0 ? Math.min(100, Math.round((row.planned / row.targetAmount) * 100)) : 0
              const isOver = row.planned > row.targetAmount + 0.01 && row.key !== 'Savings & Debt'
              return (
                <div key={row.key}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10.5px', fontWeight: 600 }}>
                    <span>{row.key} ({row.targetPct}%)</span>
                    <span style={{ color: isOver && !isInkSaver ? '#b91c1c' : colors.text, fontVariantNumeric: 'tabular-nums' }}>
                      {formatMoney(row.planned, c)} / {formatMoney(row.targetAmount, c)}
                    </span>
                  </div>
                  <div
                    style={{
                      height: '6px',
                      borderRadius: '999px',
                      backgroundColor: colors.border,
                      marginTop: '4px',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${pctOfTarget}%`,
                        height: '100%',
                        borderRadius: '999px',
                        backgroundColor: isOver && !isInkSaver ? '#dc2626' : colors.accent,
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Main Budget / Spreadsheet Table */}
      <div style={{ border: `1px solid ${colors.border}`, borderRadius: '10px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: isSpreadsheet ? '11px' : '11.5px' }}>
          <thead>
            <tr style={{ backgroundColor: colors.tableHeaderBg, color: colors.tableHeaderText }}>
              {isSpreadsheet && <th style={{ padding: '8px 7px', textAlign: 'center', width: '28px', fontWeight: 700 }}>#</th>}
              <th style={{ padding: '8px 10px', textAlign: 'left', fontWeight: 700 }}>Category</th>
              <th style={{ padding: '8px 10px', textAlign: 'left', fontWeight: 700 }}>Line Item</th>
              <th style={{ padding: '8px 8px', textAlign: 'center', fontWeight: 700, width: '62px' }}>Due</th>
              <th style={{ padding: '8px 10px', textAlign: 'right', fontWeight: 700, width: '88px' }}>Planned</th>
              <th style={{ padding: '8px 10px', textAlign: 'right', fontWeight: 700, width: '88px' }}>Actual</th>
              <th style={{ padding: '8px 10px', textAlign: 'right', fontWeight: 700, width: '84px' }}>Diff</th>
              {isSpreadsheet && <th style={{ padding: '8px 8px', textAlign: 'left', fontWeight: 700, width: '115px' }}>Notes</th>}
              <th style={{ padding: '8px 8px', textAlign: 'center', fontWeight: 700, width: '44px' }}>Done</th>
            </tr>
          </thead>
          <tbody>
            {state.items.map((item, idx) => {
              const planned = Number(item.planned) || 0
              const actual = Number(item.actual) || 0
              const diff = planned - actual
              const over = diff < -0.005
              return (
                <tr
                  key={item.id}
                  style={{
                    backgroundColor: idx % 2 === 1 ? colors.stripeBg : colors.pageBg,
                    borderTop: `1px solid ${colors.border}`,
                  }}
                >
                  {isSpreadsheet && (
                    <td style={{ padding: '7px 6px', textAlign: 'center', color: colors.muted, fontSize: '10px', borderRight: `1px solid ${colors.border}` }}>
                      {idx + 1}
                    </td>
                  )}
                  <td style={{ padding: '7px 10px', color: colors.muted, fontWeight: 600, fontSize: '10.5px', borderRight: isSpreadsheet ? `1px solid ${colors.border}` : 'none' }}>
                    {item.category}
                  </td>
                  <td style={{ padding: '7px 10px', fontWeight: 600, color: colors.text, borderRight: isSpreadsheet ? `1px solid ${colors.border}` : 'none' }}>
                    {item.label}
                  </td>
                  <td style={{ padding: '7px 8px', textAlign: 'center', color: colors.muted, fontSize: '10.5px', borderRight: isSpreadsheet ? `1px solid ${colors.border}` : 'none' }}>
                    {item.dueDate || '—'}
                  </td>
                  <td style={{ padding: '7px 10px', textAlign: 'right', fontVariantNumeric: 'tabular-nums', borderRight: isSpreadsheet ? `1px solid ${colors.border}` : 'none' }}>
                    {formatMoney(planned, c)}
                  </td>
                  <td style={{ padding: '7px 10px', textAlign: 'right', fontVariantNumeric: 'tabular-nums', borderRight: isSpreadsheet ? `1px solid ${colors.border}` : 'none' }}>
                    {actual === 0 && planned > 0 ? '—' : formatMoney(actual, c)}
                  </td>
                  <td
                    style={{
                      padding: '7px 10px',
                      textAlign: 'right',
                      fontVariantNumeric: 'tabular-nums',
                      fontWeight: 600,
                      color: over && !isInkSaver ? '#dc2626' : colors.muted,
                      borderRight: isSpreadsheet ? `1px solid ${colors.border}` : 'none',
                    }}
                  >
                    {actual === 0 && planned > 0 ? '—' : formatMoney(diff, c)}
                  </td>
                  {isSpreadsheet && (
                    <td style={{ padding: '7px 8px', color: colors.muted, fontSize: '10px', borderRight: `1px solid ${colors.border}` }}>
                      {item.notes || ''}
                    </td>
                  )}
                  <td style={{ padding: '6px 8px', textAlign: 'center' }}>
                    <button
                      type="button"
                      className="pe-sheet-check-btn"
                      onClick={() => onToggleItem(item.id)}
                      aria-label={`Mark ${item.label} as ${item.checked ? 'not done' : 'done'}`}
                      aria-pressed={Boolean(item.checked)}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: '16px',
                          height: '16px',
                          borderRadius: '4px',
                          border: `1.5px solid ${item.checked ? colors.accent : colors.checkboxBorder}`,
                          backgroundColor: item.checked ? colors.accent : 'transparent',
                          color: colors.accentText,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '10px',
                          fontWeight: 800,
                          lineHeight: 1,
                        }}
                      >
                        {item.checked ? '✓' : ''}
                      </span>
                    </button>
                  </td>
                </tr>
              )
            })}

            {/* Extra writable blank rows for pen-and-paper printing */}
            {Array.from({ length: blankCount }, (_, i) => (
              <tr
                key={`blank-${i}`}
                style={{
                  backgroundColor: (state.items.length + i) % 2 === 1 ? colors.stripeBg : colors.pageBg,
                  borderTop: `1px solid ${colors.border}`,
                  height: '28px',
                }}
              >
                {isSpreadsheet && (
                  <td style={{ padding: '7px 6px', textAlign: 'center', color: colors.muted, fontSize: '10px', borderRight: `1px solid ${colors.border}` }}>
                    {state.items.length + i + 1}
                  </td>
                )}
                <td style={{ padding: '7px 10px', borderRight: isSpreadsheet ? `1px solid ${colors.border}` : 'none' }}>&nbsp;</td>
                <td style={{ padding: '7px 10px', borderRight: isSpreadsheet ? `1px solid ${colors.border}` : 'none' }}>&nbsp;</td>
                <td style={{ padding: '7px 8px', borderRight: isSpreadsheet ? `1px solid ${colors.border}` : 'none' }}>&nbsp;</td>
                <td style={{ padding: '7px 10px', borderRight: isSpreadsheet ? `1px solid ${colors.border}` : 'none' }}>&nbsp;</td>
                <td style={{ padding: '7px 10px', borderRight: isSpreadsheet ? `1px solid ${colors.border}` : 'none' }}>&nbsp;</td>
                <td style={{ padding: '7px 10px', borderRight: isSpreadsheet ? `1px solid ${colors.border}` : 'none' }}>&nbsp;</td>
                {isSpreadsheet && <td style={{ padding: '7px 8px', borderRight: `1px solid ${colors.border}` }}>&nbsp;</td>}
                <td style={{ padding: '6px 8px', textAlign: 'center' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      width: '15px',
                      height: '15px',
                      borderRadius: '4px',
                      border: `1.5px solid ${colors.checkboxBorder}`,
                    }}
                  />
                </td>
              </tr>
            ))}

            {/* Totals Row */}
            <tr
              style={{
                backgroundColor: colors.accentSoft,
                borderTop: `2px solid ${colors.accent}`,
                fontWeight: 800,
              }}
            >
              {isSpreadsheet && <td style={{ padding: '9px 6px' }} />}
              <td colSpan={3} style={{ padding: '9px 10px', color: isInkSaver ? colors.text : colors.accentDark }}>
                TOTAL ALLOCATED ({state.items.length} items)
              </td>
              <td style={{ padding: '9px 10px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                {formatMoney(summary.totalPlanned, c)}
              </td>
              <td style={{ padding: '9px 10px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                {formatMoney(summary.totalActual, c)}
              </td>
              <td style={{ padding: '9px 10px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                {formatMoney(summary.totalPlanned - summary.totalActual, c)}
              </td>
              {isSpreadsheet && <td style={{ padding: '9px 8px', fontSize: '10px', color: colors.muted }}>Auto-summed</td>}
              <td />
            </tr>
          </tbody>
        </table>
      </div>
    </>
  )
}

function SavingsChallengeBody({
  state,
  colors,
  isInkSaver,
  isLandscape,
  onToggleTile,
}: {
  state: PrintableEditorState
  colors: ReturnType<typeof resolveSheetColors>
  isInkSaver: boolean
  isLandscape: boolean
  onToggleTile: (index: number) => void
}) {
  const tiles = generateChallengeTiles(
    state.challengeGoal,
    state.challengeLength,
    state.challengeUnit,
    state.challengeStyle,
    state.challengeSeed,
    state.completedTileIndices
  )
  const totalGoal = tiles.reduce((s, t) => s + t.amount, 0)
  const savedSoFar = tiles.filter(t => t.completed).reduce((s, t) => s + t.amount, 0)
  const completedCount = tiles.filter(t => t.completed).length
  const pct = totalGoal > 0 ? Math.min(100, Math.round((savedSoFar / totalGoal) * 100)) : 0
  const c = state.currency

  const cols = isLandscape
    ? (tiles.length <= 20 ? 5 : tiles.length <= 36 ? 6 : tiles.length <= 56 ? 8 : 10)
    : (tiles.length <= 16 ? 4 : tiles.length <= 35 ? 5 : tiles.length <= 60 ? 6 : 8)

  const compact = tiles.length > 42

  return (
    <>
      {state.sections.showSummary && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '9px' }}>
          <SummaryCard
            label="Target Goal"
            value={formatMoney(totalGoal, c)}
            sub={`${tiles.length} ${state.challengeUnit}`}
            colors={colors}
            highlight
            isInkSaver={isInkSaver}
          />
          <SummaryCard
            label="Saved So Far"
            value={formatMoney(savedSoFar, c)}
            sub={`${completedCount} of ${tiles.length} done`}
            colors={colors}
            isInkSaver={isInkSaver}
          />
          <SummaryCard
            label="Remaining"
            value={formatMoney(Math.max(0, totalGoal - savedSoFar), c)}
            sub={`${tiles.length - completedCount} steps left`}
            colors={colors}
            isInkSaver={isInkSaver}
          />
          <SummaryCard
            label="Deposit Style"
            value={state.challengeStyle.charAt(0).toUpperCase() + state.challengeStyle.slice(1)}
            sub={`Avg ${formatMoney(tiles.length ? totalGoal / tiles.length : 0, c)}`}
            colors={colors}
            isInkSaver={isInkSaver}
          />
        </div>
      )}

      {state.sections.showProgress && (
        <div
          style={{
            padding: '10px 12px',
            borderRadius: '10px',
            border: `1px solid ${colors.border}`,
            backgroundColor: colors.surface,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: 700, marginBottom: '6px' }}>
            <span>Challenge Progress</span>
            <span style={{ color: isInkSaver ? colors.text : colors.accentDark }}>{pct}% Complete</span>
          </div>
          <div style={{ height: '10px', borderRadius: '999px', backgroundColor: colors.border, overflow: 'hidden' }}>
            <div style={{ width: `${pct}%`, height: '100%', backgroundColor: colors.accent, borderRadius: '999px', transition: 'width 150ms ease' }} />
          </div>
        </div>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          gap: compact ? '6px' : '8px',
        }}
      >
        {tiles.map(tile => {
          const isDone = tile.completed
          return (
            <button
              key={tile.index}
              type="button"
              onClick={() => onToggleTile(tile.index)}
              aria-pressed={isDone}
              aria-label={`${tile.label}: ${tile.amount > 0 ? formatMoney(tile.amount, c) : 'blank'}${isDone ? ', completed' : ''}`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: compact ? '2px' : '4px',
                padding: compact ? '7px 4px' : '11px 6px',
                borderRadius: compact ? '7px' : '10px',
                border: `1.5px solid ${isDone ? colors.accent : colors.border}`,
                backgroundColor: isDone
                  ? (isInkSaver ? '#e5e7eb' : colors.accentSoft)
                  : colors.pageBg,
                color: colors.text,
                cursor: 'pointer',
                position: 'relative',
                fontFamily: 'inherit',
              }}
            >
              <span
                style={{
                  fontSize: compact ? '8.5px' : '9.5px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  color: colors.muted,
                }}
              >
                {tile.label}
              </span>
              <span
                style={{
                  fontSize: compact ? '11.5px' : '14.5px',
                  fontWeight: 800,
                  color: isDone && !isInkSaver ? colors.accentDark : colors.text,
                  fontVariantNumeric: 'tabular-nums',
                  textDecoration: isDone ? 'line-through' : 'none',
                  opacity: isDone ? 0.8 : 1,
                }}
              >
                {tile.amount > 0 ? formatMoney(tile.amount, c) : `${c}____`}
              </span>
              {isDone && (
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '4px',
                    right: '5px',
                    fontSize: '9px',
                    fontWeight: 800,
                    color: isInkSaver ? colors.text : colors.accent,
                  }}
                >
                  ✓
                </span>
              )}
            </button>
          )
        })}
      </div>
    </>
  )
}

function DebtPayoffBody({
  state,
  colors,
  isInkSaver,
  blankCount,
  onToggleMilestone,
}: {
  state: PrintableEditorState
  colors: ReturnType<typeof resolveSheetColors>
  isInkSaver: boolean
  blankCount: number
  onToggleMilestone: (index: number) => void
}) {
  const summary = computeDebtSummary(state.debts, state.extraDebtPayment, state.debtStrategy)
  const c = state.currency
  const paidPct = summary.totalStarting > 0
    ? Math.min(100, Math.round((summary.totalPaid / summary.totalStarting) * 100))
    : 0
  const payoffLabel = summary.estimatedMonths === null
    ? 'Increase payment'
    : summary.estimatedMonths === 0
      ? 'Paid off!'
      : `${summary.estimatedMonths} mo`

  return (
    <>
      {state.sections.showSummary && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '9px' }}>
          <SummaryCard
            label="Remaining Debt"
            value={formatMoney(summary.totalRemaining, c)}
            sub={`Started at ${formatMoney(summary.totalStarting, c)}`}
            colors={colors}
            highlight
            isInkSaver={isInkSaver}
          />
          <SummaryCard
            label="Paid Off"
            value={formatMoney(summary.totalPaid, c)}
            sub={`${paidPct}% eliminated`}
            colors={colors}
            isInkSaver={isInkSaver}
          />
          <SummaryCard
            label="Monthly Payment"
            value={formatMoney(summary.monthlyBudget, c)}
            sub={`Min ${formatMoney(summary.totalMinimums, c)} + ${formatMoney(state.extraDebtPayment, c)} extra`}
            colors={colors}
            isInkSaver={isInkSaver}
          />
          <SummaryCard
            label={state.debtStrategy === 'snowball' ? 'Snowball Est.' : 'Avalanche Est.'}
            value={payoffLabel}
            sub={summary.estimatedInterest !== null ? `Est. interest ${formatMoney(summary.estimatedInterest, c)}` : 'Avg APR ' + summary.weightedApr.toFixed(1) + '%'}
            colors={colors}
            isInkSaver={isInkSaver}
          />
        </div>
      )}

      {state.sections.showProgress && (
        <div style={{ padding: '10px 12px', borderRadius: '10px', border: `1px solid ${colors.border}`, backgroundColor: colors.surface }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: 700, marginBottom: '5px' }}>
            <span>Strategy: {state.debtStrategy === 'snowball' ? 'Snowball (Smallest Balance First)' : 'Avalanche (Highest APR First)'}</span>
            <span style={{ color: isInkSaver ? colors.text : colors.accentDark }}>{paidPct}% Paid Off</span>
          </div>
          <div style={{ height: '9px', borderRadius: '999px', backgroundColor: colors.border, overflow: 'hidden' }}>
            <div style={{ width: `${paidPct}%`, height: '100%', backgroundColor: colors.accent, borderRadius: '999px' }} />
          </div>
        </div>
      )}

      <div style={{ border: `1px solid ${colors.border}`, borderRadius: '10px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11.5px' }}>
          <thead>
            <tr style={{ backgroundColor: colors.tableHeaderBg, color: colors.tableHeaderText }}>
              <th style={{ padding: '8px 8px', textAlign: 'center', width: '44px' }}>Order</th>
              <th style={{ padding: '8px 10px', textAlign: 'left' }}>Debt Account</th>
              <th style={{ padding: '8px 8px', textAlign: 'right', width: '88px' }}>Starting</th>
              <th style={{ padding: '8px 8px', textAlign: 'right', width: '82px' }}>Paid</th>
              <th style={{ padding: '8px 8px', textAlign: 'right', width: '90px' }}>Remaining</th>
              <th style={{ padding: '8px 8px', textAlign: 'right', width: '62px' }}>APR</th>
              <th style={{ padding: '8px 8px', textAlign: 'right', width: '74px' }}>Min</th>
              <th style={{ padding: '8px 8px', textAlign: 'center', width: '56px' }}>Due</th>
            </tr>
          </thead>
          <tbody>
            {summary.orderedDebts.map((debt, idx) => (
              <tr
                key={debt.id}
                style={{
                  backgroundColor: idx % 2 === 1 ? colors.stripeBg : colors.pageBg,
                  borderTop: `1px solid ${colors.border}`,
                }}
              >
                <td style={{ padding: '8px 8px', textAlign: 'center', fontWeight: 800, color: isInkSaver ? colors.text : colors.accentDark }}>
                  #{debt.priority}
                </td>
                <td style={{ padding: '8px 10px', fontWeight: 700 }}>{debt.name}</td>
                <td style={{ padding: '8px 8px', textAlign: 'right', fontVariantNumeric: 'tabular-nums', color: colors.muted }}>
                  {formatMoney(debt.balance, c)}
                </td>
                <td style={{ padding: '8px 8px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                  {formatMoney(debt.paid, c)}
                </td>
                <td style={{ padding: '8px 8px', textAlign: 'right', fontVariantNumeric: 'tabular-nums', fontWeight: 700 }}>
                  {formatMoney(debt.remaining, c)}
                </td>
                <td style={{ padding: '8px 8px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                  {debt.apr.toFixed(1)}%
                </td>
                <td style={{ padding: '8px 8px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                  {formatMoney(debt.minimum, c)}
                </td>
                <td style={{ padding: '8px 8px', textAlign: 'center', color: colors.muted, fontSize: '10.5px' }}>
                  {debt.dueDate || '—'}
                </td>
              </tr>
            ))}
            {Array.from({ length: blankCount }, (_, i) => (
              <tr key={`debt-blank-${i}`} style={{ borderTop: `1px solid ${colors.border}`, height: '28px' }}>
                <td style={{ padding: '7px 8px', textAlign: 'center', color: colors.muted }}>#{summary.orderedDebts.length + i + 1}</td>
                <td /><td /><td /><td /><td /><td /><td />
              </tr>
            ))}
            <tr style={{ backgroundColor: colors.accentSoft, borderTop: `2px solid ${colors.accent}`, fontWeight: 800 }}>
              <td colSpan={2} style={{ padding: '9px 10px', color: isInkSaver ? colors.text : colors.accentDark }}>
                TOTALS ({summary.orderedDebts.length} accounts)
              </td>
              <td style={{ padding: '9px 8px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{formatMoney(summary.totalStarting, c)}</td>
              <td style={{ padding: '9px 8px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{formatMoney(summary.totalPaid, c)}</td>
              <td style={{ padding: '9px 8px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{formatMoney(summary.totalRemaining, c)}</td>
              <td style={{ padding: '9px 8px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{summary.weightedApr.toFixed(1)}%</td>
              <td style={{ padding: '9px 8px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{formatMoney(summary.totalMinimums, c)}</td>
              <td />
            </tr>
          </tbody>
        </table>
      </div>

      {state.sections.showMilestones && (
        <div style={{ padding: '10px 12px', borderRadius: '10px', border: `1px solid ${colors.border}`, backgroundColor: colors.surface }}>
          <div style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: colors.muted, marginBottom: '8px' }}>
            Payoff Milestones (Check off as you hit each mark)
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '7px' }}>
            {DEBT_MILESTONES.map((m, idx) => {
              const checked = state.completedMilestones.includes(idx)
              const targetPaid = (summary.totalStarting * m.pct) / 100
              return (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => onToggleMilestone(idx)}
                  aria-pressed={checked}
                  style={{
                    padding: '8px 6px',
                    borderRadius: '8px',
                    border: `1.5px solid ${checked ? colors.accent : colors.border}`,
                    backgroundColor: checked ? (isInkSaver ? '#e5e7eb' : colors.accentSoft) : colors.pageBg,
                    color: colors.text,
                    cursor: 'pointer',
                    textAlign: 'center',
                    fontFamily: 'inherit',
                  }}
                >
                  <div style={{ fontSize: '10.5px', fontWeight: 800, color: checked && !isInkSaver ? colors.accentDark : colors.text }}>
                    {checked ? '✓ ' : ''}{m.label}
                  </div>
                  <div style={{ fontSize: '9.5px', color: colors.muted, marginTop: '2px', fontVariantNumeric: 'tabular-nums' }}>
                    {formatMoney(targetPaid, c)}
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </>
  )
}

function MealPlannerBody({
  state,
  colors,
  isInkSaver,
  blankCount,
  onToggleItem,
}: {
  state: PrintableEditorState
  colors: ReturnType<typeof resolveSheetColors>
  isInkSaver: boolean
  blankCount: number
  onToggleItem: (id: string) => void
}) {
  const c = state.currency
  const estimated = state.items.reduce((s, i) => s + (Number(i.planned) || 0), 0)
  const actual = state.items.reduce((s, i) => s + (Number(i.actual) || 0), 0)
  const remaining = (Number(state.groceryBudget) || 0) - (actual > 0 ? actual : estimated)

  return (
    <>
      {state.sections.showSummary && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '9px' }}>
          <SummaryCard label="Grocery Budget" value={formatMoney(state.groceryBudget, c)} sub="Weekly cap" colors={colors} isInkSaver={isInkSaver} />
          <SummaryCard label="Estimated Cart" value={formatMoney(estimated, c)} sub={`${state.items.length} grocery lines`} colors={colors} isInkSaver={isInkSaver} />
          <SummaryCard label="Actual Spent" value={formatMoney(actual, c)} sub={`${state.items.filter(i => i.checked).length} bought`} colors={colors} isInkSaver={isInkSaver} />
          <SummaryCard label="Budget Left" value={formatMoney(remaining, c)} sub={remaining >= 0 ? 'On track' : 'Over budget'} colors={colors} highlight isInkSaver={isInkSaver} />
        </div>
      )}

      {state.sections.showMealGrid && (
        <div style={{ border: `1px solid ${colors.border}`, borderRadius: '10px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px' }}>
            <thead>
              <tr style={{ backgroundColor: colors.tableHeaderBg, color: colors.tableHeaderText }}>
                <th style={{ padding: '7px 10px', textAlign: 'left', width: '92px' }}>Day</th>
                <th style={{ padding: '7px 10px', textAlign: 'left' }}>Breakfast</th>
                <th style={{ padding: '7px 10px', textAlign: 'left' }}>Lunch</th>
                <th style={{ padding: '7px 10px', textAlign: 'left' }}>Dinner</th>
              </tr>
            </thead>
            <tbody>
              {state.meals.map((meal, idx) => (
                <tr key={meal.day + idx} style={{ backgroundColor: idx % 2 === 1 ? colors.stripeBg : colors.pageBg, borderTop: `1px solid ${colors.border}` }}>
                  <td style={{ padding: '6px 10px', fontWeight: 700, color: isInkSaver ? colors.text : colors.accentDark }}>{meal.day}</td>
                  <td style={{ padding: '6px 10px' }}>{meal.breakfast || '—'}</td>
                  <td style={{ padding: '6px 10px' }}>{meal.lunch || '—'}</td>
                  <td style={{ padding: '6px 10px', fontWeight: 500 }}>{meal.dinner || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {state.sections.showGroceryList && (
        <div style={{ border: `1px solid ${colors.border}`, borderRadius: '10px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px' }}>
            <thead>
              <tr style={{ backgroundColor: colors.accentSoft, color: isInkSaver ? colors.text : colors.accentDark }}>
                <th style={{ padding: '7px 10px', textAlign: 'left', width: '95px' }}>Aisle / Group</th>
                <th style={{ padding: '7px 10px', textAlign: 'left' }}>Grocery Item</th>
                <th style={{ padding: '7px 10px', textAlign: 'right', width: '80px' }}>Est.</th>
                <th style={{ padding: '7px 10px', textAlign: 'right', width: '80px' }}>Actual</th>
                <th style={{ padding: '7px 8px', textAlign: 'center', width: '48px' }}>Got It</th>
              </tr>
            </thead>
            <tbody>
              {state.items.map((item, idx) => (
                <tr key={item.id} style={{ backgroundColor: idx % 2 === 1 ? colors.stripeBg : colors.pageBg, borderTop: `1px solid ${colors.border}` }}>
                  <td style={{ padding: '6px 10px', color: colors.muted, fontWeight: 600 }}>{item.category}</td>
                  <td style={{ padding: '6px 10px', fontWeight: 600, textDecoration: item.checked ? 'line-through' : 'none', opacity: item.checked ? 0.65 : 1 }}>
                    {item.label}
                  </td>
                  <td style={{ padding: '6px 10px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{formatMoney(item.planned, c, true)}</td>
                  <td style={{ padding: '6px 10px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                    {item.actual > 0 ? formatMoney(item.actual, c, true) : '—'}
                  </td>
                  <td style={{ padding: '5px 8px', textAlign: 'center' }}>
                    <button
                      type="button"
                      className="pe-sheet-check-btn"
                      onClick={() => onToggleItem(item.id)}
                      aria-label={`Toggle ${item.label}`}
                      aria-pressed={Boolean(item.checked)}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: '15px',
                          height: '15px',
                          borderRadius: '4px',
                          border: `1.5px solid ${item.checked ? colors.accent : colors.checkboxBorder}`,
                          backgroundColor: item.checked ? colors.accent : 'transparent',
                          color: colors.accentText,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '9.5px',
                          fontWeight: 800,
                        }}
                      >
                        {item.checked ? '✓' : ''}
                      </span>
                    </button>
                  </td>
                </tr>
              ))}
              {Array.from({ length: blankCount }, (_, i) => (
                <tr key={`g-blank-${i}`} style={{ borderTop: `1px solid ${colors.border}`, height: '25px' }}>
                  <td /><td /><td /><td />
                  <td style={{ textAlign: 'center' }}>
                    <span style={{ display: 'inline-block', width: '14px', height: '14px', borderRadius: '4px', border: `1.5px solid ${colors.checkboxBorder}` }} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {state.sections.showPantryNotes && state.pantryItems.length > 0 && (
        <div style={{ padding: '9px 12px', borderRadius: '10px', border: `1px solid ${colors.border}`, backgroundColor: colors.surface }}>
          <div style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: colors.muted, marginBottom: '6px' }}>
            Already In Pantry / Freezer (Use First)
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {state.pantryItems.map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                style={{
                  fontSize: '10.5px',
                  padding: '3px 9px',
                  borderRadius: '999px',
                  border: `1px solid ${colors.border}`,
                  backgroundColor: colors.pageBg,
                  color: colors.text,
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
