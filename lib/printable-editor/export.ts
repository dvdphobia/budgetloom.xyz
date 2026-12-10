'use client'

import {
  computeBudgetSummary,
  computeDebtSummary,
  generateChallengeTiles,
  resolveSheetColors,
} from './calculations'
import type { PngPreset, PrintableEditorState, PrintableTemplateKind } from './types'

function sanitizeFilename(title: string, fallback: string): string {
  const clean = (title || fallback)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64)
  return clean || fallback
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  window.setTimeout(() => URL.revokeObjectURL(url), 1500)
}

function triggerDataUrlDownload(dataUrl: string, filename: string): void {
  const link = document.createElement('a')
  link.href = dataUrl
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

function csvCell(value: string | number | boolean | undefined | null): string {
  const raw = value === null || value === undefined ? '' : String(value)
  if (/[",\r\n]/.test(raw)) {
    return `"${raw.replace(/"/g, '""')}"`
  }
  return raw
}

function csvRow(cells: (string | number | boolean | undefined | null)[]): string {
  return cells.map(csvCell).join(',')
}

export function buildCsvContent(state: PrintableEditorState, kind: PrintableTemplateKind): string {
  const lines: string[] = []
  const period = `${state.month} ${state.year}`.trim()

  lines.push(csvRow([state.title, period, state.ownerName ? `Prepared for: ${state.ownerName}` : '']))
  lines.push('')

  if (kind === 'savings-challenge') {
    const tiles = generateChallengeTiles(
      state.challengeGoal,
      state.challengeLength,
      state.challengeUnit,
      state.challengeStyle,
      state.challengeSeed,
      state.completedTileIndices
    )
    const saved = tiles.filter(t => t.completed).reduce((s, t) => s + t.amount, 0)
    const total = tiles.reduce((s, t) => s + t.amount, 0)

    lines.push(csvRow(['Goal', state.challengeGoal.toFixed(2), 'Currency', state.currency]))
    lines.push(csvRow(['Length', `${state.challengeLength} ${state.challengeUnit}`, 'Increment Style', state.challengeStyle]))
    lines.push(csvRow(['Saved So Far', saved.toFixed(2), 'Remaining', Math.max(0, total - saved).toFixed(2)]))
    lines.push('')
    lines.push(csvRow(['Step', `Deposit (${state.currency})`, `Running Total (${state.currency})`, 'Completed']))

    let running = 0
    for (const tile of tiles) {
      running += tile.amount
      lines.push(csvRow([tile.label, tile.amount.toFixed(2), running.toFixed(2), tile.completed ? 'Yes' : 'No']))
    }
    lines.push(csvRow(['TOTAL', total.toFixed(2), running.toFixed(2), `${tiles.filter(t => t.completed).length}/${tiles.length}`]))
  } else if (kind === 'debt-payoff') {
    const summary = computeDebtSummary(state.debts, state.extraDebtPayment, state.debtStrategy)
    lines.push(csvRow(['Strategy', state.debtStrategy === 'snowball' ? 'Snowball (Smallest Balance First)' : 'Avalanche (Highest APR First)']))
    lines.push(csvRow(['Total Starting Debt', summary.totalStarting.toFixed(2), 'Total Remaining', summary.totalRemaining.toFixed(2)]))
    lines.push(csvRow(['Total Paid', summary.totalPaid.toFixed(2), 'Monthly Payment Budget', summary.monthlyBudget.toFixed(2)]))
    if (summary.estimatedMonths !== null && summary.estimatedInterest !== null) {
      lines.push(csvRow(['Estimated Payoff Months', summary.estimatedMonths, 'Estimated Interest', summary.estimatedInterest.toFixed(2)]))
    }
    lines.push('')
    lines.push(csvRow([
      'Priority',
      'Debt Name',
      `Starting Balance (${state.currency})`,
      `Paid (${state.currency})`,
      `Remaining (${state.currency})`,
      'APR (%)',
      `Minimum (${state.currency})`,
      'Due Date',
    ]))
    for (const debt of summary.orderedDebts) {
      lines.push(csvRow([
        debt.priority,
        debt.name,
        debt.balance.toFixed(2),
        debt.paid.toFixed(2),
        debt.remaining.toFixed(2),
        debt.apr.toFixed(2),
        debt.minimum.toFixed(2),
        debt.dueDate || '',
      ]))
    }
    lines.push(csvRow([
      '',
      'TOTAL',
      summary.totalStarting.toFixed(2),
      summary.totalPaid.toFixed(2),
      summary.totalRemaining.toFixed(2),
      summary.weightedApr.toFixed(2),
      summary.totalMinimums.toFixed(2),
      '',
    ]))
  } else if (kind === 'meal-planner') {
    const plannedTotal = state.items.reduce((s, i) => s + (Number(i.planned) || 0), 0)
    const actualTotal = state.items.reduce((s, i) => s + (Number(i.actual) || 0), 0)

    lines.push(csvRow(['Weekly Grocery Budget', state.groceryBudget.toFixed(2), 'Estimated Total', plannedTotal.toFixed(2), 'Actual Total', actualTotal.toFixed(2)]))
    lines.push('')
    lines.push(csvRow(['WEEKLY MEAL PLAN']))
    lines.push(csvRow(['Day', 'Breakfast', 'Lunch', 'Dinner']))
    for (const day of state.meals) {
      lines.push(csvRow([day.day, day.breakfast, day.lunch, day.dinner]))
    }
    lines.push('')
    lines.push(csvRow(['GROCERY BUDGET LIST']))
    lines.push(csvRow(['Category', 'Item', `Estimated (${state.currency})`, `Actual (${state.currency})`, `Difference (${state.currency})`, 'Bought']))
    for (const item of state.items) {
      const diff = (Number(item.planned) || 0) - (Number(item.actual) || 0)
      lines.push(csvRow([
        item.category,
        item.label,
        (Number(item.planned) || 0).toFixed(2),
        (Number(item.actual) || 0).toFixed(2),
        diff.toFixed(2),
        item.checked ? 'Yes' : 'No',
      ]))
    }
    lines.push(csvRow(['TOTAL', '', plannedTotal.toFixed(2), actualTotal.toFixed(2), (plannedTotal - actualTotal).toFixed(2), '']))
    if (state.pantryItems.length > 0) {
      lines.push('')
      lines.push(csvRow(['PANTRY ON HAND']))
      for (const p of state.pantryItems) {
        lines.push(csvRow([p]))
      }
    }
  } else {
    // Budget & Spreadsheet
    const summary = computeBudgetSummary(state)
    lines.push(csvRow(['Monthly Income', (Number(state.monthlyIncome) || 0).toFixed(2), 'Other Income', (Number(state.otherIncome) || 0).toFixed(2), 'Total Income', summary.totalIncome.toFixed(2)]))
    lines.push(csvRow(['Total Planned', summary.totalPlanned.toFixed(2), 'Total Actual', summary.totalActual.toFixed(2), 'Remaining (Actual)', summary.remainingActual.toFixed(2)]))
    lines.push('')
    lines.push(csvRow([
      'Category',
      'Line Item',
      'Due Date',
      `Planned (${state.currency})`,
      `Actual (${state.currency})`,
      `Difference (${state.currency})`,
      'Paid / Done',
      'Notes',
    ]))
    for (const item of state.items) {
      const planned = Number(item.planned) || 0
      const actual = Number(item.actual) || 0
      lines.push(csvRow([
        item.category,
        item.label,
        item.dueDate || '',
        planned.toFixed(2),
        actual.toFixed(2),
        (planned - actual).toFixed(2),
        item.checked ? 'Yes' : 'No',
        item.notes || '',
      ]))
    }
    lines.push('')
    lines.push(csvRow(['SUMMARY', 'Total Expenses', '', summary.totalPlanned.toFixed(2), summary.totalActual.toFixed(2), (summary.totalPlanned - summary.totalActual).toFixed(2), '', '']))
    lines.push(csvRow(['SUMMARY', 'Remaining Cash', '', summary.remainingPlanned.toFixed(2), summary.remainingActual.toFixed(2), '', '', '']))
  }

  return '\uFEFF' + lines.join('\r\n')
}

export function exportStateToCsv(state: PrintableEditorState, kind: PrintableTemplateKind): void {
  const csv = buildCsvContent(state, kind)
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const filename = `budgetloom-${sanitizeFilename(state.title, state.templateId)}.csv`
  triggerDownload(blob, filename)
}

async function renderSheetToDataUrl(element: HTMLElement, backgroundColor: string, pixelRatio = 2.5): Promise<string> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready
    } catch {
      // Ignore font readiness errors
    }
  }
  const { toPng } = await import('html-to-image')
  return toPng(element, {
    pixelRatio,
    backgroundColor,
    cacheBust: true,
    filter: node => {
      if (node instanceof HTMLElement && node.dataset.exportIgnore === 'true') {
        return false
      }
      return true
    },
  })
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

export async function exportElementToPdf(
  element: HTMLElement,
  state: PrintableEditorState
): Promise<void> {
  const colors = resolveSheetColors(state.themeId, state.accentColor, state.useCustomAccent, state.inkMode)
  const dataUrl = await renderSheetToDataUrl(element, colors.pageBg, 2.5)
  const img = await loadImage(dataUrl)
  const { jsPDF } = await import('jspdf')

  const isLandscape = state.orientation === 'landscape'
  const doc = new jsPDF({
    orientation: isLandscape ? 'landscape' : 'portrait',
    unit: 'mm',
    format: state.paperSize === 'a4' ? 'a4' : 'letter',
    compress: true,
  })

  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  const margin = 8
  const usableWidth = pageWidth - margin * 2
  const usableHeight = pageHeight - margin * 2

  const imgRatio = img.height / img.width
  let renderWidth = usableWidth
  let renderHeight = renderWidth * imgRatio

  // If the sheet fits cleanly or is close to 1 page, fit cleanly onto 1 page without cutting rows
  if (renderHeight <= usableHeight * 1.18) {
    if (renderHeight > usableHeight) {
      renderHeight = usableHeight
      renderWidth = renderHeight / imgRatio
    }
    const x = (pageWidth - renderWidth) / 2
    const y = margin
    doc.addImage(dataUrl, 'PNG', x, y, renderWidth, renderHeight, undefined, 'FAST')
  } else {
    // Multi-page tiling for very long customized lists
    const pagePixelHeight = Math.floor((usableHeight / renderHeight) * img.height)
    let offsetY = 0
    let pageIndex = 0

    while (offsetY < img.height) {
      const sliceHeight = Math.min(pagePixelHeight, img.height - offsetY)
      const sliceCanvas = document.createElement('canvas')
      sliceCanvas.width = img.width
      sliceCanvas.height = sliceHeight
      const ctx = sliceCanvas.getContext('2d')
      if (ctx) {
        ctx.fillStyle = colors.pageBg
        ctx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height)
        ctx.drawImage(img, 0, offsetY, img.width, sliceHeight, 0, 0, img.width, sliceHeight)
        const sliceUrl = sliceCanvas.toDataURL('image/png')
        const sliceMmHeight = (sliceHeight / img.width) * usableWidth
        if (pageIndex > 0) doc.addPage()
        doc.addImage(sliceUrl, 'PNG', margin, margin, usableWidth, sliceMmHeight, undefined, 'FAST')
      }
      offsetY += sliceHeight
      pageIndex++
    }
  }

  const filename = `budgetloom-${sanitizeFilename(state.title, state.templateId)}.pdf`
  doc.save(filename)
}

export async function exportElementToPng(
  element: HTMLElement,
  state: PrintableEditorState,
  preset: PngPreset = 'sheet'
): Promise<void> {
  const colors = resolveSheetColors(state.themeId, state.accentColor, state.useCustomAccent, state.inkMode)
  const dataUrl = await renderSheetToDataUrl(element, colors.pageBg, 2.5)
  const baseName = sanitizeFilename(state.title, state.templateId)

  if (preset === 'sheet') {
    triggerDataUrlDownload(dataUrl, `budgetloom-${baseName}.png`)
    return
  }

  const img = await loadImage(dataUrl)
  const targetWidth = 1080
  const targetHeight = preset === 'phone-wallpaper' ? 1920 : 1080

  const canvas = document.createElement('canvas')
  canvas.width = targetWidth
  canvas.height = targetHeight
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    triggerDataUrlDownload(dataUrl, `budgetloom-${baseName}.png`)
    return
  }

  // Soft tinted canvas backdrop matching user's chosen palette
  ctx.fillStyle = state.inkMode === 'dark' ? '#090f1d' : colors.accentSoft
  ctx.fillRect(0, 0, targetWidth, targetHeight)

  // Generous top padding for phone lock-screen clock in wallpaper mode
  const topPad = preset === 'phone-wallpaper' ? 280 : 72
  const bottomPad = preset === 'phone-wallpaper' ? 140 : 72
  const sidePad = 64
  const maxW = targetWidth - sidePad * 2
  const maxH = targetHeight - topPad - bottomPad

  const scale = Math.min(maxW / img.width, maxH / img.height)
  const drawW = Math.round(img.width * scale)
  const drawH = Math.round(img.height * scale)
  const drawX = Math.round((targetWidth - drawW) / 2)
  const drawY = Math.round(topPad + (maxH - drawH) / 2)

  // Subtle card shadow and rounded sheet container
  ctx.save()
  ctx.shadowColor = 'rgba(12, 26, 30, 0.14)'
  ctx.shadowBlur = 32
  ctx.shadowOffsetY = 12
  ctx.fillStyle = colors.pageBg
  const r = 24
  ctx.beginPath()
  ctx.moveTo(drawX + r, drawY)
  ctx.lineTo(drawX + drawW - r, drawY)
  ctx.quadraticCurveTo(drawX + drawW, drawY, drawX + drawW, drawY + r)
  ctx.lineTo(drawX + drawW, drawY + drawH - r)
  ctx.quadraticCurveTo(drawX + drawW, drawY + drawH, drawX + drawW - r, drawY + drawH)
  ctx.lineTo(drawX + r, drawY + drawH)
  ctx.quadraticCurveTo(drawX, drawY + drawH, drawX, drawY + drawH - r)
  ctx.lineTo(drawX, drawY + r)
  ctx.quadraticCurveTo(drawX, drawY, drawX + r, drawY)
  ctx.closePath()
  ctx.fill()
  ctx.restore()

  ctx.save()
  ctx.beginPath()
  ctx.moveTo(drawX + r, drawY)
  ctx.lineTo(drawX + drawW - r, drawY)
  ctx.quadraticCurveTo(drawX + drawW, drawY, drawX + drawW, drawY + r)
  ctx.lineTo(drawX + drawW, drawY + drawH - r)
  ctx.quadraticCurveTo(drawX + drawW, drawY + drawH, drawX + drawW - r, drawY + drawH)
  ctx.lineTo(drawX + r, drawY + drawH)
  ctx.quadraticCurveTo(drawX, drawY + drawH, drawX, drawY + drawH - r)
  ctx.lineTo(drawX, drawY + r)
  ctx.quadraticCurveTo(drawX, drawY, drawX + r, drawY)
  ctx.closePath()
  ctx.clip()
  ctx.drawImage(img, drawX, drawY, drawW, drawH)
  ctx.restore()

  const suffix = preset === 'phone-wallpaper' ? 'wallpaper' : 'square'
  triggerDataUrlDownload(canvas.toDataURL('image/png'), `budgetloom-${baseName}-${suffix}.png`)
}

export function printPrintableSheet(state: PrintableEditorState): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  const styleId = 'budgetloom-dynamic-print-page'
  let styleEl = document.getElementById(styleId) as HTMLStyleElement | null
  if (!styleEl) {
    styleEl = document.createElement('style')
    styleEl.id = styleId
    document.head.appendChild(styleEl)
  }
  const pageSize = state.paperSize === 'a4' ? 'A4' : 'letter'
  const orientation = state.orientation === 'landscape' ? 'landscape' : 'portrait'
  styleEl.textContent = `@page { size: ${pageSize} ${orientation}; margin: 8mm; }`

  window.print()
}
