import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { CategoryIcon } from '@/app/components/ds/CategoryIcon'
import { ToolMiniPreview } from './ToolMiniPreview'
import {
  getCategory,
  getToolTypeLabel,
  type ToolCategorySlug,
  type ToolKind,
} from '@/lib/tools'

export type ToolCardItem = {
  slug: string
  href: string
  title: string
  summary: string
  category: ToolCategorySlug
  kind: ToolKind
}

export function ToolCard({
  tool,
  variant = 'card',
  headingLevel = 'h3',
  rank,
  metaText,
}: {
  tool: ToolCardItem
  variant?: 'card' | 'row'
  headingLevel?: 'h2' | 'h3'
  rank?: string
  metaText?: string
}) {
  const categoryName = getCategory(tool.category)?.name || tool.category
  const typeLabel = getToolTypeLabel(tool)
  const Heading = headingLevel

  if (variant === 'row') {
    return (
      <Link href={tool.href} className="tc-row" prefetch={false}>
        <span className="tc-row-left">
          {rank ? <span className="tc-row-rank">{rank}</span> : null}
          <span className="cat-icon-sq" data-cat={tool.category}>
            <CategoryIcon category={tool.category} size={12} />
          </span>
          <span className="tc-row-title">{tool.title}</span>
        </span>
        <span className="tc-row-meta">{metaText || categoryName}</span>
      </Link>
    )
  }

  return (
    <Link href={tool.href} className="tc-card" prefetch={false}>
      <div className="tc-preview">
        <ToolMiniPreview slug={tool.slug} category={tool.category} />
      </div>
      <div className="tc-body">
        <div className="tc-title-row">
          <span className="cat-icon-sq" data-cat={tool.category}>
            <CategoryIcon category={tool.category} size={13} />
          </span>
          <Heading className="tc-title">{tool.title}</Heading>
        </div>
        <p className="tc-desc">{tool.summary}</p>
        <div className="tc-tags">
          <span className="tc-tag tc-tag--cat" data-cat={tool.category}>
            {categoryName}
          </span>
          <span className="tc-tag tc-tag--type">{typeLabel}</span>
        </div>
      </div>
    </Link>
  )
}

export function ToolSeeAllCard({
  href,
  label,
  sublabel,
}: {
  href: string
  label: string
  sublabel: string
}) {
  return (
    <Link href={href} className="tc-card tc-card--seeall" prefetch={false}>
      <div className="tc-seeall-inner">
        <span className="tc-seeall-label">{label}</span>
        <span className="tc-seeall-sub">{sublabel}</span>
        <span className="tc-seeall-cta">
          Explore <ArrowRight size={14} aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}

export function ToolCardGrid({
  count,
  children,
}: {
  count: number
  children: ReactNode
}) {
  const twoCol = count === 2 || count === 4
  return <div className={`tc-grid ${twoCol ? 'tc-grid--2' : ''}`}>{children}</div>
}
