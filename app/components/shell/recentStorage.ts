export type RecentToolEntry = {
  slug: string
  ts: number
}

const STORAGE_KEY = 'bl-recent-tools'
const MAX_RECENT = 8
export const RECENT_EVENT = 'bl-recent-updated'

export function getRecentToolEntries(): RecentToolEntry[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (item): item is RecentToolEntry =>
        Boolean(item && typeof item.slug === 'string' && typeof item.ts === 'number')
    )
  } catch {
    return []
  }
}

export function recordToolVisit(slug: string): void {
  if (typeof window === 'undefined' || !slug) return
  try {
    const existing = getRecentToolEntries().filter(entry => entry.slug !== slug)
    const next: RecentToolEntry[] = [{ slug, ts: Date.now() }, ...existing].slice(0, MAX_RECENT)
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    window.dispatchEvent(new CustomEvent(RECENT_EVENT))
  } catch {
    // ignore storage errors in private browsing
  }
}

export function clearRecentTools(): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(STORAGE_KEY)
    window.dispatchEvent(new CustomEvent(RECENT_EVENT))
  } catch {
    // ignore
  }
}
