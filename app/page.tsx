import type { Metadata } from 'next'
import Link from 'next/link'
import Header from './components/Header'
import Footer from './components/Footer'
import EmailForm from './components/EmailForm'
import ToolDirectory from './components/ToolDirectory'
import SponsorBanner from './components/SponsorBanner'
import { CardCover, Icon } from './components/Icons'
import { site } from '@/lib/config'
import { getVisiblePosts } from '@/lib/content'
import { toolCategories, tools } from '@/lib/tools'

const title = `BudgetLoom: ${tools.length} Free Student Tools, No Sign-Up`
const description = 'Free tools for college budgets, loans, GPA, and everyday money. No sign-up. Everything runs in your browser, and what you type stays there.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: site.url },
  openGraph: {
    title,
    description,
    url: site.url,
    siteName: site.name,
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'BudgetLoom free student tools' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
}

const cards = tools.map(tool => ({
  slug: tool.slug,
  href: tool.href,
  title: tool.title,
  summary: tool.summary,
  category: tool.category,
  kind: tool.kind,
  keywords: tool.keywords,
}))

const faqs = [
  ['Are these tools free?', 'Yes. The calculators, the study timer, the citation helper, and the printables are free. There is no account and no trial.'],
  ['Do you upload what I type?', 'No. Budgets, grades, citations, and other entries are handled in your browser. They are not sent to BudgetLoom. A tool that says it saves on this device uses that browser’s local storage only.'],
  ['Is the result advice?', 'No. The numbers are planning estimates. Lenders, schools, and tax rules differ. Check a decision that matters with the statement, syllabus, or office that applies to you.'],
  ['Can I use them on my phone?', 'Yes. Bookmark the tool you open every month. The search on this page finds it again.'],
]

const categoryMap: Record<string, string> = {
  Savings: 'savings', Food: 'food', Budgeting: 'budgeting', Lifestyle: 'lifestyle', Debt: 'debt',
}

export const dynamic = 'force-dynamic'

export default async function Home({ searchParams }: { searchParams: Promise<{ q?: string; category?: string }> }) {
  const params = await searchParams
  const query = typeof params.q === 'string' ? params.q : ''
  const category = toolCategories.some(item => item.slug === params.category) ? params.category : 'all'
  const recentPosts = (await getVisiblePosts()).slice(0, 3)
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }
  const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'BudgetLoom free tools',
    numberOfItems: tools.length,
    itemListElement: tools.map((tool, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: tool.title,
      url: `${site.url}${tool.href}`,
    })),
  }

  return (
    <>
      <Header />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }} />
        <section className="hub-hero">
          <div className="container hub-wrap">
            <p className="eyebrow">For college students</p>
            <h1>Free money and school tools. <span className="serif">Right in your browser.</span></h1>
            <p className="lede">{tools.length} tools for budgets, loans, grades, and the bills in between. No sign-up. What you type never leaves this device.</p>
            <ul className="promise-row">
              <li>No sign-up</li>
              <li>No upload</li>
              <li>Private</li>
              <li>Free</li>
            </ul>
            <SponsorBanner slot="homepage" />
            <ToolDirectory
              tools={cards}
              categories={[{ slug: 'all', name: 'All' }, ...toolCategories.map(item => ({ slug: item.slug, name: item.name }))]}
              initialQuery={query}
              initialCategory={category}
            />
          </div>
        </section>

        <section className="section">
          <div className="container hub-wrap">
            <div className="privacy-band">
              <h2>Your numbers stay on this device.</h2>
              <div className="privacy-grid">
                <div><strong>No account</strong><span>Open a tool and use it. There is nothing to sign in to.</span></div>
                <div><strong>No upload</strong><span>Budgets, grades, and drafts are calculated in the tab.</span></div>
                <div><strong>Yours to clear</strong><span>Saved lists live in this browser. Clearing site data removes them.</span></div>
                <div><strong>Built to bookmark</strong><span>Each tool has its own address. Keep the one you use on payday.</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container narrow">
            <div className="faq">
              <h2>Questions</h2>
              {faqs.map(([q, a]) => (
                <div className="faq-item" key={q}><h3>{q}</h3><p>{a}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" style={{ background: 'var(--light)' }}>
          <div className="container">
            <div className="section-header">
              <h2>Money guides</h2>
              <p>Short, practical reading when a calculator is not the whole answer.</p>
            </div>
            <div className="grid">
              {recentPosts.map(post => (
                <Link href={`/blog/${post.slug}`} className="card" key={post.slug}>
                  <div className="card-cover"><CardCover category={categoryMap[post.category]} /></div>
                  <div className="card-body">
                    <span className="card-badge">{post.category}</span>
                    <h3>{post.title}</h3>
                    <p>{post.description}</p>
                    <div className="card-meta">
                      <Icon.clock className="" style={{ width: '13px', height: '13px' }} />
                      <span>{post.readTime} read</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              <Link href="/blog" className="btn btn-ghost btn-sm">Read all guides</Link>
            </div>
          </div>
        </section>

        <section className="section" id="free-library">
          <div className="container">
            <div className="lead-box">
              <h2>Want the printable pack by email?</h2>
              <p>The tools above do not need an address. This list is optional: a starter pack and occasional money notes.</p>
              <EmailForm cta="Send my free printables" tag="budget starter pack" />
              <div className="lead-perks">
                <span className="lead-perk"><Icon.check className="" /> Free printable pack</span>
                <span className="lead-perk"><Icon.check className="" /> Occasional notes</span>
                <span className="lead-perk"><Icon.check className="" /> No spam</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
