/**
 * Sponsor slots and homepage strip configuration.
 *
 * Replace `null` or empty array with real HTTPS entries to render sponsors.
 * Links always use rel="sponsored noopener noreferrer" and are labeled clearly.
 * This file does not load an ad network.
 */
export type SponsorPlacement = {
  headline: string
  body: string
  href: string
  cta?: string
}

export type SponsorCard = {
  id: string
  name: string
  tagline: string
  href: string
  badge?: string
  monogram?: string
  color?: string
}

export const sponsorSlots: {
  homepage: SponsorPlacement | null
  toolPage: SponsorPlacement | null
} = {
  homepage: null,
  toolPage: null,
}

export const sidebarSponsor: SponsorPlacement | null = null

export const homepageStripSponsors: SponsorCard[] = []

/**
 * Toggle whether the homepage sponsor strip renders crisp "Your brand here"
 * open slot cards alongside the "Want this slot? DM me on X" card when fewer
 * than 3 active sponsors are configured.
 */
export const SHOW_OPEN_SPONSOR_SLOTS = true
export const SPONSOR_STRIP_OPEN_SLOTS = 2

export type SponsorSlotName = keyof typeof sponsorSlots

export function getSponsor(slot: SponsorSlotName): SponsorPlacement | null {
  const placement = sponsorSlots[slot]
  if (!placement) return null
  const href = placement.href?.trim()
  const headline = placement.headline?.trim()
  if (!headline || !href || !/^https:\/\//i.test(href)) return null
  return {
    headline,
    body: placement.body?.trim() || '',
    href,
    cta: placement.cta?.trim() || 'Learn more',
  }
}

export function getSidebarSponsor(): SponsorPlacement | null {
  if (!sidebarSponsor) return null
  const href = sidebarSponsor.href?.trim()
  const headline = sidebarSponsor.headline?.trim()
  if (!headline || !href || !/^https:\/\//i.test(href)) return null
  return {
    headline,
    body: sidebarSponsor.body?.trim() || '',
    href,
    cta: sidebarSponsor.cta?.trim() || 'Visit',
  }
}

export function getHomepageStripSponsors(): SponsorCard[] {
  return homepageStripSponsors.filter(
    item =>
      Boolean(item.name?.trim()) &&
      Boolean(item.href?.trim()) &&
      /^https:\/\//i.test(item.href.trim())
  )
}
