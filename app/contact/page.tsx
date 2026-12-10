import type { Metadata } from 'next'
import Link from 'next/link'
import { PageLayout } from '@/app/components/ds/PageLayout'
import { site } from '@/lib/config'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Contact',
  description:
    'Contact the BudgetLoom team to report a calculator bug, request a new student tool, suggest an editorial correction, or ask about site sponsorships.',
  path: '/contact',
  image: '/opengraph-image',
})

export default function ContactPage() {
  return (
    <PageLayout
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      eyebrow="Get in touch"
      title="Contact BudgetLoom"
      description="Questions about a calculator, content corrections, or sponsorship inquiries."
    >
      <p>
        For product feedback, formula bug reports, editorial corrections, or partnership inquiries, email us and we will reply within 2 business days.
      </p>
      <p>
        <strong>Email:</strong> <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
      <h2>Reporting a correction</h2>
      <p>
        If a calculator result, printable export, or guide citation looks off, please include the page URL and what numbers you entered. We review and fix confirmed issues promptly under our{' '}
        <Link href="/editorial-policy">Editorial Policy</Link>.
      </p>
    </PageLayout>
  )
}
