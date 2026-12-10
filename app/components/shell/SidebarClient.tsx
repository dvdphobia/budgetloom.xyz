'use client'

import dynamic from 'next/dynamic'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

const CommandPaletteModal = dynamic(() => import('./CommandPaletteModal'), {
  ssr: false,
})

export type SidebarClientCategory = {
  slug: string
  href: string
  count: number
  tools: { slug: string; title: string; href: string }[]
}

function getOrCreateSublist(
  item: HTMLElement,
  cat: SidebarClientCategory,
  onNavigate: (href: string) => void
): HTMLElement {
  let sublist = item.querySelector<HTMLElement>('[data-cat-sublist]')
  if (sublist) return sublist

  sublist = document.createElement('div')
  sublist.className = 'sb-sublist'
  sublist.dataset.catSublist = cat.slug
  sublist.hidden = true

  const frag = document.createDocumentFragment()
  for (const tool of cat.tools) {
    const a = document.createElement('a')
    a.href = tool.href
    a.className = 'sb-sublink'
    a.dataset.sbSublink = 'true'
    a.dataset.href = tool.href
    a.textContent = tool.title
    a.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
      e.preventDefault()
      onNavigate(tool.href)
    })
    frag.appendChild(a)
  }

  const allLink = document.createElement('a')
  allLink.href = cat.href
  allLink.className = 'sb-sublink sb-sublink--all'
  allLink.textContent = `All ${cat.count} →`
  allLink.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    onNavigate(cat.href)
  })
  frag.appendChild(allLink)

  sublist.appendChild(frag)
  item.appendChild(sublist)
  return sublist
}

export function SidebarClient({ categories }: { categories: SidebarClientCategory[] }) {
  const pathname = usePathname() || '/'
  const router = useRouter()
  const [cmdkOpen, setCmdkOpen] = useState(false)
  const [cmdkMounted, setCmdkMounted] = useState(false)
  const categoriesRef = useRef(categories)
  categoriesRef.current = categories
  const pushRef = useRef(router.push)
  pushRef.current = router.push

  // Sync active links & auto-expand active category once idle (so initial paint & TBT stay tiny)
  useEffect(() => {
    let cancelled = false
    const sync = () => {
      if (cancelled) return
      const drawer = document.getElementById('app-sidebar-drawer')
      const backdrop = document.getElementById('app-drawer-backdrop')
      const hamburger = document.getElementById('mobile-hamburger-btn')
      if (drawer) drawer.classList.remove('is-open')
      if (backdrop) backdrop.classList.remove('is-open')
      if (hamburger) hamburger.setAttribute('aria-expanded', 'false')
      document.body.style.overflow = ''

      if (!drawer) return

      drawer.querySelectorAll<HTMLElement>('[data-sb-link]').forEach(el => {
        const href = el.getAttribute('data-href')
        el.classList.toggle('is-active', href === pathname)
      })

      const catsBySlug = new Map(categoriesRef.current.map(c => [c.slug, c]))

      drawer.querySelectorAll<HTMLElement>('[data-cat-item]').forEach(item => {
        const catSlug = item.getAttribute('data-cat-item') || ''
        const catHref = item.getAttribute('data-cat-href') || ''
        const cat = catsBySlug.get(catSlug)
        const hasActiveSub = cat ? cat.tools.some(t => t.href === pathname) : false
        const isGuide = catSlug === 'guides' && pathname.startsWith('/blog')
        const isPrintable = catSlug === 'printables' && pathname.startsWith('/printables')
        const isCatActive = pathname === catHref || hasActiveSub || isGuide || isPrintable

        const row = item.querySelector<HTMLElement>('.sb-cat-row')
        if (row) row.classList.toggle('is-active', isCatActive)

        let sublist = item.querySelector<HTMLElement>('[data-cat-sublist]')
        if (isCatActive && cat) {
          sublist = getOrCreateSublist(item, cat, href => pushRef.current(href))
          sublist.hidden = false
          const btn = item.querySelector<HTMLButtonElement>('[data-cat-toggle]')
          if (btn) {
            btn.classList.add('is-open')
            btn.setAttribute('aria-expanded', 'true')
          }
        }

        if (sublist) {
          sublist.querySelectorAll<HTMLElement>('[data-sb-sublink]').forEach(s => {
            s.classList.toggle('is-active', s.getAttribute('data-href') === pathname)
          })
        }
      })
    }

    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(sync, { timeout: 300 })
      return () => {
        cancelled = true
        window.cancelIdleCallback(id)
      }
    }
    const timer = window.setTimeout(sync, 0)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [pathname])

  // Wire up sidebar DOM interactions (drawer, collapse, theme, category accordions, search)
  useEffect(() => {
    const idleKbd = () => {
      const isMac = /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform || navigator.userAgent)
      const modEl = document.getElementById('sb-kbd-mod')
      if (modEl) modEl.textContent = isMac ? '⌘K' : 'Ctrl K'
    }
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(idleKbd, { timeout: 1000 })
    } else {
      window.setTimeout(idleKbd, 100)
    }

    const setDrawer = (open: boolean) => {
      const drawer = document.getElementById('app-sidebar-drawer')
      const backdrop = document.getElementById('app-drawer-backdrop')
      const hamburger = document.getElementById('mobile-hamburger-btn')
      if (drawer) drawer.classList.toggle('is-open', open)
      if (backdrop) backdrop.classList.toggle('is-open', open)
      if (hamburger) hamburger.setAttribute('aria-expanded', open ? 'true' : 'false')
      document.body.style.overflow = open ? 'hidden' : ''
    }

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return

      if (target.closest('[data-drawer-open]')) {
        setDrawer(true)
        return
      }
      if (target.closest('[data-drawer-close]')) {
        setDrawer(false)
        return
      }
      if (target.closest('[data-open-search]')) {
        setDrawer(false)
        setCmdkMounted(true)
        setCmdkOpen(true)
        return
      }
      if (target.closest('[data-collapse-toggle]')) {
        const isCollapsed = document.documentElement.dataset.sidebar === 'collapsed'
        try {
          if (isCollapsed) {
            delete document.documentElement.dataset.sidebar
            localStorage.removeItem('bl-sidebar-collapsed')
          } else {
            document.documentElement.dataset.sidebar = 'collapsed'
            localStorage.setItem('bl-sidebar-collapsed', '1')
          }
        } catch {
          // ignore
        }
        return
      }
      if (target.closest('[data-theme-toggle]')) {
        const current = document.documentElement.dataset.theme
        const sysDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        const isDark = current === 'dark' || (!current && sysDark)
        const next = isDark ? 'light' : 'dark'
        try {
          document.documentElement.dataset.theme = next
          localStorage.setItem('bl-theme', next)
        } catch {
          // ignore
        }
        return
      }

      const catToggle = target.closest<HTMLButtonElement>('[data-cat-toggle]')
      if (catToggle) {
        const slug = catToggle.getAttribute('data-cat-toggle')
        const item = catToggle.closest<HTMLElement>('[data-cat-item]')
        if (item && slug) {
          const cat = categoriesRef.current.find(c => c.slug === slug)
          if (cat) {
            const sublist = getOrCreateSublist(item, cat, href => pushRef.current(href))
            const nextOpen = sublist.hidden
            sublist.hidden = !nextOpen
            catToggle.classList.toggle('is-open', nextOpen)
            catToggle.setAttribute('aria-expanded', nextOpen ? 'true' : 'false')
          }
        }
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      const drawer = document.getElementById('app-sidebar-drawer')
      if (e.key === 'Escape' && drawer?.classList.contains('is-open')) {
        setDrawer(false)
        return
      }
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

    document.addEventListener('click', onClick)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  if (!cmdkMounted) return null

  return (
    <CommandPaletteModal
      open={cmdkOpen}
      onClose={() => setCmdkOpen(false)}
    />
  )
}
