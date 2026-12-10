import Link from 'next/link'
import {
  ChevronRight,
  Clock,
  Flame,
  Home,
  LayoutGrid,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Star,
  Sun,
  X,
} from 'lucide-react'
import LogoMark from '@/app/components/ds/LogoMark'
import { CategoryIcon } from '@/app/components/ds/CategoryIcon'
import { site } from '@/lib/config'
import type { SponsorPlacement } from '@/lib/sponsors'
import { SidebarClient } from './SidebarClient'

export type SidebarCategory = {
  slug: string
  name: string
  href: string
  count: number
  description: string
  tools: { slug: string; title: string; href: string }[]
}

export function SidebarNav({
  categories,
  sidebarSponsor,
  totalTools,
}: {
  categories: SidebarCategory[]
  sidebarSponsor: SponsorPlacement | null
  totalTools: number
}) {
  return (
    <>
      <div className="mobile-topbar">
        <button
          id="mobile-hamburger-btn"
          type="button"
          className="mobile-hamburger"
          aria-label="Open navigation menu"
          aria-expanded="false"
          aria-controls="app-sidebar-drawer"
          data-drawer-open="true"
        >
          <Menu size={18} aria-hidden="true" />
        </button>

        <Link href="/" className="mobile-logo-link">
          <LogoMark size={24} />
          <span>BudgetLoom</span>
        </Link>

        <button
          type="button"
          className="mobile-search-btn"
          data-open-search="true"
          title="Search tools (Ctrl+K)"
        >
          <Search size={15} aria-hidden="true" />
          <span>Search {totalTools} tools...</span>
        </button>
      </div>

      <div
        id="app-drawer-backdrop"
        className="app-drawer-backdrop"
        aria-hidden="true"
        data-drawer-close="true"
      />

      <aside
        id="app-sidebar-drawer"
        className="app-sidebar"
        aria-label="Main navigation"
      >
        <div className="sb-top">
          <div className="sb-brand-row">
            <Link href="/" className="sb-brand" title="BudgetLoom">
              <LogoMark size={26} />
              <span>BudgetLoom</span>
            </Link>
            <button
              type="button"
              className="sb-collapse-btn"
              aria-label="Toggle sidebar width"
              title="Collapse or expand sidebar"
              data-collapse-toggle="true"
            >
              <span className="sb-collapse-close" aria-hidden="true">
                <PanelLeftClose size={16} />
              </span>
              <span className="sb-collapse-open" aria-hidden="true">
                <PanelLeftOpen size={16} />
              </span>
            </button>
            <button
              type="button"
              className="sb-close-mobile"
              aria-label="Close navigation menu"
              data-drawer-close="true"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            className="sb-search-btn"
            data-open-search="true"
            title="Search tools (Ctrl+K)"
          >
            <span className="sb-search-left">
              <Search size={14} aria-hidden="true" />
              <span>Search tools...</span>
            </span>
            <span className="sb-kbd-group" aria-hidden="true">
              <kbd id="sb-kbd-mod" className="sb-kbd">Ctrl</kbd>
              <kbd className="sb-kbd">K</kbd>
            </span>
          </button>
        </div>

        <nav className="sb-scroll" aria-label="Sidebar links">
          <div className="sb-nav-group">
            <Link href="/" title="Home" className="sb-link" data-sb-link="true" data-href="/">
              <span className="sb-link-left">
                <Home size={15} aria-hidden="true" />
                <span>Home</span>
              </span>
            </Link>
            <Link href="/tools" title="All tools" className="sb-link" data-sb-link="true" data-href="/tools">
              <span className="sb-link-left">
                <LayoutGrid size={15} aria-hidden="true" />
                <span>All tools</span>
              </span>
              <span className="sb-count">{totalTools}</span>
            </Link>
            <Link href="/#recently-used" title="Recently used" className="sb-link">
              <span className="sb-link-left">
                <Clock size={15} aria-hidden="true" />
                <span>Recently used</span>
              </span>
            </Link>
            <Link href="/#most-used" title="Most used" className="sb-link">
              <span className="sb-link-left">
                <Flame size={15} aria-hidden="true" />
                <span>Most used</span>
              </span>
            </Link>
          </div>

          <div className="sb-section-label">Categories</div>

          <div className="sb-nav-group">
            {categories.map(cat => (
              <div
                className="sb-cat-item"
                key={cat.slug}
                data-cat-item={cat.slug}
                data-cat-href={cat.href}
              >
                <div className="sb-cat-row">
                  <Link
                    href={cat.href}
                    title={cat.name}
                    className="sb-cat-link"
                    prefetch={false}
                  >
                    <span className="sb-cat-left">
                      <span className="cat-icon-sq" data-cat={cat.slug}>
                        <CategoryIcon category={cat.slug} size={13} />
                      </span>
                      <span className="sb-cat-name">{cat.name}</span>
                    </span>
                    <span className="sb-count">{cat.count}</span>
                  </Link>

                  <button
                    type="button"
                    className="sb-chevron-btn"
                    aria-label={`Toggle ${cat.name} tools`}
                    aria-expanded="false"
                    data-cat-toggle={cat.slug}
                  >
                    <ChevronRight size={14} aria-hidden="true" />
                  </button>
                </div>

                <div className="sb-sublist" data-cat-sublist={cat.slug} hidden />
              </div>
            ))}
          </div>
        </nav>

        <div className="sb-bottom">
          {sidebarSponsor ? (
            <a
              href={sidebarSponsor.href}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="sb-sponsor-card"
            >
              <span className="sb-sponsor-kicker">Sponsor</span>
              <span className="sb-sponsor-title">{sidebarSponsor.headline}</span>
              {sidebarSponsor.body ? (
                <span className="sb-sponsor-sub">{sidebarSponsor.body}</span>
              ) : null}
            </a>
          ) : null}

          <div className="sb-bottom-bar">
            <div className="sb-social-links">
              <a
                href={site.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sb-social-btn"
              >
                <Star size={13} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={site.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sb-social-btn"
                aria-label="Follow on X"
              >
                <span>𝕏</span>
              </a>
            </div>

            <button
              type="button"
              className="sb-theme-btn"
              data-theme-toggle="true"
              aria-label="Toggle color theme"
              title="Toggle light or dark mode"
            >
              <span className="sb-theme-sun" aria-hidden="true">
                <Sun size={15} />
              </span>
              <span className="sb-theme-moon" aria-hidden="true">
                <Moon size={15} />
              </span>
            </button>
          </div>
        </div>
      </aside>

      <SidebarClient
        categories={categories.map(c => ({
          slug: c.slug,
          href: c.href,
          count: c.count,
          tools: c.tools,
        }))}
      />
    </>
  )
}
