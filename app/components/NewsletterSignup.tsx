import EmailForm from './EmailForm'
import { Icon } from './Icons'

export default function NewsletterSignup({
  compact = false,
  tag = 'budgetloom-updates',
}: {
  compact?: boolean
  tag?: string
}) {
  if (!process.env.MAILERLITE_API_KEY) return null

  if (compact) {
    return (
      <div className="site-footer-newsletter">
        <div>
          <strong style={{ display: 'block', fontSize: 'var(--text-base)' }}>
            New tools and student money notes
          </strong>
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
            Optional: new tools and guides by email. No sign-up wall, ever.
          </span>
        </div>
        <EmailForm cta="Subscribe" tag={tag} />
      </div>
    )
  }

  return (
    <div className="ds-newsletter" id="free-library">
      <h2>Want updates when we ship new tools?</h2>
      <p>
        Optional: new tools and guides by email. Every calculator and printable editor works without an address.
      </p>
      <EmailForm cta="Send updates" tag={tag} />
      <div className="lead-perks">
        <span className="lead-perk">
          <Icon.check className="" /> Optional always
        </span>
        <span className="lead-perk">
          <Icon.check className="" /> No spam
        </span>
        <span className="lead-perk">
          <Icon.check className="" /> Unsubscribe anytime
        </span>
      </div>
    </div>
  )
}
