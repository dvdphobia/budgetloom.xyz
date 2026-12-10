import { ArrowRight } from 'lucide-react'
import { site } from '@/lib/config'
import { getHomepageStripSponsors } from '@/lib/sponsors'

export function SponsorStrip() {
  const active = getHomepageStripSponsors()

  if (active.length === 0) {
    return (
      <section className="jk-sponsor-wrap" aria-label="Sponsorship">
        <a
          href={site.xUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="jk-sponsor-card jk-sponsor-card--open"
        >
          <span className="jk-sponsor-card-left">
            <span className="jk-sponsor-mark" aria-hidden="true">
              𝕏
            </span>
            <span>
              <span className="jk-sponsor-title">Your brand here</span>
              <span className="jk-sponsor-tag">DM {site.xHandle} on X</span>
            </span>
          </span>
          <ArrowRight size={14} aria-hidden="true" style={{ color: 'var(--text-subtle)', flexShrink: 0 }} />
        </a>
      </section>
    )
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
      </div>
    </section>
  )
}
