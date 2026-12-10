import { ChevronDown } from 'lucide-react'

export type FaqItem = { q: string; a: string }

export function buildFaqSchema(items: FaqItem[]) {
  if (!items.length) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }
}

export function FaqList({
  title = 'Questions',
  items,
  includeSchema = true,
}: {
  title?: string
  items: FaqItem[]
  includeSchema?: boolean
}) {
  if (!items.length) return null
  const schema = includeSchema ? buildFaqSchema(items) : null

  return (
    <section className="ds-faq" aria-label={title}>
      {schema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ) : null}
      <h2>{title}</h2>
      <div className="faq-list">
        {items.map((item, idx) => (
          <details className="faq-item" key={item.q} open={idx === 0}>
            <summary>
              <span>{item.q}</span>
              <ChevronDown size={18} aria-hidden="true" />
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
