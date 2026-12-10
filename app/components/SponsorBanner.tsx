import { getSponsor, type SponsorSlotName } from '@/lib/sponsors'

export default function SponsorBanner({ slot }: { slot: SponsorSlotName }) {
  const sponsor = getSponsor(slot)
  if (!sponsor) return null
  return (
    <aside className="sponsor-banner" aria-label="Sponsor">
      <span className="sponsor-label">Sponsor</span>
      <a href={sponsor.href} rel="sponsored noopener noreferrer" target="_blank">
        <strong>{sponsor.headline}</strong>
        {sponsor.body ? <span>{sponsor.body}</span> : null}
      </a>
      <span className="sponsor-cta">{sponsor.cta}</span>
    </aside>
  )
}
