import Link from 'next/link'
import type { ReactNode } from 'react'
import LogoMark from '@/app/components/ds/LogoMark'
import { site } from '@/lib/config'
import { featuredGuides } from '@/lib/popular'
import { posts as staticPosts } from '@/lib/posts'
import { getSidebarSponsor } from '@/lib/sponsors'
import { toolCategories, tools, toolsInCategory } from '@/lib/tools'
import { SidebarNav, type SidebarCategory } from './SidebarNav'

function buildSidebarData() {
  const categories: SidebarCategory[] = toolCategories.map(cat => {
    const catTools = toolsInCategory(cat.slug)
    return {
      slug: cat.slug,
      name: cat.name,
      href: cat.slug === 'printables' ? '/printables' : `/tools/category/${cat.slug}`,
      count: catTools.length,
      description: cat.description,
      tools: catTools.map(t => ({
        slug: t.slug,
        title: t.title,
        href: t.href,
      })),
    }
  })

  const guideLinks = featuredGuides
    .map(slug => staticPosts.find(p => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map(p => ({
      slug: p.slug,
      title: p.title,
      href: `/blog/${p.slug}`,
    }))

  categories.push({
    slug: 'guides',
    name: 'Guides',
    href: '/blog',
    count: staticPosts.length,
    description: 'Practical guides on student budgets, loans, roommates, and GPA.',
    tools: guideLinks,
  })

  return {
    categories,
    sidebarSponsor: getSidebarSponsor(),
    totalTools: tools.length,
  }
}

export function AppFooter() {
  return (
    <footer className="jk-footer">
      <div className="jk-footer-top">
        <Link href="/" className="jk-footer-brand">
          <LogoMark size={22} />
          <span>BudgetLoom</span>
        </Link>
        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          Nothing leaves your device. Free forever for college students.
        </span>
      </div>

      <div className="jk-footer-bottom">
        <div>
          Made by <strong>{site.makerName}</strong> ·{' '}
          <a href={site.xUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
            X {site.xHandle}
          </a>
        </div>
        <nav className="jk-footer-links" aria-label="Footer links">
          <Link href="/contact" prefetch={false}>Contact</Link>
          <Link href="/about" prefetch={false}>About</Link>
          <Link href="/editorial-policy" prefetch={false}>Editorial policy</Link>
          <Link href="/terms" prefetch={false}>Terms</Link>
          <Link href="/privacy" prefetch={false}>Privacy</Link>
        </nav>
      </div>
    </footer>
  )
}

export function AppShell({ children }: { children: ReactNode }) {
  const data = buildSidebarData()

  return (
    <div className="app-shell">
      <SidebarNav
        categories={data.categories}
        sidebarSponsor={data.sidebarSponsor}
        totalTools={data.totalTools}
      />
      <div className="app-main-wrap">
        <main id="main" className="app-main-inner">
          {children}
        </main>
        <AppFooter />
      </div>
    </div>
  )
}
