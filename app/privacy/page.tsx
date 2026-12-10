import type { Metadata } from 'next'
import { PageLayout } from '@/app/components/ds/PageLayout'
import { site } from '@/lib/config'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy',
  description:
    'See how BudgetLoom keeps your student budget numbers, grades, and drafts inside your browser, plus how we handle local storage, analytics, and sponsors.',
  path: '/privacy',
  image: '/opengraph-image',
})

export default function PrivacyPage() {
  return (
    <PageLayout
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy' }]}
      eyebrow="Privacy-first"
      title="Privacy Policy"
      description="Last updated: December 10, 2026"
    >
      <p>
        BudgetLoom is designed so you can use every calculator and printable editor without creating an account or uploading personal financial data.
      </p>

      <h2>Tools that run in your browser</h2>
      <p>
        Budget, loan, grade, citation, timer, and printable tools run locally in your browser tab. The numbers, expenses, grades, and text you enter are never sent to BudgetLoom servers. Exported PDF, PNG, and CSV files are generated directly on your device.
      </p>

      <h2>Saved data in localStorage</h2>
      <p>
        When you edit a printable template, save a monthly budget, track subscriptions, or toggle light/dark mode (<code>bl-theme</code>), your browser stores that preference or draft in <code>localStorage</code> on your device. Clearing site data or clicking Reset removes it.
      </p>

      <h2>Analytics</h2>
      <p>
        BudgetLoom uses Google Analytics (<code>G-CRZCXM56DQ</code>) to understand aggregate page traffic and tool usage. We do not send budget amounts, grade inputs, or email addresses to analytics.
      </p>

      <h2>Advertising and sponsors</h2>
      <p>
        When Google AdSense is enabled on guide pages, third-party advertising cookies may be used according to Google’s ad policies. You can manage or disable cookies in your browser settings. Labeled sponsor links never run inside calculators or exports.
      </p>

      <h2>Optional email updates</h2>
      <p>
        If our optional newsletter signup is active and you choose to subscribe, your email address is processed through MailerLite solely to send new tool and guide updates. There are no sign-up walls, and you can unsubscribe at any time.
      </p>

      <h2>Affiliate links</h2>
      <p>
        Some guides include clearly labeled Amazon affiliate cards. If you click and make a purchase, BudgetLoom may earn a commission at no extra cost to you.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </PageLayout>
  )
}
