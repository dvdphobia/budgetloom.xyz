import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import { AffiliateDisclaimer, AmazonProductCard } from '../../components/AmazonLink'
import { ArticleLayout } from '../../components/ds/ArticleLayout'
import { Markdown, extractToc } from '../../components/article/Markdown'
import { posts as staticPosts } from '@/lib/posts'
import { getVisiblePosts, getVisiblePost } from '@/lib/content'
import { affiliateProducts, site } from '@/lib/config'
import { buildMetadata } from '@/lib/seo'
import { getTool } from '@/lib/tools'

type Params = { slug: string }

export const revalidate = 3600
export const dynamicParams = true

export async function generateStaticParams() {
  return staticPosts.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getVisiblePost(slug)
  if (!post) return { title: 'Not Found' }
  return buildMetadata({
    title: post.seoTitle ?? post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: 'article',
    publishedTime: post.date,
    modifiedTime: post.updatedAt ?? post.updated ?? post.date,
    section: post.category,
  })
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const post = await getVisiblePost(slug)
  if (!post) return notFound()

  const relatedPosts = (await getVisiblePosts())
    .filter(p => p.slug !== slug && p.category === post.category)
    .slice(0, 3)

  const tocItems = extractToc(post.content)
  const postUrl = `${site.url}/blog/${post.slug}`
  const ogImage = `${postUrl}/opengraph-image`
  const modifiedDate = post.updatedAt ?? post.updated ?? post.date

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: modifiedDate,
    mainEntityOfPage: postUrl,
    image: ogImage,
    articleSection: post.category,
    author: { '@type': 'Organization', name: site.publisher, url: `${site.url}/about` },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
      logo: { '@type': 'ImageObject', url: `${site.url}/logo.png` },
    },
  }

  const defaultToolSlug =
    post.tools?.[0] ||
    (post.category === 'Debt'
      ? 'student-loan-payoff'
      : post.category === 'Savings' || post.category === 'Saving'
        ? 'savings-goal-calculator'
        : post.category === 'Food'
          ? 'printable-meal-planner'
          : 'monthly-budget')
  const primaryTool = getTool(defaultToolSlug) || null
  const matchingTools = (post.tools?.length ? post.tools : [defaultToolSlug])
    .map(toolSlug => getTool(toolSlug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t))
    .slice(0, 2)

  const affiliateCard =
    post.affiliate === 'mealPrepContainers'
      ? {
          ...affiliateProducts.mealPrepContainers,
          desc: 'Good containers keep leftovers fresh longer and make weekly meal prep realistic in a small fridge.',
        }
      : post.affiliate === 'cashEnvelopes'
        ? {
            ...affiliateProducts.cashEnvelopes,
            desc: 'Optional physical cash envelopes if you prefer keeping discretionary cash out of your checking balance.',
          }
        : post.affiliate === 'budgetPlannerNotebook'
          ? {
              ...affiliateProducts.budgetPlannerNotebook,
              desc: 'Optional paper budget planner if you like tracking bills by hand alongside our free printables.',
            }
          : null

  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT
  const validAdsense =
    adsenseClient && /^ca-pub-\d+$/.test(adsenseClient) ? adsenseClient : null

  return (
    <>
      {validAdsense ? (
        <Script
          async
          crossOrigin="anonymous"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${validAdsense}`}
          strategy="lazyOnload"
        />
      ) : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <ArticleLayout
        title={post.title}
        description={post.description}
        category={post.category}
        publishedDate={post.date}
        updatedDate={modifiedDate}
        readTime={post.readTime}
        url={postUrl}
        ogImage={ogImage}
        storyCardHref={`/share-card?kind=post&slug=${post.slug}`}
        tocItems={tocItems}
        primaryTool={primaryTool}
        matchingTools={matchingTools}
        relatedPosts={relatedPosts}
        afterBody={
          <>
            {affiliateCard ? (
              <div style={{ marginTop: 'var(--space-6)' }}>
                <AffiliateDisclaimer />
                <AmazonProductCard
                  asin={affiliateCard.asin}
                  name={affiliateCard.name}
                  description={affiliateCard.desc}
                />
              </div>
            ) : null}
            {!post.tools?.length && post.category === 'Budgeting' ? (
              <aside className="sources-box" aria-label="Free budgeting resources">
                <h2>Put this guide into practice</h2>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                    gap: '0.5rem 1rem',
                  }}
                >
                  <Link href="/free-budget-template">Free budget template</Link>
                  <Link href="/monthly-budget-worksheet">Monthly worksheet editor</Link>
                  <Link href="/budget-calculator">Monthly budget calculator</Link>
                  <Link href="/free-budget-spreadsheet">Free budget spreadsheet</Link>
                  <Link href="/tools/50-30-20-budget">50/30/20 budget planner</Link>
                  <Link href="/tools/savings-goal-calculator">Savings goal calculator</Link>
                </div>
              </aside>
            ) : null}
          </>
        }
      >
        <Markdown content={post.content} />
      </ArticleLayout>
    </>
  )
}
