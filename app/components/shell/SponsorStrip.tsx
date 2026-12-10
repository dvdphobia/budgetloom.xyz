import Link from 'next/link'
import { ArrowRight, Plus } from 'lucide-react'
import { site } from '@/lib/config'
import {
  getHomepageStripSponsors,
  SHOW_OPEN_SPONSOR_SLOTS,
  SPONSOR_STRIP_OPEN_SLOTS,
} from '@/lib/sponsors'

export function SponsorStrip() {
  const active = getHomepageStripSponsors()
  const openSlotCount = SHOW_OPEN_SPONSOR_SLOTS
    ? Math.max(0, SPONSOR_STRIP_OPEN_SLOTS - active.length)
    : 0

  if (active.length === 0 && !SHOW_OPEN_SPONSOR_SLOTS) {
    return null
  }

  return (
    <section className="jk-sponsor-wrap" aria-label="Sponsors">
      <div className="jk-sponsor-label">Sponsored by</div>
      <div className="jk-sponsor-grid">
        {active.map(s => (
          <a
            key={s.id}
            href={s.href}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="jk-sponsor-card"
          >
            <span className="jk-sponsor-card-left">
              <span className="jk-sponsor-mark">{s.monogram || s.name.slice(0, 2).toUpperCase()}</span>
              <span>
                <span className="jk-sponsor-title">{s.name}</span>
                <span className="jk-sponsor-tag">{s.tagline}</span>
              </span>
            </span>
            <ArrowRight size={14} aria-hidden="true" style={{ color: 'var(--text-subtle)', flexShrink: 0 }} />
          </a>
        ))}

        {Array.from({ length: openSlotCount }).map((_, idx) => (
          <Link key={`open-${idx}`} href="/contact" className="jk-sponsor-card jk-sponsor-card--open" prefetch={false}>
            <span className="jk-sponsor-card-left">
              <span className="jk-sponsor-mark">
                <Plus size={14} aria-hidden="true" />
              </span>
              <span>
                <span className="jk-sponsor-title">Your brand here</span>
                <span className="jk-sponsor-tag">This slot is open · Contact us</span>
              </span>
            </span>
            <ArrowRight size={14} aria-hidden="true" style={{ color: 'var(--text-subtle)', flexShrink: 0 }} />
          </Link>
        ))}

        <a
          href={site.xUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="jk-sponsor-card jk-sponsor-card--cta"
        >
          <span className="jk-sponsor-card-left">
            <span className="jk-sponsor-mark" style={{ background: 'var(--primary)', color: 'var(--on-primary)', borderColor: 'transparent' }}>
              𝕏
            </span>
            <span>
              <span className="jk-sponsor-title">Want this slot?</span>
              <span className="jk-sponsor-tag">DM me on X {site.xHandle}</span>
            </span>
          </span>
          <ArrowRight size={14} aria-hidden="true" style={{ color: 'var(--primary)', flexShrink: 0 }} />
        </a>
      </div>
    </section>
  )
}
