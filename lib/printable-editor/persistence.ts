import type { PrintableEditorState, PrintableTemplateId } from './types'

const STORAGE_PREFIX = 'budgetloom:printable:v1:'

export function getStorageKey(templateId: PrintableTemplateId): string {
  return `${STORAGE_PREFIX}${templateId}`
}

export function loadSavedState(
  templateId: PrintableTemplateId,
  fallback: PrintableEditorState
): PrintableEditorState | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(getStorageKey(templateId))
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return mergeSafeState(fallback, parsed)
  } catch {
    return null
  }
}

export function saveStateToStorage(state: PrintableEditorState): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(getStorageKey(state.templateId), JSON.stringify(state))
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function clearSavedState(templateId: PrintableTemplateId): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(getStorageKey(templateId))
  } catch {
    // Ignore
  }
}

// URL-safe UTF-8 base64 encoding for client-only share links (no backend)
function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input)
  let binary = ''
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i])
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(encoded: string): string {
  const padded = encoded.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((encoded.length + 3) % 4)
  const binary = atob(padded)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return new TextDecoder().decode(bytes)
}

/**
 * Only encodes keys that differ from defaults so share URLs stay compact and clean.
 */
export function encodeShareHash(
  state: PrintableEditorState,
  defaultState: PrintableEditorState
): string {
  const diff: Record<string, unknown> = {}
  const keys = Object.keys(state) as (keyof PrintableEditorState)[]
  for (const key of keys) {
    if (key === 'version' || key === 'templateId') continue
    const val = state[key]
    const def = defaultState[key]
    if (JSON.stringify(val) !== JSON.stringify(def)) {
      diff[key] = val
    }
  }
  if (Object.keys(diff).length === 0) return ''
  return `s=${toBase64Url(JSON.stringify(diff))}`
}

export function decodeShareFromLocation(
  fallback: PrintableEditorState
): PrintableEditorState | null {
  if (typeof window === 'undefined') return null
  try {
    const hash = window.location.hash.replace(/^#/, '')
    const search = window.location.search.replace(/^\?/, '')
    const params = new URLSearchParams(hash.includes('s=') ? hash : search)
    const payload = params.get('s')
    if (!payload) return null
    const json = fromBase64Url(payload)
    const parsed = JSON.parse(json)
    return mergeSafeState(fallback, parsed)
  } catch {
    return null
  }
}

export function buildShareUrl(
  state: PrintableEditorState,
  defaultState: PrintableEditorState
): string {
  if (typeof window === 'undefined') return ''
  const base = `${window.location.origin}${window.location.pathname}`
  const hash = encodeShareHash(state, defaultState)
  return hash ? `${base}#${hash}` : base
}

export function mergeSafeState(
  fallback: PrintableEditorState,
  candidate: unknown
): PrintableEditorState {
  if (!candidate || typeof candidate !== 'object') return fallback
  const obj = candidate as Partial<PrintableEditorState>
  return {
    ...fallback,
    ...obj,
    version: 1,
    templateId: fallback.templateId,
    sections: {
      ...fallback.sections,
      ...(obj.sections && typeof obj.sections === 'object' ? obj.sections : {}),
    },
    items: Array.isArray(obj.items) ? obj.items : fallback.items,
    debts: Array.isArray(obj.debts) ? obj.debts : fallback.debts,
    meals: Array.isArray(obj.meals) ? obj.meals : fallback.meals,
    pantryItems: Array.isArray(obj.pantryItems) ? obj.pantryItems : fallback.pantryItems,
    completedTileIndices: Array.isArray(obj.completedTileIndices)
      ? obj.completedTileIndices.filter(n => typeof n === 'number')
      : fallback.completedTileIndices,
    completedMilestones: Array.isArray(obj.completedMilestones)
      ? obj.completedMilestones.filter(n => typeof n === 'number')
      : fallback.completedMilestones,
  }
}
