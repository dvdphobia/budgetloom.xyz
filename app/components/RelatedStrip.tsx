import { ToolCard, ToolCardGrid } from '@/app/components/shell/ToolCard'
import { getRelated, getTool } from '@/lib/tools'

export default function RelatedStrip({ slug }: { slug: string }) {
  const tool = getTool(slug)
  if (!tool) return null
  const related = getRelated(tool)
  if (!related.length) return null
  return (
    <div className="related-tools">
      <h2>Related tools</h2>
      <ToolCardGrid count={related.length}>
        {related.map(item => (
          <ToolCard key={item.slug} tool={item} headingLevel="h3" />
        ))}
      </ToolCardGrid>
    </div>
  )
}
