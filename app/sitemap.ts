import type { MetadataRoute } from 'next'
import { getVisiblePosts } from '@/lib/content'
import { printables } from '@/lib/printables'
import { toolCategories, tools } from '@/lib/tools'
import redirectsList from '@/lib/redirects.json'

const redirectSources = new Set(
  (redirectsList as { source: string }[]).map(r => r.source)
)

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getVisiblePosts()
  const base = 'https://budgetloom.xyz'
  const staticPages: MetadataRoute.Sitemap = [
    { url: base, priority: 1.0, changeFrequency: 'weekly' },
    { url: `${base}/blog`, priority: 0.8, changeFrequency: 'weekly' },
    { url: `${base}/printables`, priority: 0.8, changeFrequency: 'weekly' },
    { url: `${base}/free-budget-template`, priority: 0.9, changeFrequency: 'monthly' },
    { url: `${base}/monthly-budget-worksheet`, priority: 0.85, changeFrequency: 'monthly' },
    { url: `${base}/budget-calculator`, priority: 0.9, changeFrequency: 'monthly' },
    { url: `${base}/tools/savings-goal-calculator`, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${base}/tools/savings-challenge-generator`, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${base}/free-budget-spreadsheet`, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${base}/about`, priority: 0.5, changeFrequency: 'monthly' },
    { url: `${base}/editorial-policy`, priority: 0.4, changeFrequency: 'yearly' },
    { url: `${base}/privacy`, priority: 0.3, changeFrequency: 'yearly' },
    { url: `${base}/terms`, priority: 0.3, changeFrequency: 'yearly' },
    { url: `${base}/contact`, priority: 0.3, changeFrequency: 'yearly' },
  ]

  const blogPages: MetadataRoute.Sitemap = posts
    .filter(post => !redirectSources.has(`/blog/${post.slug}`))
    .map(post => {
      const stamp = post.updatedAt || (post as { updated?: string }).updated || post.date
      const modified = new Date(stamp)
      return {
        url: `${base}/blog/${post.slug}`,
        priority: 0.7,
        changeFrequency: 'monthly' as const,
        lastModified: Number.isNaN(modified.getTime()) ? undefined : modified,
      }
    })

  const printablePages: MetadataRoute.Sitemap = printables.map(p => ({
    url: `${base}/printables/${p.slug}`,
    priority: 0.7,
    changeFrequency: 'monthly',
  }))

  const seen = new Set([
    ...staticPages.map(page => page.url),
    ...printablePages.map(page => page.url),
    ...blogPages.map(page => page.url),
  ])
  const catalogPages: MetadataRoute.Sitemap = []
  const add = (url: string, priority: number) => {
    if (seen.has(url)) return
    seen.add(url)
    catalogPages.push({ url, priority, changeFrequency: 'monthly' })
  }
  add(`${base}/tools`, 0.9)
  for (const category of toolCategories) {
    if (category.slug !== 'printables') {
      add(`${base}/tools/category/${category.slug}`, 0.65)
    }
  }
  for (const tool of tools) add(`${base}${tool.href}`, tool.builtHere ? 0.8 : 0.75)

  return [...staticPages, ...catalogPages, ...blogPages, ...printablePages].filter(
    entry => !redirectSources.has(entry.url.replace(base, '') || '/')
  )
}
