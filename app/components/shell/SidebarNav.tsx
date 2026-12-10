import Link from 'next/link'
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

function IconPath({ d, size = 15, className }: { d: string; size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  )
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
          <IconPath size={18} d="M4 6h16M4 12h16M4 18h16" />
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
          <IconPath size={15} d="M21 21l-4.3-4.3M11 19a8 8 0 1 0 0-16a8 8 0 0 0 0 16Z" />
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
              <IconPath
                size={16}
                className="sb-collapse-close"
                d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM9 3v18M16 15l-3-3l3-3"
              />
              <IconPath
                size={16}
                className="sb-collapse-open"
                d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM9 3v18M14 9l3 3l-3 3"
              />
            </button>
            <button
              type="button"
              className="sb-close-mobile"
              aria-label="Close navigation menu"
              data-drawer-close="true"
            >
              <IconPath size={16} d="M18 6L6 18M6 6l12 12" />
            </button>
          </div>

          <button
            type="button"
            className="sb-search-btn"
            data-open-search="true"
            title="Search tools (Ctrl+K)"
          >
            <span className="sb-search-left">
              <IconPath size={14} d="M21 21l-4.3-4.3M11 19a8 8 0 1 0 0-16a8 8 0 0 0 0 16Z" />
              <span>Search tools...</span>
            </span>
            <kbd id="sb-kbd-mod" className="sb-kbd" aria-hidden="true">Ctrl K</kbd>
          </button>
        </div>

        <nav className="sb-scroll" aria-label="Sidebar links">
          <div className="sb-nav-group">
            <Link href="/" title="Home" className="sb-link" data-sb-link="true" data-href="/">
              <IconPath size={15} d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8M3 10a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
              <span>Home</span>
            </Link>
            <Link href="/tools" title="All tools" className="sb-link" data-sb-link="true" data-href="/tools">
              <IconPath size={15} d="M4 3h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM14 3h6a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM14 11h6a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1ZM4 15h6a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Z" />
              <span>All tools</span>
              <span className="sb-count">{totalTools}</span>
            </Link>
            <Link href="/#recently-used" title="Recently used" className="sb-link">
              <IconPath size={15} d="M12 6v6l4 2M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20Z" />
              <span>Recently used</span>
            </Link>
            <Link href="/#most-used" title="Most used" className="sb-link">
              <IconPath size={15} d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3c-1.07-2.14-.22-4.05 2-6c.5 2.5 2 4.9 4 6.5c2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5Z" />
              <span>Most used</span>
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
                    <CategoryIcon
                      category={cat.slug}
                      size={22}
                      className="cat-icon-sq"
                      dataCat={cat.slug}
                    />
                    <span className="sb-cat-name">{cat.name}</span>
                    <span className="sb-count">{cat.count}</span>
                  </Link>

                  <button
                    type="button"
                    className="sb-chevron-btn"
                    aria-label={`Toggle ${cat.name} tools`}
                    aria-expanded="false"
                    data-cat-toggle={cat.slug}
                  >
                    ›
                  </button>
                </div>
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
                <IconPath size={13} d="M12 2l3.1 6.3l6.9 1l-5 4.9l1.2 6.8L12 17.8L5.8 21L7 14.2L2 9.3l6.9-1Z" />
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
              <IconPath
                size={15}
                className="sb-theme-sun"
                d="M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8ZM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"
              />
              <IconPath
                size={15}
                className="sb-theme-moon"
                d="M12 3a6 6 0 0 0 9 9a9 9 0 1 1-9-9Z"
              />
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
