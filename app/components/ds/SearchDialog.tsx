'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'

const SearchDialogModal = dynamic(() => import('./SearchDialogModal'), {
  ssr: false,
})

export type SearchItem = {
  slug: string
  href: string
  title: string
  summary: string
  category: string
  keywords: string[]
}

export function SearchDialog({ items }: { items: SearchItem[] }) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  const openSearch = () => {
    setMounted(true)
    setOpen(true)
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return
      }
      event.preventDefault()
      setMounted(true)
      setOpen(true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <button
        type="button"
        className="icon-btn"
        onClick={openSearch}
        aria-label="Search tools (press /)"
        title="Search tools (/)"
      >
        <Search size={15} aria-hidden="true" />
        <span className="search-trigger-label">Search</span>
        <kbd>/</kbd>
      </button>
      {mounted ? (
        <SearchDialogModal
          open={open}
          onClose={() => setOpen(false)}
          items={items}
        />
      ) : null}
    </>
  )
}
