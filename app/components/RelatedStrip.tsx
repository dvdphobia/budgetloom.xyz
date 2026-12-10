import Link from 'next/link'
import { getCategory, getRelated, getTool } from '@/lib/tools'

export default function RelatedStrip({ slug }: { slug: string }) {
  const tool = getTool(slug)
  if (!tool) return null
  const related = getRelated(tool)
  if (!related.length) return null
  return (
    <div className="related-tools">
      <h2>Related tools</h2>
      <div className="tool-grid">
        {related.map(item => (
          <Link key={item.slug} href={item.href} className="tool-card">
            <span className="tool-card-kicker">{getCategory(item.category)?.name}</span>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
