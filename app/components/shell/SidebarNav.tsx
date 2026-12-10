'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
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

const CommandPaletteModal = dynamic(() => import('./CommandPaletteModal'), {
  ssr: false,
})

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
  const pathname = usePathname() || '/'
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [cmdkOpen, setCmdkOpen] = useState(false)
  const [cmdkMounted, setCmdkMounted] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [isMac, setIsMac] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  const activeCategorySlug = useMemo(() => {
    if (pathname.startsWith('/blog')) return 'guides'
    const catMatch = categories.find(
      c => pathname === c.href || c.tools.some(t => pathname === t.href)
    )
    if (catMatch) return catMatch.slug
    if (pathname.startsWith('/printables')) return 'printables'
    return null
  }, [pathname, categories])

  const [expanded, setExpanded] = useState<Record<string, boolean>>(() =>
    activeCategorySlug ? { [activeCategorySlug]: true } : {}
  )

  useEffect(() => {
    if (activeCategorySlug) {
      setExpanded(prev => ({ ...prev, [activeCategorySlug]: true }))
    }
  }, [activeCategorySlug])

  useEffect(() => {
    setDrawerOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!drawerOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false)
    }
    window.addEventListener('keydown', onEsc)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onEsc)
    }
  }, [drawerOpen])

  useEffect(() => {
    setIsMac(/(Mac|iPhone|iPod|iPad)/i.test(navigator.platform || navigator.userAgent))
    try {
      if (localStorage.getItem('bl-sidebar-collapsed') === '1') {
        setCollapsed(true)
        document.documentElement.dataset.sidebar = 'collapsed'
      }
      const saved = localStorage.getItem('bl-theme')
      if (saved === 'dark' || saved === 'light') {
        setTheme(saved)
      } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        setTheme('dark')
      }
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const isCmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k'
      const target = e.target as HTMLElement | null
      const inInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)

      if (isCmdK || (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !inInput)) {
        e.preventDefault()
        setCmdkMounted(true)
        setCmdkOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const openSearch = () => {
    setCmdkMounted(true)
    setCmdkOpen(true)
    setDrawerOpen(false)
  }

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem('bl-theme', next)
      document.documentElement.dataset.theme = next
    } catch {
      // ignore
    }
  }

  const toggleCollapsed = () => {
    const next = !collapsed
    setCollapsed(next)
    try {
      if (next) {
        localStorage.setItem('bl-sidebar-collapsed', '1')
        document.documentElement.dataset.sidebar = 'collapsed'
      } else {
        localStorage.removeItem('bl-sidebar-collapsed')
        delete document.documentElement.dataset.sidebar
      }
    } catch {
      // ignore
    }
  }

  const toggleCategory = (slug: string) => {
    setExpanded(prev => ({ ...prev, [slug]: !prev[slug] }))
  }

  return (
    <>
      <div className="mobile-topbar">
        <button
          type="button"
          className="mobile-hamburger"
          aria-label="Open navigation menu"
          aria-expanded={drawerOpen}
          aria-controls="app-sidebar-drawer"
          onClick={() => setDrawerOpen(true)}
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
          onClick={openSearch}
          title="Search tools (Ctrl+K)"
        >
          <Search size={15} aria-hidden="true" />
          <span>Search {totalTools} tools...</span>
        </button>
      </div>

      <div
        className={`app-drawer-backdrop ${drawerOpen ? 'is-open' : ''}`}
        aria-hidden="true"
        onClick={() => setDrawerOpen(false)}
      />

      <aside
        id="app-sidebar-drawer"
        className={`app-sidebar ${drawerOpen ? 'is-open' : ''}`}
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
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-expanded={!collapsed}
              onClick={toggleCollapsed}
            >
              {collapsed ? (
                <PanelLeftOpen size={16} aria-hidden="true" />
              ) : (
                <PanelLeftClose size={16} aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              className="sb-close-mobile"
              aria-label="Close navigation menu"
              onClick={() => setDrawerOpen(false)}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            className="sb-search-btn"
            onClick={openSearch}
            title={isMac ? 'Search tools (⌘K)' : 'Search tools (Ctrl+K)'}
          >
            <span className="sb-search-left">
              <Search size={14} aria-hidden="true" />
              <span>Search tools...</span>
            </span>
            <span className="sb-kbd-group" aria-hidden="true">
              <kbd className="sb-kbd">{isMac ? '⌘' : 'Ctrl'}</kbd>
              <kbd className="sb-kbd">K</kbd>
            </span>
          </button>
        </div>

        <nav className="sb-scroll" aria-label="Sidebar links">
          <div className="sb-nav-group">
            <Link href="/" title="Home" className={`sb-link ${pathname === '/' ? 'is-active' : ''}`}>
              <span className="sb-link-left">
                <Home size={15} aria-hidden="true" />
                <span>Home</span>
              </span>
            </Link>
            <Link href="/tools" title="All tools" className={`sb-link ${pathname === '/tools' ? 'is-active' : ''}`}>
              <span className="sb-link-left">
                <LayoutGrid size={15} aria-hidden="true" />
                <span>All tools</span>
              </span>
              <span className="sb-count">{totalTools}</span>
            </Link>
            <Link href="/#recently-used" title="Recently used" className="sb-link" onClick={() => setDrawerOpen(false)}>
              <span className="sb-link-left">
                <Clock size={15} aria-hidden="true" />
                <span>Recently used</span>
              </span>
            </Link>
            <Link href="/#most-used" title="Most used" className="sb-link" onClick={() => setDrawerOpen(false)}>
              <span className="sb-link-left">
                <Flame size={15} aria-hidden="true" />
                <span>Most used</span>
              </span>
            </Link>
          </div>

          <div className="sb-section-label">Categories</div>

          <div className="sb-nav-group">
            {categories.map(cat => {
              const isCatActive =
                pathname === cat.href ||
                (cat.slug === 'guides' && pathname.startsWith('/blog')) ||
                cat.tools.some(t => pathname === t.href)
              const isOpen = Boolean(expanded[cat.slug])

              return (
                <div className="sb-cat-item" key={cat.slug}>
                  <div className={`sb-cat-row ${isCatActive ? 'is-active' : ''}`}>
                    <Link
                      href={cat.href}
                      title={cat.name}
                      className="sb-cat-link"
                      prefetch={false}
                      onClick={() => {
                        setExpanded(prev => ({ ...prev, [cat.slug]: true }))
                      }}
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
                      className={`sb-chevron-btn ${isOpen ? 'is-open' : ''}`}
                      aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${cat.name}`}
                      aria-expanded={isOpen}
                      onClick={() => toggleCategory(cat.slug)}
                    >
                      <ChevronRight size={14} aria-hidden="true" />
                    </button>
                  </div>

                  {!collapsed && isOpen ? (
                    <div className="sb-sublist">
                      {cat.tools.map(item => (
                        <Link
                          key={item.slug}
                          href={item.href}
                          prefetch={false}
                          className={`sb-sublink ${pathname === item.href ? 'is-active' : ''}`}
                        >
                          {item.title}
                        </Link>
                      ))}
                      <Link href={cat.href} prefetch={false} className="sb-sublink sb-sublink--all">
                        All {cat.count} →
                      </Link>
                    </div>
                  ) : null}
                </div>
              )
            })}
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
          ) : (
            <Link href="/contact" className="sb-sponsor-card" prefetch={false}>
              <span className="sb-sponsor-kicker">Sponsor slot</span>
              <span className="sb-sponsor-title">Reach college students</span>
              <span className="sb-sponsor-sub">Support free student tools →</span>
            </Link>
          )}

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
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <Sun size={15} aria-hidden="true" />
              ) : (
                <Moon size={15} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </aside>

      {cmdkMounted ? (
        <CommandPaletteModal
          open={cmdkOpen}
          onClose={() => setCmdkOpen(false)}
        />
      ) : null}
    </>
  )
}
