import Link from 'next/link'
import { Menu } from 'lucide-react'
import LogoMark from '@/app/components/ds/LogoMark'
import { ThemeToggle } from '@/app/components/ds/ThemeToggle'
import { SearchDialog } from '@/app/components/ds/SearchDialog'
import { tools } from '@/lib/tools'

const searchItems = tools.map(t => ({
  slug: t.slug,
  href: t.href,
  title: t.title,
  summary: t.summary,
  category: t.category,
  keywords: t.keywords,
}))

export default function Header() {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link href="/" className="site-logo">
          <LogoMark size={28} />
          <span>BudgetLoom</span>
        </Link>

        <nav className="site-nav" aria-label="Main navigation">
          <Link href="/tools">Tools</Link>
          <Link href="/printables">Printables</Link>
          <Link href="/blog">Guides</Link>
          <Link href="/about">About</Link>
        </nav>

        <div className="site-header-actions">
          <SearchDialog items={searchItems} />
          <ThemeToggle />
          <details className="site-mobile-menu">
            <summary className="site-mobile-summary" aria-label="Open navigation menu">
              <Menu size={18} aria-hidden="true" />
            </summary>
            <nav className="site-mobile-drawer" aria-label="Mobile navigation">
              <Link href="/tools">Tools</Link>
              <Link href="/printables">Printables</Link>
              <Link href="/blog">Guides</Link>
              <Link href="/about">About</Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}
