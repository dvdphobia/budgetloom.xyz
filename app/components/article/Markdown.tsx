import Link from 'next/link'
import { Fragment, type ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import AdSlot from '@/app/components/AdSlot'
import { FaqList, type FaqItem } from '@/app/components/ds/FaqList'
import { toolWidgets } from '@/app/components/tools/widgets'
import { getTool } from '@/lib/tools'

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function extractToc(content: string): { id: string; text: string }[] {
  const headings: { id: string; text: string }[] = []
  for (const line of content.split(/\r?\n/)) {
    const m = line.match(/^##\s+(.+)/)
    if (m) {
      const text = m[1].trim()
      headings.push({ text, id: slugifyHeading(text) })
    }
  }
  return headings
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = []
  const tokenRe = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g
  let lastIndex = 0
  let idx = 0
  let match: RegExpExecArray | null

  while ((match = tokenRe.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index))
    }
    const token = match[0]
    const k = `${keyPrefix}-${idx++}`

    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(<strong key={k}>{renderInline(token.slice(2, -2), k)}</strong>)
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(<em key={k}>{renderInline(token.slice(1, -1), k)}</em>)
    } else if (token.startsWith('[')) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (linkMatch) {
        const [, label, href] = linkMatch
        if (href.startsWith('/')) {
          nodes.push(
            <Link key={k} href={href}>
              {label}
            </Link>
          )
        } else if (/^https?:\/\//i.test(href)) {
          nodes.push(
            <a key={k} href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          )
        } else {
          nodes.push(label)
        }
      } else {
        nodes.push(token)
      }
    }
    lastIndex = match.index + token.length
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex))
  }
  return nodes
}

function ToolCalloutCard({ slug }: { slug: string }) {
  const tool = getTool(slug)
  if (!tool) return null
  return (
    <aside className="tool-callout-card" aria-label={`Try ${tool.title}`}>
      <div>
        <span className="eyebrow">Try the tool</span>
        <strong>{tool.title}</strong>
        <p>{tool.summary} Runs free in your browser.</p>
      </div>
      <Link href={tool.href} className="ds-btn ds-btn--primary ds-btn--sm">
        Open tool <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </aside>
  )
}

function ToolEmbedBox({ slug }: { slug: string }) {
  const tool = getTool(slug)
  const Widget = toolWidgets[slug]
  if (!tool) return null
  if (!tool.builtHere || !Widget) {
    return <ToolCalloutCard slug={slug} />
  }
  return (
    <aside className="tool-embed-box" aria-label={tool.title}>
      <div className="tool-embed-head">
        <div>
          <span className="eyebrow">Interactive calculator</span>
          <strong style={{ display: 'block', fontSize: 'var(--text-base)' }}>
            {tool.title}
          </strong>
        </div>
        <Link href={tool.href} className="ds-btn ds-btn--ghost ds-btn--sm">
          Full page <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
      <Widget />
    </aside>
  )
}

type BlockEntry = {
  key: string
  isSpecial?: boolean
  node: ReactNode
}

function parseBodyBlocks(lines: string[]): BlockEntry[] {
  const blocks: BlockEntry[] = []
  let i = 0

  while (i < lines.length) {
    const raw = lines[i]
    const trimmed = raw.trim()

    if (!trimmed) {
      i++
      continue
    }

    const embedMatch = trimmed.match(/^\[\[embed:([a-z0-9-]+)\]\]$/)
    if (embedMatch) {
      blocks.push({
        key: `embed-${i}`,
        isSpecial: true,
        node: <ToolEmbedBox key={`embed-${i}`} slug={embedMatch[1]} />,
      })
      i++
      continue
    }

    const toolMatch = trimmed.match(/^\[\[tool:([a-z0-9-]+)\]\]$/)
    if (toolMatch) {
      blocks.push({
        key: `tool-${i}`,
        isSpecial: true,
        node: <ToolCalloutCard key={`tool-${i}`} slug={toolMatch[1]} />,
      })
      i++
      continue
    }

    const h2 = trimmed.match(/^##\s+(.+)/)
    if (h2) {
      const heading = h2[1].trim()
      blocks.push({
        key: `h2-${i}`,
        node: (
          <h2 key={`h2-${i}`} id={slugifyHeading(heading)}>
            {renderInline(heading, `h2-${i}`)}
          </h2>
        ),
      })
      i++
      continue
    }

    const h3 = trimmed.match(/^###\s+(.+)/)
    if (h3) {
      const heading = h3[1].trim()
      blocks.push({
        key: `h3-${i}`,
        node: (
          <h3 key={`h3-${i}`} id={slugifyHeading(heading)}>
            {renderInline(heading, `h3-${i}`)}
          </h3>
        ),
      })
      i++
      continue
    }

    // Blockquote callout
    if (trimmed.startsWith('> ')) {
      const quoteLines: string[] = []
      const start = i
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quoteLines.push(lines[i].trim().slice(2))
        i++
      }
      blocks.push({
        key: `bq-${start}`,
        isSpecial: true,
        node: (
          <blockquote key={`bq-${start}`}>
            <p>{renderInline(quoteLines.join(' '), `bq-${start}`)}</p>
          </blockquote>
        ),
      })
      continue
    }

    // Pipe table
    if (
      trimmed.startsWith('|') &&
      i + 1 < lines.length &&
      /^\|[\s:|-]+\|?$/.test(lines[i + 1].trim())
    ) {
      const start = i
      const parseRow = (row: string) =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map(cell => cell.trim())

      const headers = parseRow(lines[i])
      i += 2
      const rows: string[][] = []
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseRow(lines[i]))
        i++
      }
      blocks.push({
        key: `tbl-${start}`,
        node: (
          <div className="article-table-wrap" key={`tbl-${start}`}>
            <table className="article-table">
              <thead>
                <tr>
                  {headers.map((h, hi) => (
                    <th key={hi}>{renderInline(h, `th-${start}-${hi}`)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, ri) => (
                  <tr key={ri}>
                    {r.map((cell, ci) => (
                      <td key={ci}>{renderInline(cell, `td-${start}-${ri}-${ci}`)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ),
      })
      continue
    }

    // Unordered list
    if (/^-\s+/.test(trimmed)) {
      const items: string[] = []
      const start = i
      while (i < lines.length && /^-\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^-\s+/, ''))
        i++
      }
      blocks.push({
        key: `ul-${start}`,
        node: (
          <ul key={`ul-${start}`}>
            {items.map((item, idx) => (
              <li key={idx}>{renderInline(item, `ul-${start}-${idx}`)}</li>
            ))}
          </ul>
        ),
      })
      continue
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = []
      const start = i
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''))
        i++
      }
      blocks.push({
        key: `ol-${start}`,
        node: (
          <ol key={`ol-${start}`}>
            {items.map((item, idx) => (
              <li key={idx}>{renderInline(item, `ol-${start}-${idx}`)}</li>
            ))}
          </ol>
        ),
      })
      continue
    }

    // Paragraph (collect consecutive plain lines)
    const paraLines: string[] = []
    const start = i
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(##|###|-\s+|\d+\.\s+|>\s+|\[\[|\|)/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim())
      i++
    }
    if (paraLines.length > 0) {
      blocks.push({
        key: `p-${start}`,
        node: <p key={`p-${start}`}>{renderInline(paraLines.join(' '), `p-${start}`)}</p>,
      })
    } else {
      i++
    }
  }

  return blocks
}

function splitSections(content: string): {
  bodyLines: string[]
  faqTitle: string
  faqs: FaqItem[]
  sourcesLines: string[]
} {
  const allLines = content.split(/\r?\n/)
  const bodyLines: string[] = []
  const faqLines: string[] = []
  const sourcesLines: string[] = []

  let mode: 'body' | 'faq' | 'sources' = 'body'
  let faqTitle = 'Frequently asked questions'

  for (const line of allLines) {
    const h2 = line.trim().match(/^##\s+(.+)/)
    if (h2) {
      const heading = h2[1].trim()
      const lower = heading.toLowerCase()
      if (lower === 'faq' || lower === 'frequently asked questions') {
        mode = 'faq'
        faqTitle = heading
        continue
      }
      if (lower === 'sources') {
        mode = 'sources'
        continue
      }
      mode = 'body'
    }

    if (mode === 'faq') faqLines.push(line)
    else if (mode === 'sources') sourcesLines.push(line)
    else bodyLines.push(line)
  }

  const faqs: FaqItem[] = []
  let currentQ: string | null = null
  let currentA: string[] = []

  for (const line of faqLines) {
    const h3 = line.trim().match(/^###\s+(.+)/)
    if (h3) {
      if (currentQ && currentA.length > 0) {
        faqs.push({ q: currentQ, a: currentA.join(' ').trim() })
      }
      currentQ = h3[1].trim()
      currentA = []
    } else if (line.trim() && currentQ) {
      currentA.push(line.trim())
    }
  }
  if (currentQ && currentA.length > 0) {
    faqs.push({ q: currentQ, a: currentA.join(' ').trim() })
  }

  return { bodyLines, faqTitle, faqs, sourcesLines }
}

function pickAdIndex(blocks: BlockEntry[], target: number, minIdx: number): number {
  for (let offset = 0; offset < blocks.length; offset++) {
    for (const candidate of [target + offset, target - offset]) {
      if (candidate < minIdx || candidate >= blocks.length - 1) continue
      const prev = blocks[candidate - 1]
      const next = blocks[candidate]
      if (!prev?.isSpecial && !next?.isSpecial) {
        return candidate
      }
    }
  }
  return -1
}

export function Markdown({ content }: { content: string }) {
  const { bodyLines, faqTitle, faqs, sourcesLines } = splitSections(content)
  const blocks = parseBodyBlocks(bodyLines)

  let ad1 = -1
  let ad2 = -1
  if (blocks.length >= 10) {
    ad1 = pickAdIndex(blocks, Math.floor(blocks.length * 0.3), 3)
    if (ad1 !== -1) {
      ad2 = pickAdIndex(blocks, Math.floor(blocks.length * 0.66), ad1 + 3)
    }
  }

  const sourceItems = sourcesLines
    .map(l => l.trim())
    .filter(Boolean)
    .map(l => l.replace(/^-\s+/, '').replace(/^\d+\.\s+/, ''))

  return (
    <>
      {blocks.map((block, idx) => (
        <Fragment key={block.key}>
          {idx === ad1 ? <AdSlot placement="blog_post_top" /> : null}
          {idx === ad2 ? <AdSlot placement="blog_post_middle" /> : null}
          {block.node}
        </Fragment>
      ))}

      {faqs.length > 0 ? (
        <div id={slugifyHeading(faqTitle)} style={{ scrollMarginTop: '84px' }}>
          <FaqList title={faqTitle} items={faqs} includeSchema />
        </div>
      ) : null}

      {sourceItems.length > 0 ? (
        <section className="sources-box" id="sources" aria-label="Sources">
          <h2>Sources</h2>
          <ul>
            {sourceItems.map((item, idx) => (
              <li key={idx}>{renderInline(item, `src-${idx}`)}</li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  )
}
