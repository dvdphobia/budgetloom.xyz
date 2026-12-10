/**
 * Sponsor slots. Both render nothing until configured.
 *
 * Replace `null` with an object to show a slot. Leave it null and the
 * page skips the slot entirely — no empty box, no third-party request.
 *
 * homepage: banner under the search on the tools directory.
 * toolPage: slot under the title on every tool page.
 *
 * Example:
 * homepage: {
 *   headline: 'A student checking account with no monthly fee',
 *   body: 'One sentence in your own words. Keep it honest.',
 *   href: 'https://example.com/?utm_source=budgetloom',
 *   cta: 'See the offer',
 * }
 *
 * The label "Sponsor" is always shown. Links use rel="sponsored".
 * This file does not load an ad network. Existing AdSense units are
 * unchanged and still depend on their own environment variables.
 */
export type SponsorPlacement = {
  headline: string
  body: string
  href: string
  cta?: string
}

export const sponsorSlots: {
  homepage: SponsorPlacement | null
  toolPage: SponsorPlacement | null
} = {
  homepage: null,
  toolPage: null,
}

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
