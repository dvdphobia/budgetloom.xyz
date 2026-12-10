import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import SavingsChallengeBuilder from '@/app/components/SavingsChallengeBuilder'
import { ToolShell } from '@/app/components/ds/ToolShell'
import { site } from '@/lib/config'
import { getTool } from '@/lib/tools'

const tool = getTool('savings-challenge-generator')

export const metadata: Metadata = {
  title: 'Free 30-Day Savings Challenge Generator',
  description:
    'Create a custom 30-day savings challenge with exact deposits, a printable schedule and a downloadable CSV.',
  alternates: { canonical: `${site.url}/tools/savings-challenge-generator` },
  openGraph: {
    title: 'Free 30-Day Savings Challenge Generator',
    description: 'Choose a goal and make thirty daily deposits that total the exact amount you pick.',
    url: `${site.url}/tools/savings-challenge-generator`,
    type: 'website',
    images: [
      { url: '/opengraph-image', width: 1200, height: 630, alt: '30-day savings challenge generator' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free 30-Day Savings Challenge Generator',
    description: 'Choose a goal and make thirty daily deposits that total the exact amount you pick.',
    images: ['/opengraph-image'],
  },
}

export default function Page() {
  if (!tool) notFound()
  return (
    <ToolShell
      tool={tool}
      titleOverride="30-day savings challenge generator"
      descriptionOverride="Choose a goal and make thirty daily deposits that total the exact amount you pick."
      ogImagePath="/opengraph-image"
      extraAfterWidget={
        <div className="callout">
          <h2>Want a customized printable tracker?</h2>
          <p>
            Open the interactive 30-day savings challenge editor to customize colors, milestones, and export Letter or A4 PDFs.
          </p>
          <Link href="/printables/30-day-savings-challenge" className="ds-btn ds-btn--primary">
            Open printable savings challenge
          </Link>
        </div>
      }
    >
      <SavingsChallengeBuilder />
    </ToolShell>
  )
}
