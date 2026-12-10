'use client'

import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Palette,
  Plus,
  Printer,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Trash2,
} from 'lucide-react'
import {
  CURRENCY_OPTIONS,
  MONTHS,
  THEMES,
} from '@/lib/printable-editor/calculations'
import {
  exportElementToPdf,
  exportElementToPng,
  exportStateToCsv,
  printPrintableSheet,
} from '@/lib/printable-editor/export'
import {
  buildShareUrl,
  clearSavedState,
  decodeShareFromLocation,
  loadSavedState,
  saveStateToStorage,
} from '@/lib/printable-editor/persistence'
import { getPrintableTemplate } from '@/lib/printable-editor/templates'
import type {
  ChallengeIncrementStyle,
  ChallengeUnit,
  DebtItem,
  FontChoice,
  InkMode,
  LineItem,
  PngPreset,
  PrintableEditorState,
  PrintableTemplateId,
  ThemeId,
} from '@/lib/printable-editor/types'
import { trackEvent } from '@/lib/analytics'
import PrintablePreviewSheet from './PrintablePreviewSheet'

type EditorTab = 'content' | 'style' | 'export'

function uid(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`
}

export default function PrintableEditor({ templateId }: { templateId: PrintableTemplateId }) {
  const template = getPrintableTemplate(templateId)!
  const [state, setState] = useState<PrintableEditorState>(template.defaultState)
  const [hydrated, setHydrated] = useState(false)
  const [activeTab, setActiveTab] = useState<EditorTab>('content')
  const [pngPreset, setPngPreset] = useState<PngPreset>('sheet')
  const [busyAction, setBusyAction] = useState<string | null>(null)
  const [statusMessage, setStatusMessage] = useState<string>('')
  const [copiedShare, setCopiedShare] = useState(false)
  const [activePresetId, setActivePresetId] = useState<string | null>(null)
  const [previewScale, setPreviewScale] = useState(1)
  const [sheetNaturalHeight, setSheetNaturalHeight] = useState<number>(940)

  const sheetRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const statusTimerRef = useRef<number | null>(null)
  const baseId = useId()

  const announce = useCallback((msg: string) => {
    setStatusMessage(msg)
    if (statusTimerRef.current) window.clearTimeout(statusTimerRef.current)
    statusTimerRef.current = window.setTimeout(() => setStatusMessage(''), 4000)
  }, [])

  // Hydrate from share URL first, otherwise localStorage; also handle live hashchange
  useEffect(() => {
    const applyFromHashOrStorage = (fromHashChange = false) => {
      const fromUrl = decodeShareFromLocation(template.defaultState)
      if (fromUrl) {
        setState(fromUrl)
        saveStateToStorage(fromUrl)
        announce('Loaded shared template settings from link.')
        return
      }
      if (!fromHashChange) {
        const saved = loadSavedState(template.id, template.defaultState)
        if (saved) {
          setState(saved)
        }
      }
    }

    applyFromHashOrStorage(false)
    setHydrated(true)

    const onHashChange = () => applyFromHashOrStorage(true)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [template, announce])

  // Auto-save to localStorage
  useEffect(() => {
    if (!hydrated) return
    const timer = window.setTimeout(() => {
      saveStateToStorage(state)
    }, 180)
    return () => window.clearTimeout(timer)
  }, [state, hydrated])

  // Scale preview smoothly to fit available container width on desktop & mobile
  const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect
  useIsoLayoutEffect(() => {
    const viewport = viewportRef.current
    const sheet = sheetRef.current
    if (!viewport || !sheet) return

    const updateScale = () => {
      const vpWidth = viewport.getBoundingClientRect().width || viewport.clientWidth
      const availWidth = Math.max(220, Math.floor(vpWidth) - 16)
      const baseW = state.orientation === 'landscape' ? 920 : 720
      const naturalW = Math.max(baseW, sheet.scrollWidth || baseW)
      const nextScale = Math.min(1, availWidth / naturalW)
      setPreviewScale(nextScale)
      setSheetNaturalHeight(sheet.offsetHeight || (state.orientation === 'landscape' ? 680 : 940))
    }

    updateScale()
    const ro = new ResizeObserver(updateScale)
    ro.observe(viewport)
    ro.observe(sheet)
    window.addEventListener('resize', updateScale)
    const mo = new MutationObserver(updateScale)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-sidebar'] })
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', updateScale)
      mo.disconnect()
    }
  }, [state.orientation, state.paperSize, state.items.length, state.debts.length, state.challengeLength, state.extraBlankRows, state.sections])

  const update = useCallback(<K extends keyof PrintableEditorState>(key: K, value: PrintableEditorState[K]) => {
    setActivePresetId(null)
    setState(prev => ({ ...prev, [key]: value }))
  }, [])

  const updateSection = useCallback((key: keyof PrintableEditorState['sections'], value: boolean) => {
    setState(prev => ({
      ...prev,
      sections: { ...prev.sections, [key]: value },
    }))
  }, [])

  const applyPreset = (presetId: string) => {
    const preset = template.presets.find(p => p.id === presetId)
    if (!preset) return
    setActivePresetId(presetId)
    setState(prev => ({
      ...prev,
      ...preset.patch,
      sections: {
        ...prev.sections,
        ...(preset.patch.sections || {}),
      },
    }))
    announce(`Applied "${preset.name}" starter preset.`)
  }

  const handleReset = () => {
    clearSavedState(template.id)
    setState(template.defaultState)
    setActivePresetId(null)
    if (typeof window !== 'undefined' && window.location.hash.includes('s=')) {
      window.history.replaceState(null, '', window.location.pathname)
    }
    announce('Reset template to default settings.')
  }

  const handleCopyShareLink = async () => {
    const shareUrl = buildShareUrl(state, template.defaultState)
    if (!shareUrl) return
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopiedShare(true)
      announce('Share link copied! Anyone opening it gets your customized layout.')
      window.setTimeout(() => setCopiedShare(false), 2500)
    } catch {
      window.prompt('Copy your share link:', shareUrl)
    }
  }

  const handleExportPdf = async () => {
    if (!sheetRef.current || busyAction) return
    setBusyAction('pdf')
    try {
      await exportElementToPdf(sheetRef.current, state)
      announce('Downloaded print-ready PDF.')
      trackEvent('printable_download_started', { slug: template.id, format: 'pdf' })
    } catch (err) {
      console.error(err)
      announce('PDF export ran into an issue. Try the Print button to save as PDF.')
    } finally {
      setBusyAction(null)
    }
  }

  const handleExportPng = async (presetOverride?: PngPreset) => {
    if (!sheetRef.current || busyAction) return
    const targetPreset = presetOverride || pngPreset
    setBusyAction('png')
    try {
      await exportElementToPng(sheetRef.current, state, targetPreset)
      const label =
        targetPreset === 'phone-wallpaper'
          ? 'phone wallpaper PNG (1080×1920)'
          : targetPreset === 'social-square'
            ? 'square PNG (1080×1080)'
            : 'PNG image'
      announce(`Downloaded ${label}.`)
      trackEvent('printable_download_started', { slug: template.id, format: `png-${targetPreset}` })
    } catch (err) {
      console.error(err)
      announce('PNG export failed. Please try again.')
    } finally {
      setBusyAction(null)
    }
  }

  const handleExportCsv = () => {
    exportStateToCsv(state, template.kind)
    announce('Downloaded CSV spreadsheet.')
    trackEvent('printable_download_started', { slug: template.id, format: 'csv' })
  }

  const handlePrint = () => {
    printPrintableSheet(state)
    trackEvent('printable_download_started', { slug: template.id, format: 'print' })
  }

  // Line item handlers (Budget / Spreadsheet / Grocery)
  const updateItem = (id: string, patch: Partial<LineItem>) => {
    setState(prev => ({
      ...prev,
      items: prev.items.map(item => (item.id === id ? { ...item, ...patch } : item)),
    }))
  }

  const addItem = () => {
    const defaultCategory =
      template.kind === 'meal-planner'
        ? 'Produce'
        : template.id === 'monthly-budget-worksheet'
          ? 'Flexible Expenses'
          : 'Needs'
    const next: LineItem = {
      id: uid('row'),
      label: template.kind === 'meal-planner' ? 'New grocery item' : 'New category',
      category: defaultCategory,
      planned: 0,
      actual: 0,
      dueDate: '',
      checked: false,
      notes: '',
    }
    setState(prev => ({ ...prev, items: [...prev.items, next] }))
  }

  const removeItem = (id: string) => {
    setState(prev => ({ ...prev, items: prev.items.filter(item => item.id !== id) }))
  }

  const moveItem = (index: number, direction: -1 | 1) => {
    setState(prev => {
      const target = index + direction
      if (target < 0 || target >= prev.items.length) return prev
      const next = [...prev.items]
      ;[next[index], next[target]] = [next[target], next[index]]
      return { ...prev, items: next }
    })
  }

  const toggleItemChecked = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      items: prev.items.map(item => (item.id === id ? { ...item, checked: !item.checked } : item)),
    }))
  }, [])

  // Debt handlers
  const updateDebt = (id: string, patch: Partial<DebtItem>) => {
    setState(prev => ({
      ...prev,
      debts: prev.debts.map(d => (d.id === id ? { ...d, ...patch } : d)),
    }))
  }

  const addDebt = () => {
    const next: DebtItem = {
      id: uid('debt'),
      name: 'New Debt Account',
      balance: 1000,
      apr: 15.0,
      minimum: 35,
      paid: 0,
      dueDate: '15th',
    }
    setState(prev => ({ ...prev, debts: [...prev.debts, next] }))
  }

  const removeDebt = (id: string) => {
    setState(prev => ({ ...prev, debts: prev.debts.filter(d => d.id !== id) }))
  }

  const moveDebt = (index: number, direction: -1 | 1) => {
    setState(prev => {
      const target = index + direction
      if (target < 0 || target >= prev.debts.length) return prev
      const next = [...prev.debts]
      ;[next[index], next[target]] = [next[target], next[index]]
      return { ...prev, debts: next }
    })
  }

  // Savings challenge tile toggle
  const toggleChallengeTile = useCallback((index: number) => {
    setState(prev => {
      const exists = prev.completedTileIndices.includes(index)
      const next = exists
        ? prev.completedTileIndices.filter(i => i !== index)
        : [...prev.completedTileIndices, index]
      return { ...prev, completedTileIndices: next }
    })
  }, [])

  // Debt milestone toggle
  const toggleDebtMilestone = useCallback((index: number) => {
    setState(prev => {
      const exists = prev.completedMilestones.includes(index)
      const next = exists
        ? prev.completedMilestones.filter(i => i !== index)
        : [...prev.completedMilestones, index]
      return { ...prev, completedMilestones: next }
    })
  }, [])

  const naturalSheetWidth = state.orientation === 'landscape' ? 920 : 720
  const scaledHeight = Math.ceil(sheetNaturalHeight * previewScale)

  return (
    <div className="pe-root">
      {/* Studio Top Bar: Starter Presets + Quick Exports */}
      <div className="pe-topbar" data-export-ignore="true">
        <div className="pe-presets" role="group" aria-label="Starter presets">
          <span className="pe-presets-label">
            <Sparkles size={14} aria-hidden="true" /> Presets
          </span>
          {template.presets.map(preset => (
            <button
              key={preset.id}
              type="button"
              className={`pe-preset-chip ${activePresetId === preset.id ? 'is-active' : ''}`}
              onClick={() => applyPreset(preset.id)}
              title={preset.description}
            >
              {preset.name}
            </button>
          ))}
        </div>

        <div className="pe-quick-actions">
          <button
            type="button"
            className="pe-action-btn pe-action-primary"
            onClick={handleExportPdf}
            disabled={busyAction !== null}
          >
            <FileText size={15} aria-hidden="true" />
            {busyAction === 'pdf' ? 'Building PDF…' : 'PDF'}
          </button>
          <button
            type="button"
            className="pe-action-btn"
            onClick={() => handleExportPng()}
            disabled={busyAction !== null}
          >
            <ImageIcon size={15} aria-hidden="true" />
            {busyAction === 'png' ? 'Rendering…' : 'PNG'}
          </button>
          {template.supportsCsv && (
            <button type="button" className="pe-action-btn" onClick={handleExportCsv}>
              <FileSpreadsheet size={15} aria-hidden="true" />
              CSV
            </button>
          )}
          <button type="button" className="pe-action-btn" onClick={handlePrint}>
            <Printer size={15} aria-hidden="true" />
            Print
          </button>
          <button type="button" className="pe-action-btn" onClick={handleCopyShareLink}>
            {copiedShare ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            {copiedShare ? 'Copied!' : 'Share link'}
          </button>
          <button type="button" className="pe-action-btn pe-action-muted" onClick={handleReset} title="Reset to default">
            <RotateCcw size={14} aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      {/* Live status feedback for screen readers & users */}
      <div className="pe-status-bar" aria-live="polite" role="status" data-export-ignore="true">
        {statusMessage ? (
          <span className="pe-status-pill">{statusMessage}</span>
        ) : (
          <span className="pe-status-hint">Auto-saved in this browser · Zero uploads · Free to print &amp; export</span>
        )}
      </div>

      {/* Main Two-Column Editor Workspace (Stacks on Mobile) */}
      <div className="pe-workspace">
        {/* Controls Column */}
        <aside className="pe-controls" aria-label="Printable customization controls" data-export-ignore="true">
          <div className="pe-tabs" role="tablist" aria-label="Editor sections">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'content'}
              className={`pe-tab ${activeTab === 'content' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('content')}
            >
              <SlidersHorizontal size={15} aria-hidden="true" /> Content
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'style'}
              className={`pe-tab ${activeTab === 'style' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('style')}
            >
              <Palette size={15} aria-hidden="true" /> Style
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'export'}
              className={`pe-tab ${activeTab === 'export' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('export')}
            >
              <Download size={15} aria-hidden="true" /> Export
            </button>
          </div>

          <div className="pe-panel-body">
            {activeTab === 'content' && (
              <div className="pe-stack">
                {/* Basic Details */}
                <fieldset className="pe-group">
                  <legend>Header &amp; Basics</legend>
                  <div className="pe-field">
                    <label htmlFor={`${baseId}-title`}>Sheet title</label>
                    <input
                      id={`${baseId}-title`}
                      type="text"
                      value={state.title}
                      onChange={e => update('title', e.target.value)}
                    />
                  </div>
                  <div className="pe-field">
                    <label htmlFor={`${baseId}-subtitle`}>Subtitle</label>
                    <input
                      id={`${baseId}-subtitle`}
                      type="text"
                      value={state.subtitle}
                      onChange={e => update('subtitle', e.target.value)}
                    />
                  </div>
                  <div className="pe-grid-2">
                    <div className="pe-field">
                      <label htmlFor={`${baseId}-owner`}>Name (optional)</label>
                      <input
                        id={`${baseId}-owner`}
                        type="text"
                        placeholder="e.g. Alex Chen"
                        value={state.ownerName}
                        onChange={e => update('ownerName', e.target.value)}
                      />
                    </div>
                    <div className="pe-field">
                      <label htmlFor={`${baseId}-currency`}>Currency</label>
                      <select
                        id={`${baseId}-currency`}
                        value={CURRENCY_OPTIONS.some(c => c.symbol === state.currency) ? state.currency : '__custom'}
                        onChange={e => {
                          if (e.target.value !== '__custom') update('currency', e.target.value)
                        }}
                      >
                        {CURRENCY_OPTIONS.map(opt => (
                          <option key={opt.symbol} value={opt.symbol}>{opt.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="pe-grid-3">
                    <div className="pe-field">
                      <label htmlFor={`${baseId}-month`}>Month</label>
                      <select
                        id={`${baseId}-month`}
                        value={state.month}
                        onChange={e => update('month', e.target.value)}
                      >
                        <option value="">(Blank)</option>
                        {MONTHS.map(m => (
                          <option key={m} value={m}>{m}</option>
                        ))}
                      </select>
                    </div>
                    <div className="pe-field">
                      <label htmlFor={`${baseId}-year`}>Year</label>
                      <input
                        id={`${baseId}-year`}
                        type="number"
                        min={2020}
                        max={2040}
                        value={state.year}
                        onChange={e => update('year', Number(e.target.value) || 2026)}
                      />
                    </div>
                    <div className="pe-field">
                      <label htmlFor={`${baseId}-start`}>Start date</label>
                      <input
                        id={`${baseId}-start`}
                        type="date"
                        value={state.startDate}
                        onChange={e => update('startDate', e.target.value)}
                      />
                    </div>
                  </div>
                </fieldset>

                {/* Template-Specific Controls: SAVINGS CHALLENGE */}
                {template.kind === 'savings-challenge' && (
                  <fieldset className="pe-group">
                    <legend>Savings Challenge Setup</legend>
                    <div className="pe-grid-2">
                      <div className="pe-field">
                        <label htmlFor={`${baseId}-goal`}>Goal amount ({state.currency})</label>
                        <input
                          id={`${baseId}-goal`}
                          type="number"
                          min={0}
                          max={1000000}
                          step={10}
                          value={state.challengeGoal}
                          onChange={e => update('challengeGoal', Math.max(0, Number(e.target.value) || 0))}
                        />
                      </div>
                      <div className="pe-field">
                        <label htmlFor={`${baseId}-unit`}>Unit</label>
                        <select
                          id={`${baseId}-unit`}
                          value={state.challengeUnit}
                          onChange={e => update('challengeUnit', e.target.value as ChallengeUnit)}
                        >
                          <option value="days">Days</option>
                          <option value="weeks">Weeks</option>
                        </select>
                      </div>
                    </div>
                    <div className="pe-chip-row" aria-label="Quick goal presets">
                      {[100, 300, 500, 1000, 2500].map(val => (
                        <button
                          key={val}
                          type="button"
                          className={`pe-mini-chip ${state.challengeGoal === val ? 'is-on' : ''}`}
                          onClick={() => update('challengeGoal', val)}
                        >
                          {state.currency}{val}
                        </button>
                      ))}
                      <button
                        type="button"
                        className={`pe-mini-chip ${state.challengeGoal === 0 ? 'is-on' : ''}`}
                        onClick={() => update('challengeGoal', 0)}
                      >
                        Blank
                      </button>
                    </div>

                    <div className="pe-field">
                      <label htmlFor={`${baseId}-len`}>
                        Length: <strong>{state.challengeLength} {state.challengeUnit}</strong>
                      </label>
                      <input
                        id={`${baseId}-len`}
                        type="range"
                        min={7}
                        max={state.challengeUnit === 'weeks' ? 52 : 100}
                        value={state.challengeLength}
                        onChange={e => update('challengeLength', Number(e.target.value))}
                      />
                      <div className="pe-chip-row">
                        <button type="button" className="pe-mini-chip" onClick={() => setState(p => ({ ...p, challengeLength: 14, challengeUnit: 'days' }))}>14 Days</button>
                        <button type="button" className="pe-mini-chip" onClick={() => setState(p => ({ ...p, challengeLength: 30, challengeUnit: 'days' }))}>30 Days</button>
                        <button type="button" className="pe-mini-chip" onClick={() => setState(p => ({ ...p, challengeLength: 12, challengeUnit: 'weeks' }))}>12 Weeks</button>
                        <button type="button" className="pe-mini-chip" onClick={() => setState(p => ({ ...p, challengeLength: 52, challengeUnit: 'weeks' }))}>52 Weeks</button>
                      </div>
                    </div>

                    <div className="pe-field">
                      <label htmlFor={`${baseId}-cstyle`}>Increment style</label>
                      <div className="pe-seg-row" role="group" aria-label="Increment style">
                        {(['fixed', 'increasing', 'random'] as ChallengeIncrementStyle[]).map(style => (
                          <button
                            key={style}
                            type="button"
                            className={`pe-seg-btn ${state.challengeStyle === style ? 'is-on' : ''}`}
                            onClick={() => update('challengeStyle', style)}
                          >
                            {style.charAt(0).toUpperCase() + style.slice(1)}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="pe-inline-actions">
                      {state.challengeStyle === 'random' && (
                        <button
                          type="button"
                          className="pe-btn-subtle"
                          onClick={() => update('challengeSeed', Math.floor(Math.random() * 100000))}
                        >
                          <Shuffle size={14} aria-hidden="true" /> Reshuffle amounts
                        </button>
                      )}
                      <button
                        type="button"
                        className="pe-btn-subtle"
                        onClick={() => update('completedTileIndices', [])}
                      >
                        Clear checkmarks ({state.completedTileIndices.length})
                      </button>
                    </div>
                  </fieldset>
                )}

                {/* Template-Specific Controls: BUDGET & SPREADSHEET */}
                {(template.kind === 'budget' || template.kind === 'spreadsheet') && (
                  <>
                    <fieldset className="pe-group">
                      <legend>Income &amp; Budget Split</legend>
                      <div className="pe-grid-2">
                        <div className="pe-field">
                          <label htmlFor={`${baseId}-inc`}>Monthly income ({state.currency})</label>
                          <input
                            id={`${baseId}-inc`}
                            type="number"
                            min={0}
                            step={50}
                            value={state.monthlyIncome}
                            onChange={e => update('monthlyIncome', Math.max(0, Number(e.target.value) || 0))}
                          />
                        </div>
                        <div className="pe-field">
                          <label htmlFor={`${baseId}-oinc`}>Other income ({state.currency})</label>
                          <input
                            id={`${baseId}-oinc`}
                            type="number"
                            min={0}
                            step={25}
                            value={state.otherIncome}
                            onChange={e => update('otherIncome', Math.max(0, Number(e.target.value) || 0))}
                          />
                        </div>
                      </div>

                      {template.kind === 'budget' && (
                        <>
                          <div className="pe-seg-row" role="group" aria-label="Budget split rule">
                            <button
                              type="button"
                              className={`pe-seg-btn ${state.splitMode === '50-30-20' ? 'is-on' : ''}`}
                              onClick={() => setState(p => ({ ...p, splitMode: '50-30-20', splitNeeds: 50, splitWants: 30, splitSavings: 20 }))}
                            >
                              50 / 30 / 20 Rule
                            </button>
                            <button
                              type="button"
                              className={`pe-seg-btn ${state.splitMode === 'custom' ? 'is-on' : ''}`}
                              onClick={() => update('splitMode', 'custom')}
                            >
                              Custom Split %
                            </button>
                          </div>
                          {state.splitMode === 'custom' && (
                            <div className="pe-grid-3">
                              <div className="pe-field">
                                <label htmlFor={`${baseId}-sn`}>Needs %</label>
                                <input id={`${baseId}-sn`} type="number" min={0} max={100} value={state.splitNeeds} onChange={e => update('splitNeeds', Number(e.target.value) || 0)} />
                              </div>
                              <div className="pe-field">
                                <label htmlFor={`${baseId}-sw`}>Wants %</label>
                                <input id={`${baseId}-sw`} type="number" min={0} max={100} value={state.splitWants} onChange={e => update('splitWants', Number(e.target.value) || 0)} />
                              </div>
                              <div className="pe-field">
                                <label htmlFor={`${baseId}-ss`}>Savings %</label>
                                <input id={`${baseId}-ss`} type="number" min={0} max={100} value={state.splitSavings} onChange={e => update('splitSavings', Number(e.target.value) || 0)} />
                              </div>
                            </div>
                          )}
                        </>
                      )}
                    </fieldset>

                    <fieldset className="pe-group">
                      <legend>Categories &amp; Line Items ({state.items.length})</legend>
                      <div className="pe-inline-actions" style={{ marginBottom: '0.4rem' }}>
                        <button type="button" className="pe-btn-subtle" onClick={addItem}>
                          <Plus size={14} aria-hidden="true" /> Add line item
                        </button>
                        <button
                          type="button"
                          className="pe-btn-subtle"
                          onClick={() => setState(p => ({ ...p, items: p.items.map(i => ({ ...i, actual: 0, checked: false })) }))}
                        >
                          Clear actuals (blank sheet)
                        </button>
                      </div>

                      <div className="pe-item-list">
                        {state.items.map((item, idx) => (
                          <div key={item.id} className="pe-item-card">
                            <div className="pe-item-row-top">
                              <input
                                type="text"
                                aria-label={`Item ${idx + 1} name`}
                                value={item.label}
                                placeholder="Category name"
                                onChange={e => updateItem(item.id, { label: e.target.value })}
                              />
                              <div className="pe-item-reorder">
                                <button type="button" aria-label={`Move ${item.label} up`} disabled={idx === 0} onClick={() => moveItem(idx, -1)}>
                                  <ArrowUp size={13} />
                                </button>
                                <button type="button" aria-label={`Move ${item.label} down`} disabled={idx === state.items.length - 1} onClick={() => moveItem(idx, 1)}>
                                  <ArrowDown size={13} />
                                </button>
                                <button type="button" aria-label={`Remove ${item.label}`} onClick={() => removeItem(item.id)}>
                                  <Trash2 size={13} />
                                </button>
                              </div>
                            </div>
                            <div className="pe-item-row-meta">
                              <label>
                                <span>Group</span>
                                <input
                                  type="text"
                                  value={item.category}
                                  onChange={e => updateItem(item.id, { category: e.target.value })}
                                />
                              </label>
                              <label>
                                <span>Planned</span>
                                <input
                                  type="number"
                                  min={0}
                                  step={5}
                                  value={item.planned}
                                  onChange={e => updateItem(item.id, { planned: Math.max(0, Number(e.target.value) || 0) })}
                                />
                              </label>
                              <label>
                                <span>Actual</span>
                                <input
                                  type="number"
                                  min={0}
                                  step={5}
                                  value={item.actual}
                                  onChange={e => updateItem(item.id, { actual: Math.max(0, Number(e.target.value) || 0) })}
                                />
                              </label>
                              <label>
                                <span>Due</span>
                                <input
                                  type="text"
                                  value={item.dueDate || ''}
                                  placeholder="1st"
                                  onChange={e => updateItem(item.id, { dueDate: e.target.value })}
                                />
                              </label>
                            </div>
                            {template.kind === 'spreadsheet' && (
                              <div className="pe-field" style={{ marginTop: '0.35rem' }}>
                                <input
                                  type="text"
                                  aria-label={`Notes for ${item.label}`}
                                  placeholder="Optional note…"
                                  value={item.notes || ''}
                                  onChange={e => updateItem(item.id, { notes: e.target.value })}
                                />
                              </div>
                            )}
                            <label className="pe-toggle-item" style={{ marginTop: '0.4rem', minHeight: 28 }}>
                              <input
                                type="checkbox"
                                checked={Boolean(item.checked)}
                                onChange={() => toggleItemChecked(item.id)}
                              />
                              <span>Mark done</span>
                            </label>
                          </div>
                        ))}
                      </div>
                    </fieldset>
                  </>
                )}

                {/* Template-Specific Controls: DEBT PAYOFF */}
                {template.kind === 'debt-payoff' && (
                  <>
                    <fieldset className="pe-group">
                      <legend>Payoff Strategy &amp; Extra Payment</legend>
                      <div className="pe-seg-row" role="group" aria-label="Debt strategy">
                        <button
                          type="button"
                          className={`pe-seg-btn ${state.debtStrategy === 'avalanche' ? 'is-on' : ''}`}
                          onClick={() => update('debtStrategy', 'avalanche')}
                        >
                          Avalanche (Highest APR)
                        </button>
                        <button
                          type="button"
                          className={`pe-seg-btn ${state.debtStrategy === 'snowball' ? 'is-on' : ''}`}
                          onClick={() => update('debtStrategy', 'snowball')}
                        >
                          Snowball (Smallest Bal.)
                        </button>
                      </div>
                      <div className="pe-field">
                        <label htmlFor={`${baseId}-extra-debt`}>Extra monthly payment ({state.currency})</label>
                        <input
                          id={`${baseId}-extra-debt`}
                          type="number"
                          min={0}
                          step={25}
                          value={state.extraDebtPayment}
                          onChange={e => update('extraDebtPayment', Math.max(0, Number(e.target.value) || 0))}
                        />
                      </div>
                    </fieldset>

                    <fieldset className="pe-group">
                      <legend>Debts ({state.debts.length})</legend>
                      <div className="pe-inline-actions" style={{ marginBottom: '0.4rem' }}>
                        <button type="button" className="pe-btn-subtle" onClick={addDebt}>
                          <Plus size={14} aria-hidden="true" /> Add debt
                        </button>
                      </div>
                      <div className="pe-item-list">
                        {state.debts.map((debt, idx) => (
                          <div key={debt.id} className="pe-item-card">
                            <div className="pe-item-row-top">
                              <input
                                type="text"
                                aria-label={`Debt ${idx + 1} name`}
                                value={debt.name}
                                onChange={e => updateDebt(debt.id, { name: e.target.value })}
                              />
                              <div className="pe-item-reorder">
                                <button type="button" aria-label={`Move ${debt.name} up`} disabled={idx === 0} onClick={() => moveDebt(idx, -1)}>
                                  <ArrowUp size={13} />
                                </button>
                                <button type="button" aria-label={`Move ${debt.name} down`} disabled={idx === state.debts.length - 1} onClick={() => moveDebt(idx, 1)}>
                                  <ArrowDown size={13} />
                                </button>
                                <button type="button" aria-label={`Remove ${debt.name}`} onClick={() => removeDebt(debt.id)}>
                                  <Trash2 size={13} />
                                </button>
                              </div>
                            </div>
                            <div className="pe-item-row-meta">
                              <label>
                                <span>Starting</span>
                                <input type="number" min={0} step={50} value={debt.balance} onChange={e => updateDebt(debt.id, { balance: Math.max(0, Number(e.target.value) || 0) })} />
                              </label>
                              <label>
                                <span>Paid</span>
                                <input type="number" min={0} step={25} value={debt.paid} onChange={e => updateDebt(debt.id, { paid: Math.max(0, Number(e.target.value) || 0) })} />
                              </label>
                              <label>
                                <span>APR %</span>
                                <input type="number" min={0} max={99} step={0.1} value={debt.apr} onChange={e => updateDebt(debt.id, { apr: Math.max(0, Number(e.target.value) || 0) })} />
                              </label>
                              <label>
                                <span>Min</span>
                                <input type="number" min={0} step={5} value={debt.minimum} onChange={e => updateDebt(debt.id, { minimum: Math.max(0, Number(e.target.value) || 0) })} />
                              </label>
                            </div>
                          </div>
                        ))}
                      </div>
                    </fieldset>
                    <fieldset className="pe-group">
                      <legend>Payoff Milestones</legend>
                      <div className="pe-chip-row">
                        {['10% Paid', '25% Paid', '50% Halfway', '75% Paid', '90% Almost!', '100% Debt-Free'].map((label, idx) => {
                          const active = state.completedMilestones.includes(idx)
                          return (
                            <button
                              key={label}
                              type="button"
                              className={`pe-mini-chip ${active ? 'is-on' : ''}`}
                              aria-pressed={active}
                              onClick={() => toggleDebtMilestone(idx)}
                            >
                              {active ? '✓ ' : ''}{label}
                            </button>
                          )
                        })}
                      </div>
                    </fieldset>
                  </>
                )}

                {/* Template-Specific Controls: MEAL PLANNER */}
                {template.kind === 'meal-planner' && (
                  <>
                    <fieldset className="pe-group">
                      <legend>Weekly Grocery Cap</legend>
                      <div className="pe-field">
                        <label htmlFor={`${baseId}-gbudget`}>Weekly grocery budget ({state.currency})</label>
                        <input
                          id={`${baseId}-gbudget`}
                          type="number"
                          min={0}
                          step={5}
                          value={state.groceryBudget}
                          onChange={e => update('groceryBudget', Math.max(0, Number(e.target.value) || 0))}
                        />
                      </div>
                    </fieldset>

                    <fieldset className="pe-group">
                      <legend>Weekly Meals (Mon–Sun)</legend>
                      <div className="pe-item-list">
                        {state.meals.map((meal, idx) => (
                          <div key={meal.day} className="pe-item-card">
                            <div className="pe-meal-day-title">{meal.day}</div>
                            <div className="pe-grid-3">
                              <div className="pe-field">
                                <label htmlFor={`${baseId}-m-b-${idx}`}>Breakfast</label>
                                <input
                                  id={`${baseId}-m-b-${idx}`}
                                  type="text"
                                  value={meal.breakfast}
                                  onChange={e => setState(p => ({ ...p, meals: p.meals.map((m, i) => (i === idx ? { ...m, breakfast: e.target.value } : m)) }))}
                                />
                              </div>
                              <div className="pe-field">
                                <label htmlFor={`${baseId}-m-l-${idx}`}>Lunch</label>
                                <input
                                  id={`${baseId}-m-l-${idx}`}
                                  type="text"
                                  value={meal.lunch}
                                  onChange={e => setState(p => ({ ...p, meals: p.meals.map((m, i) => (i === idx ? { ...m, lunch: e.target.value } : m)) }))}
                                />
                              </div>
                              <div className="pe-field">
                                <label htmlFor={`${baseId}-m-d-${idx}`}>Dinner</label>
                                <input
                                  id={`${baseId}-m-d-${idx}`}
                                  type="text"
                                  value={meal.dinner}
                                  onChange={e => setState(p => ({ ...p, meals: p.meals.map((m, i) => (i === idx ? { ...m, dinner: e.target.value } : m)) }))}
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </fieldset>

                    <fieldset className="pe-group">
                      <legend>Grocery List ({state.items.length})</legend>
                      <div className="pe-inline-actions" style={{ marginBottom: '0.4rem' }}>
                        <button type="button" className="pe-btn-subtle" onClick={addItem}>
                          <Plus size={14} aria-hidden="true" /> Add grocery item
                        </button>
                      </div>
                      <div className="pe-item-list">
                        {state.items.map((item, idx) => (
                          <div key={item.id} className="pe-item-card">
                            <div className="pe-item-row-top">
                              <input
                                type="text"
                                aria-label={`Grocery ${idx + 1} name`}
                                value={item.label}
                                onChange={e => updateItem(item.id, { label: e.target.value })}
                              />
                              <div className="pe-item-reorder">
                                <button type="button" aria-label={`Move ${item.label} up`} disabled={idx === 0} onClick={() => moveItem(idx, -1)}>
                                  <ArrowUp size={13} />
                                </button>
                                <button type="button" aria-label={`Move ${item.label} down`} disabled={idx === state.items.length - 1} onClick={() => moveItem(idx, 1)}>
                                  <ArrowDown size={13} />
                                </button>
                                <button type="button" aria-label={`Remove ${item.label}`} onClick={() => removeItem(item.id)}>
                                  <Trash2 size={13} />
                                </button>
                              </div>
                            </div>
                            <div className="pe-item-row-meta pe-cols-3">
                              <label>
                                <span>Aisle</span>
                                <input type="text" value={item.category} onChange={e => updateItem(item.id, { category: e.target.value })} />
                              </label>
                              <label>
                                <span>Est.</span>
                                <input type="number" min={0} step={0.5} value={item.planned} onChange={e => updateItem(item.id, { planned: Math.max(0, Number(e.target.value) || 0) })} />
                              </label>
                              <label>
                                <span>Actual</span>
                                <input type="number" min={0} step={0.5} value={item.actual} onChange={e => updateItem(item.id, { actual: Math.max(0, Number(e.target.value) || 0) })} />
                              </label>
                            </div>
                            <label className="pe-toggle-item" style={{ marginTop: '0.4rem', minHeight: 28 }}>
                              <input
                                type="checkbox"
                                checked={Boolean(item.checked)}
                                onChange={() => toggleItemChecked(item.id)}
                              />
                              <span>Got it</span>
                            </label>
                          </div>
                        ))}
                      </div>
                    </fieldset>
                  </>
                )}

                {/* Extra Blank Rows & Notes */}
                <fieldset className="pe-group">
                  <legend>Extra Rows &amp; Notes</legend>
                  {template.kind !== 'savings-challenge' && (
                    <div className="pe-field">
                      <label htmlFor={`${baseId}-blank`}>
                        Extra blank rows for handwriting: <strong>{state.extraBlankRows}</strong>
                      </label>
                      <input
                        id={`${baseId}-blank`}
                        type="range"
                        min={0}
                        max={10}
                        value={state.extraBlankRows}
                        onChange={e => update('extraBlankRows', Number(e.target.value))}
                      />
                    </div>
                  )}
                  <div className="pe-field">
                    <label htmlFor={`${baseId}-nhead`}>Notes heading</label>
                    <input
                      id={`${baseId}-nhead`}
                      type="text"
                      value={state.notesHeading}
                      onChange={e => update('notesHeading', e.target.value)}
                    />
                  </div>
                  <div className="pe-field">
                    <label htmlFor={`${baseId}-ntext`}>Notes (leave empty for lined writing space)</label>
                    <textarea
                      id={`${baseId}-ntext`}
                      rows={3}
                      value={state.notesText}
                      onChange={e => update('notesText', e.target.value)}
                    />
                  </div>
                </fieldset>
              </div>
            )}

            {activeTab === 'style' && (
              <div className="pe-stack">
                <fieldset className="pe-group">
                  <legend>Color Theme</legend>
                  <div className="pe-theme-grid">
                    {(Object.keys(THEMES) as ThemeId[]).map(tid => {
                      const t = THEMES[tid]
                      const selected = !state.useCustomAccent && state.themeId === tid
                      return (
                        <button
                          key={tid}
                          type="button"
                          className={`pe-theme-swatch ${selected ? 'is-on' : ''}`}
                          onClick={() => setState(p => ({ ...p, themeId: tid, accentColor: t.accent, useCustomAccent: false }))}
                        >
                          <span className="pe-swatch-dot" style={{ backgroundColor: t.accent }} />
                          <span>{t.name}</span>
                        </button>
                      )
                    })}
                  </div>

                  <div className="pe-custom-accent">
                    <label htmlFor={`${baseId}-accent`}>Custom accent color</label>
                    <div className="pe-color-row">
                      <input
                        id={`${baseId}-accent`}
                        type="color"
                        value={state.accentColor}
                        onChange={e => setState(p => ({ ...p, accentColor: e.target.value, useCustomAccent: true }))}
                      />
                      <input
                        type="text"
                        aria-label="Custom accent hex color"
                        value={state.accentColor}
                        onChange={e => setState(p => ({ ...p, accentColor: e.target.value, useCustomAccent: true }))}
                        maxLength={7}
                      />
                    </div>
                  </div>
                </fieldset>

                <fieldset className="pe-group">
                  <legend>Typography &amp; Ink Mode</legend>
                  <div className="pe-field">
                    <label htmlFor={`${baseId}-font`}>Font style</label>
                    <div className="pe-seg-row pe-seg-wrap" role="group" aria-label="Font choice">
                      {([
                        ['sans', 'Modern Sans'],
                        ['serif', 'Editorial Serif'],
                        ['mono', 'Clean Mono'],
                        ['rounded', 'Rounded'],
                      ] as [FontChoice, string][]).map(([val, label]) => (
                        <button
                          key={val}
                          type="button"
                          className={`pe-seg-btn ${state.font === val ? 'is-on' : ''}`}
                          onClick={() => update('font', val)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pe-field">
                    <label>Ink / Contrast mode</label>
                    <div className="pe-seg-row" role="group" aria-label="Ink mode">
                      {([
                        ['light', 'Standard Light'],
                        ['ink-saver', 'Ink-Saver (B&W)'],
                        ['dark', 'Dark Mode'],
                      ] as [InkMode, string][]).map(([val, label]) => (
                        <button
                          key={val}
                          type="button"
                          className={`pe-seg-btn ${state.inkMode === val ? 'is-on' : ''}`}
                          onClick={() => update('inkMode', val)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                </fieldset>

                <fieldset className="pe-group">
                  <legend>Paper &amp; Orientation</legend>
                  <div className="pe-grid-2">
                    <div className="pe-field">
                      <label>Paper size</label>
                      <div className="pe-seg-row" role="group" aria-label="Paper size">
                        <button type="button" className={`pe-seg-btn ${state.paperSize === 'letter' ? 'is-on' : ''}`} onClick={() => update('paperSize', 'letter')}>
                          US Letter
                        </button>
                        <button type="button" className={`pe-seg-btn ${state.paperSize === 'a4' ? 'is-on' : ''}`} onClick={() => update('paperSize', 'a4')}>
                          A4
                        </button>
                      </div>
                    </div>
                    <div className="pe-field">
                      <label>Orientation</label>
                      <div className="pe-seg-row" role="group" aria-label="Page orientation">
                        <button type="button" className={`pe-seg-btn ${state.orientation === 'portrait' ? 'is-on' : ''}`} onClick={() => update('orientation', 'portrait')}>
                          Portrait
                        </button>
                        <button type="button" className={`pe-seg-btn ${state.orientation === 'landscape' ? 'is-on' : ''}`} onClick={() => update('orientation', 'landscape')}>
                          Landscape
                        </button>
                      </div>
                    </div>
                  </div>
                </fieldset>

                <fieldset className="pe-group">
                  <legend>Show / Hide Sections</legend>
                  <div className="pe-toggle-list">
                    <label className="pe-toggle-item">
                      <input type="checkbox" checked={state.sections.showMeta} onChange={e => updateSection('showMeta', e.target.checked)} />
                      <span>Period, Name &amp; Start Date box</span>
                    </label>
                    <label className="pe-toggle-item">
                      <input type="checkbox" checked={state.sections.showSummary} onChange={e => updateSection('showSummary', e.target.checked)} />
                      <span>Auto-calculated Summary Cards</span>
                    </label>
                    {template.kind === 'budget' && (
                      <label className="pe-toggle-item">
                        <input type="checkbox" checked={state.sections.showSplitGuide} onChange={e => updateSection('showSplitGuide', e.target.checked)} />
                        <span>50/30/20 or Custom Split Comparison</span>
                      </label>
                    )}
                    {(template.kind === 'savings-challenge' || template.kind === 'debt-payoff') && (
                      <label className="pe-toggle-item">
                        <input type="checkbox" checked={state.sections.showProgress} onChange={e => updateSection('showProgress', e.target.checked)} />
                        <span>Progress Bar</span>
                      </label>
                    )}
                    {template.kind === 'debt-payoff' && (
                      <label className="pe-toggle-item">
                        <input type="checkbox" checked={state.sections.showMilestones} onChange={e => updateSection('showMilestones', e.target.checked)} />
                        <span>Payoff Milestone Badges</span>
                      </label>
                    )}
                    {template.kind === 'meal-planner' && (
                      <>
                        <label className="pe-toggle-item">
                          <input type="checkbox" checked={state.sections.showMealGrid} onChange={e => updateSection('showMealGrid', e.target.checked)} />
                          <span>Weekly Meal Grid (Mon–Sun)</span>
                        </label>
                        <label className="pe-toggle-item">
                          <input type="checkbox" checked={state.sections.showGroceryList} onChange={e => updateSection('showGroceryList', e.target.checked)} />
                          <span>Grocery Budget Checklist</span>
                        </label>
                        <label className="pe-toggle-item">
                          <input type="checkbox" checked={state.sections.showPantryNotes} onChange={e => updateSection('showPantryNotes', e.target.checked)} />
                          <span>Pantry / Freezer On Hand</span>
                        </label>
                      </>
                    )}
                    {template.kind !== 'savings-challenge' && (
                      <label className="pe-toggle-item">
                        <input type="checkbox" checked={state.sections.showBlankRows} onChange={e => updateSection('showBlankRows', e.target.checked)} />
                        <span>Extra Blank Rows</span>
                      </label>
                    )}
                    <label className="pe-toggle-item">
                      <input type="checkbox" checked={state.sections.showNotes} onChange={e => updateSection('showNotes', e.target.checked)} />
                      <span>Notes Box</span>
                    </label>
                    <label className="pe-toggle-item">
                      <input type="checkbox" checked={state.sections.showFooter} onChange={e => updateSection('showFooter', e.target.checked)} />
                      <span>BudgetLoom Footer Line</span>
                    </label>
                  </div>
                </fieldset>
              </div>
            )}

            {activeTab === 'export' && (
              <div className="pe-stack">
                <fieldset className="pe-group">
                  <legend>Download &amp; Print (100% In Browser)</legend>
                  <p className="pe-help">Nothing is sent to a server. Your exported file matches the preview with clean margins and zero site chrome.</p>

                  <button
                    type="button"
                    className="btn btn-primary pe-full-btn"
                    onClick={handleExportPdf}
                    disabled={busyAction !== null}
                  >
                    <FileText size={16} aria-hidden="true" />
                    {busyAction === 'pdf'
                      ? 'Generating PDF…'
                      : `Download Print-Ready PDF (${state.paperSize.toUpperCase()} · ${state.orientation})`}
                  </button>

                  <button type="button" className="btn btn-ghost pe-full-btn" onClick={handlePrint}>
                    <Printer size={16} aria-hidden="true" />
                    Print Sheet Now (Clean Print CSS)
                  </button>

                  <div className="pe-export-card">
                    <label htmlFor={`${baseId}-png-preset`}>PNG Image Size</label>
                    <select
                      id={`${baseId}-png-preset`}
                      value={pngPreset}
                      onChange={e => setPngPreset(e.target.value as PngPreset)}
                    >
                      <option value="sheet">Full Sheet (High-Res Print PNG)</option>
                      <option value="phone-wallpaper">Phone Wallpaper (1080 × 1920)</option>
                      <option value="social-square">Social Square Post (1080 × 1080)</option>
                    </select>
                    <button
                      type="button"
                      className="btn btn-ghost pe-full-btn"
                      onClick={() => handleExportPng()}
                      disabled={busyAction !== null}
                    >
                      <ImageIcon size={16} aria-hidden="true" />
                      {busyAction === 'png' ? 'Rendering PNG…' : 'Download PNG Image'}
                    </button>
                  </div>

                  {template.supportsCsv && (
                    <button type="button" className="btn btn-ghost pe-full-btn" onClick={handleExportCsv}>
                      <FileSpreadsheet size={16} aria-hidden="true" />
                      Download CSV (Excel &amp; Google Sheets)
                    </button>
                  )}
                </fieldset>

                <fieldset className="pe-group">
                  <legend>Share or Reset Setup</legend>
                  <p className="pe-help">Your settings are saved in your browser automatically. Copy a share link to encode your customized layout directly in the URL.</p>
                  <button type="button" className="btn btn-ghost pe-full-btn" onClick={handleCopyShareLink}>
                    {copiedShare ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                    {copiedShare ? 'Share Link Copied!' : 'Copy Share Link'}
                  </button>
                  <button type="button" className="pe-btn-danger-outline pe-full-btn" onClick={handleReset}>
                    <RotateCcw size={15} aria-hidden="true" />
                    Reset to Default Template
                  </button>
                </fieldset>
              </div>
            )}
          </div>
        </aside>

        {/* Live Preview Column */}
        <section className="pe-preview-col" aria-label="Live printable preview">
          <div className="pe-preview-head" data-export-ignore="true">
            <span className="pe-preview-badge">
              Live Preview · {state.paperSize === 'a4' ? 'A4' : 'US Letter'} · {state.orientation === 'landscape' ? 'Landscape' : 'Portrait'}
            </span>
            <span className="pe-preview-tip">Click tiles or checkboxes directly to fill in</span>
          </div>

          <div ref={viewportRef} className="pe-preview-viewport">
            <div
              className="pe-preview-scaler-box"
              style={{
                width: `${Math.round(naturalSheetWidth * previewScale)}px`,
                height: `${scaledHeight}px`,
              }}
            >
              <div
                className="pe-preview-scaler"
                style={{
                  width: `${naturalSheetWidth}px`,
                  transform: `scale(${previewScale})`,
                  transformOrigin: 'top left',
                }}
              >
                <PrintablePreviewSheet
                  state={state}
                  kind={template.kind}
                  sheetRef={sheetRef}
                  onToggleItemChecked={toggleItemChecked}
                  onToggleChallengeTile={toggleChallengeTile}
                  onToggleDebtMilestone={toggleDebtMilestone}
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
