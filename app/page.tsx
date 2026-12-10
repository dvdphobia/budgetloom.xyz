import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Lock, ShieldCheck, UserX, WifiOff } from 'lucide-react'
import { AppShell } from './components/shell/AppShell'
import { RecentlyUsedSection } from './components/shell/RecentlyUsedSection'
import { SponsorStrip } from './components/shell/SponsorStrip'
import { ToolMiniPreview } from './components/shell/ToolMiniPreview'
import { CategoryIcon } from './components/ds/CategoryIcon'
import { FaqList } from './components/ds/FaqList'
import { site } from '@/lib/config'
import { getVisiblePosts } from '@/lib/content'
import {
  commonTasks,
  featuredByCategory,
  featuredGuides,
  mostUsedTools,
  quickStartChips,
} from '@/lib/popular'
import { buildMetadata } from '@/lib/seo'
import {
  getCategory,
  getTool,
  toolCategories,
  tools,
  toolsInCategory,
} from '@/lib/tools'

const title = `BudgetLoom: ${tools.length} Free Student Tools, No Sign-Up`
const description =
  'Budgets, grades, study, and school tools. Free, private, no sign-up. Everything runs in your browser.'

export const metadata: Metadata = buildMetadata({
  title,
  description,
  path: '/',
  image: '/opengraph-image',
  absoluteTitle: true,
})

export const revalidate = 3600

const homeFaqs = [
  {
    q: 'What is BudgetLoom?',
    a: `BudgetLoom is a free collection of ${tools.length} browser-based calculators, grade planners, study utilities, and interactive printable editors built for college students.`,
  },
  {
    q: 'Is BudgetLoom free?',
    a: 'Yes. Every calculator, worksheet, template editor, and PDF/PNG/CSV export is 100% free with no paywalls, accounts, or trials. The site is supported by optional sponsors and affiliate links.',
  },
  {
    q: 'Is my data saved anywhere?',
    a: 'No. Calculations and template edits run locally inside your browser tab. Tools that remember your list or recent visits store that state only in your own device’s localStorage—nothing is uploaded to a server.',
  },
  {
    q: 'Who makes BudgetLoom?',
    a: 'BudgetLoom is built and maintained as an independent student money and campus productivity hub. Have feedback or a tool request? Reach out on X or via our contact page.',
  },
]

export default async function Home() {
  const recentMeta = tools.map(t => ({
    slug: t.slug,
    href: t.href,
    title: t.title,
    category: t.category,
    categoryName: getCategory(t.category)?.name || t.category,
  }))

  const rankedTools = mostUsedTools
    .map(slug => getTool(slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t))
    .slice(0, 20)

  const allPosts = await getVisiblePosts()
  const guidesToShow = featuredGuides
    .map(slug => allPosts.find(p => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 3)

  const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'BudgetLoom free student tools',
    numberOfItems: tools.length,
    itemListElement: tools.map((tool, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: tool.title,
      url: `${site.url}${tool.href}`,
    })),
  }

  return (
    <AppShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }}
      />

      <div className="jk-home">
        {/* 1. Hero */}
        <section className="jk-hero" aria-label="Introduction">
          <div className="jk-status-row">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <span className="jk-dot" aria-hidden="true" />
              <span>Runs in your browser</span>
            </span>
            <span className="jk-count-pill">{tools.length} free tools</span>
            <span>No sign-up</span>
          </div>

          <h1>
            Everything a student needs.{' '}
            <span className="jk-hl">Right in your browser.</span>
          </h1>

          <p className="jk-hero-sub">
            Budgets, grades, study and school tools. Free, private, no sign-up.
          </p>
        </section>

        {/* 2. Quick-start box */}
        <section className="jk-quickstart" aria-labelledby="quickstart-heading">
          <div className="jk-qs-head">
            <p id="quickstart-heading" className="jk-qs-title">
              What do you need to do?
            </p>
            <span className="jk-qs-badge">Quick start</span>
          </div>

          <div className="jk-qs-chips" aria-label="Jump to tool group">
            {quickStartChips.map(chip => (
              <a key={chip.category} href={chip.href} className="jk-qs-chip">
                <span className="cat-icon-sq" data-cat={chip.category}>
                  <CategoryIcon category={chip.category} size={13} />
                </span>
                <span>{chip.label}</span>
              </a>
            ))}
          </div>

          <div className="jk-qs-foot">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <span className="jk-dot" aria-hidden="true" />
              <span>Nothing leaves your device · Works offline once loaded</span>
            </span>
            <Link href="/tools" className="jk-all-link">
              Browse all {tools.length} tools <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* 3. Sponsor strip */}
        <SponsorStrip />

        {/* 4. Recently used */}
        <RecentlyUsedSection tools={recentMeta} />

        {/* 5. Most used (01..20) */}
        <section id="most-used" className="jk-most-used-layout" aria-labelledby="most-used-heading">
          <div>
            <span className="eyebrow">Top 20</span>
            <h2 id="most-used-heading" style={{ fontSize: 'clamp(1.35rem, 1.1rem + 0.8vw, 1.85rem)', margin: '0.25rem 0 0.4rem' }}>
              Most used
            </h2>
            <p className="jk-sec-sub">
              The {rankedTools.length} calculators, study helpers, and templates students open most.
            </p>
          </div>

          <div className="jk-most-used-box">
            {rankedTools.map((tool, idx) => {
              const rank = String(idx + 1).padStart(2, '0')
              const cat = getCategory(tool.category)
              return (
                <Link key={tool.slug} href={tool.href} className="jk-rank-row" prefetch={false}>
                  <span className="jk-rank-left">
                    <span className="jk-rank-num">{rank}</span>
                    <span className="cat-icon-sq" data-cat={tool.category}>
                      <CategoryIcon category={tool.category} size={12} />
                    </span>
                    <span className="jk-rank-title">{tool.title}</span>
                  </span>
                  <span className="jk-rank-cat">{cat?.name || tool.category}</span>
                </Link>
              )
            })}
          </div>
        </section>

        {/* 6. Common tasks */}
        <section aria-labelledby="common-tasks-heading">
          <div className="jk-sec-head">
            <div>
              <h2 id="common-tasks-heading">Common tasks</h2>
              <p className="jk-sec-sub">Jump straight to a quick student job in one click.</p>
            </div>
          </div>

          <div className="jk-task-pills">
            {commonTasks.map(task => (
              <Link key={task.href} href={task.href} className="jk-task-pill" prefetch={false}>
                {task.label}
              </Link>
            ))}
          </div>
        </section>

        {/* 7. Category sections (01..08) */}
        {toolCategories.map((cat, idx) => {
          const num = String(idx + 1).padStart(2, '0')
          const catTools = toolsInCategory(cat.slug)
          const featuredSlugs = featuredByCategory[cat.slug] || []
          const featuredTools = featuredSlugs
            .map(s => catTools.find(t => t.slug === s))
            .filter((t): t is NonNullable<typeof t> => Boolean(t))
          const featuredSet = new Set(featuredTools.map(t => t.slug))
          const moreTools = catTools.filter(t => !featuredSet.has(t.slug))
          const catHref = cat.slug === 'printables' ? '/printables' : `/tools/category/${cat.slug}`

          return (
            <section
              key={cat.slug}
              id={`cat-${cat.slug}`}
              className="jk-cat-section"
              aria-labelledby={`heading-cat-${cat.slug}`}
            >
              <div className="jk-cat-header">
                <div>
                  <div className="jk-cat-eyebrow">
                    <span className="jk-cat-num">{num}</span>
                    <span className="jk-cat-tag">{cat.name}</span>
                  </div>
                  <h2 id={`heading-cat-${cat.slug}`}>{cat.name}</h2>
                  <p className="jk-cat-desc">{cat.description}</p>
                </div>

                <Link href={catHref} className="jk-cat-count-box" prefetch={false}>
                  <span className="jk-cat-count-num">{catTools.length}</span>
                  <span>tools</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>

              <div className="jk-featured-grid">
                {featuredTools.map(tool => (
                  <Link key={tool.slug} href={tool.href} className="jk-bento-card" prefetch={false}>
                    <div className="jk-preview-stage">
                      <ToolMiniPreview slug={tool.slug} category={tool.category} />
                    </div>
                    <div className="jk-bento-body">
                      <div className="jk-bento-title-row">
                        <span className="cat-icon-sq" data-cat={tool.category}>
                          <CategoryIcon category={tool.category} size={13} />
                        </span>
                        <h3>{tool.title}</h3>
                      </div>
                      <p>{tool.summary}</p>
                      <div className="jk-bento-foot">
                        <span>Open tool</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {moreTools.length > 0 ? (
                <div className="jk-compact-grid">
                  {moreTools.map(tool => (
                    <Link key={tool.slug} href={tool.href} className="jk-compact-card" prefetch={false}>
                      <span className="cat-icon-sq" data-cat={tool.category} style={{ marginTop: 2 }}>
                        <CategoryIcon category={tool.category} size={13} />
                      </span>
                      <div>
                        <h3>{tool.title}</h3>
                        <p>{tool.summary}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : null}

              <div>
                <Link href={catHref} className="jk-all-link" prefetch={false}>
                  All {catTools.length} {cat.name} tools <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </section>
          )
        })}

        {/* 09 Guides */}
        <section id="cat-guides" className="jk-cat-section" aria-labelledby="heading-cat-guides">
          <div className="jk-cat-header">
            <div>
              <div className="jk-cat-eyebrow">
                <span className="jk-cat-num">09</span>
                <span className="jk-cat-tag">Guides</span>
              </div>
              <h2 id="heading-cat-guides">Student guides</h2>
              <p className="jk-cat-desc">
                Practical reading with worked examples, each paired with a free BudgetLoom tool.
              </p>
            </div>
            <Link href="/blog" className="jk-cat-count-box" prefetch={false}>
              <span className="jk-cat-count-num">{allPosts.length}</span>
              <span>guides</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="jk-compact-grid">
            {guidesToShow.map(post => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="jk-compact-card" prefetch={false}>
                <span className="cat-icon-sq" data-cat="guides" style={{ marginTop: 2 }}>
                  <CategoryIcon category={post.category} size={13} />
                </span>
                <div>
                  <h3>{post.title}</h3>
                  <p>{post.description}</p>
                </div>
              </Link>
            ))}
          </div>

          <div>
            <Link href="/blog" className="jk-all-link" prefetch={false}>
              All {allPosts.length} Guides <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* 8. Trust section */}
        <section className="jk-trust-card" aria-labelledby="trust-heading">
          <div>
            <h2 id="trust-heading">Your data stays on your device.</h2>
            <p className="jk-sec-sub">
              Every calculator, study timer, and printable sheet runs inside your browser tab.
            </p>
          </div>
          <div className="jk-trust-grid">
            <div className="jk-trust-point">
              <strong>
                <Lock size={15} aria-hidden="true" /> No uploads
              </strong>
              <span>Your budget numbers, grades, and essays never leave your browser.</span>
            </div>
            <div className="jk-trust-point">
              <strong>
                <UserX size={15} aria-hidden="true" /> No account
              </strong>
              <span>Open any tool and start typing immediately without creating a profile.</span>
            </div>
            <div className="jk-trust-point">
              <strong>
                <ShieldCheck size={15} aria-hidden="true" /> No tracking of your data
              </strong>
              <span>Saved lists and recent tools live strictly in local browser storage.</span>
            </div>
            <div className="jk-trust-point">
              <strong>
                <WifiOff size={15} aria-hidden="true" /> Works offline
              </strong>
              <span>Once a page loads, calculations and PDF/CSV exports work without a connection.</span>
            </div>
          </div>
        </section>

        {/* 9. FAQ accordion with FAQPage JSON-LD */}
        <FaqList title="Frequently asked questions" items={homeFaqs} />
      </div>
    </AppShell>
  )
}
