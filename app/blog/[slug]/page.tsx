import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import AdSlot from '../../components/AdSlot'
import { ArticleLayout } from '../../components/ds/ArticleLayout'
import { posts as staticPosts } from '@/lib/posts'
import { getVisiblePosts, getVisiblePost } from '@/lib/content'
import { site } from '@/lib/config'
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
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      url: `${site.url}/blog/${post.slug}`,
      publishedTime: post.date,
      modifiedTime: post.updatedAt ?? post.date,
      authors: [site.publisher],
      section: post.category,
      images: [
        {
          url: `/blog/${post.slug}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [`/blog/${post.slug}/opengraph-image`],
    },
    alternates: { canonical: `${site.url}/blog/${post.slug}` },
  }
}

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

function parseContent(content: string) {
  const lines = content.split('\n')
  const elements: React.ReactNode[] = []
  let listItems: string[] = []
  let listKey = 0
  let orderedItems: string[] = []

  const flushList = () => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`ul-${listKey++}`}>
          {listItems.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )
      listItems = []
    }
    if (orderedItems.length > 0) {
      elements.push(
        <ol key={`ol-${listKey++}`}>
          {orderedItems.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      )
      orderedItems = []
    }
  }

  lines.forEach((line, i) => {
    const h2 = line.match(/^## (.+)/)
    const h3 = line.match(/^### (.+)/)
    const bullet = line.match(/^- (.+)/)
    const numbered = line.match(/^(\d+)\.\s+(.+)/)

    if (h2) {
      flushList()
      elements.push(
        <h2 key={i} id={slugify(h2[1])}>
          {h2[1]}
        </h2>
      )
    } else if (h3) {
      flushList()
      elements.push(
        <h3 key={i} id={slugify(h3[1])}>
          {h3[1]}
        </h3>
      )
    } else if (bullet) {
      listItems.push(bullet[1])
    } else if (numbered) {
      orderedItems.push(numbered[2])
    } else if (!line.trim()) {
      flushList()
    } else {
      flushList()
      elements.push(<p key={i}>{line}</p>)
    }
  })
  flushList()
  return elements
}

function generateTOC(content: string) {
  const headings: { text: string; id: string }[] = []
  for (const line of content.split('\n')) {
    const h2 = line.match(/^## (.+)/)
    if (h2) headings.push({ text: h2[1], id: slugify(h2[1]) })
  }
  return headings
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const post = await getVisiblePost(slug)
  if (!post) return notFound()

  const relatedPosts = (await getVisiblePosts())
    .filter(p => p.slug !== slug && p.category === post.category)
    .slice(0, 3)

  const tocItems = generateTOC(post.content)
  const postUrl = `${site.url}/blog/${post.slug}`
  const ogImage = `${postUrl}/opengraph-image`

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updatedAt ?? post.date,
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
    post.category === 'Debt'
      ? 'student-loan-payoff'
      : post.category === 'Savings'
        ? 'savings-goal-calculator'
        : post.category === 'Food'
          ? 'printable-meal-planner'
          : 'monthly-budget'
  const primaryTool = getTool(defaultToolSlug) || null

  const blocks = parseContent(post.content)
  const firstBreak = Math.max(3, Math.floor(blocks.length * 0.28))
  const secondBreak = Math.max(firstBreak + 3, Math.floor(blocks.length * 0.66))

  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT
  const validAdsense = adsenseClient && /^ca-pub-\d+$/.test(adsenseClient) ? adsenseClient : null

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
        updatedDate={post.updatedAt ?? post.date}
        readTime={post.readTime}
        url={postUrl}
        ogImage={ogImage}
        tocItems={tocItems}
        primaryTool={primaryTool}
        relatedPosts={relatedPosts}
        afterBody={
          post.category === 'Budgeting' ? (
            <aside className="sources-box" aria-label="Free budgeting resources">
              <h2>Put this guide into practice</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.5rem 1rem' }}>
                <Link href="/free-budget-template">Free budget template</Link>
                <Link href="/monthly-budget-worksheet">Monthly worksheet editor</Link>
                <Link href="/budget-calculator">Monthly budget calculator</Link>
                <Link href="/free-budget-spreadsheet">Free budget spreadsheet</Link>
                <Link href="/tools/50-30-20-budget">50/30/20 budget planner</Link>
                <Link href="/tools/savings-goal-calculator">Savings goal calculator</Link>
              </div>
            </aside>
          ) : null
        }
      >
        {blocks.length < 10 ? (
          blocks
        ) : (
          <>
            {blocks.slice(0, firstBreak)}
            <AdSlot placement="blog_post_top" />
            {blocks.slice(firstBreak, secondBreak)}
            <AdSlot placement="blog_post_middle" />
            {blocks.slice(secondBreak)}
          </>
        )}
      </ArticleLayout>
    </>
  )
}
