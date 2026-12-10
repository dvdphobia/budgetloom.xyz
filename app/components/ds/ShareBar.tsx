'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Copy, Download, Mail, Share2 } from 'lucide-react'
import { Toast } from './Toast'

export function ShareBar({
  title,
  url,
  ogImage,
  storyCardHref,
  compact = false,
  variant = 'bar',
}: {
  title: string
  url: string
  ogImage?: string
  storyCardHref?: string
  compact?: boolean
  variant?: 'bar' | 'menu'
}) {
  const [copied, setCopied] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [toastMsg, setToastMsg] = useState<string | null>(null)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [menuOpen])

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setToastMsg('Link copied to clipboard')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setToastMsg('Copy failed — copy the address bar URL')
    }
  }

  const nativeShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, url })
      } catch {
        // User dismissed share sheet
      }
      return
    }
    await copyLink()
  }

  const encodedTitle = encodeURIComponent(title)
  const encodedUrl = encodeURIComponent(url)
  const encodedMedia = ogImage ? encodeURIComponent(ogImage) : ''

  if (variant === 'menu') {
    return (
      <div className="share-menu-wrap" ref={wrapRef}>
        <button
          type="button"
          className="share-btn"
          aria-expanded={menuOpen}
          aria-haspopup="menu"
          onClick={() => setMenuOpen(prev => !prev)}
        >
          <Share2 size={15} aria-hidden="true" />
          <span>Share</span>
          <ChevronDown size={14} aria-hidden="true" />
        </button>

        {menuOpen ? (
          <div className="share-menu-popover" role="menu" aria-label="Share options">
            <button
              type="button"
              role="menuitem"
              className="share-menu-item"
              onClick={() => {
                copyLink()
                setMenuOpen(false)
              }}
            >
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              <span>{copied ? 'Copied link' : 'Copy link'}</span>
            </button>
            <button
              type="button"
              role="menuitem"
              className="share-menu-item"
              onClick={() => {
                nativeShare()
                setMenuOpen(false)
              }}
            >
              <Share2 size={14} aria-hidden="true" />
              <span>Share via device…</span>
            </button>
            <a
              role="menuitem"
              className="share-menu-item"
              href={`https://x.com/intent/post?text=${encodedTitle}&url=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              <span>Share on X</span>
            </a>
            <a
              role="menuitem"
              className="share-menu-item"
              href={`https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              <span>WhatsApp</span>
            </a>
            <a
              role="menuitem"
              className="share-menu-item"
              href={`https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              <span>Reddit</span>
            </a>
            <a
              role="menuitem"
              className="share-menu-item"
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              <span>Facebook</span>
            </a>
            <a
              role="menuitem"
              className="share-menu-item"
              href={`https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedTitle}${encodedMedia ? `&media=${encodedMedia}` : ''}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              <span>Pinterest</span>
            </a>
            <a
              role="menuitem"
              className="share-menu-item"
              href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}
              onClick={() => setMenuOpen(false)}
            >
              <Mail size={14} aria-hidden="true" />
              <span>Email</span>
            </a>
            {storyCardHref ? (
              <a
                role="menuitem"
                className="share-menu-item"
                href={storyCardHref}
                download="budgetloom-story.png"
                rel="nofollow"
                onClick={() => setMenuOpen(false)}
              >
                <Download size={14} aria-hidden="true" />
                <span>Story image</span>
              </a>
            ) : null}
          </div>
        ) : null}

        <Toast message={toastMsg} onDone={() => setToastMsg(null)} />
      </div>
    )
  }

  return (
    <div className="share-bar" role="group" aria-label="Share this page">
      {!compact ? <span className="share-bar-label">Share</span> : null}

      <button type="button" className="share-btn" onClick={copyLink}>
        {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
        <span>{copied ? 'Copied' : 'Copy link'}</span>
      </button>

      <button type="button" className="share-btn" onClick={nativeShare}>
        <Share2 size={15} aria-hidden="true" />
        <span>Share</span>
      </button>

      <a
        className="share-btn"
        href={`https://x.com/intent/post?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on X"
      >
        X
      </a>

      <a
        className="share-btn"
        href={`https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on WhatsApp"
      >
        WhatsApp
      </a>

      {!compact ? (
        <>
          <a
            className="share-btn"
            href={`https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on Reddit"
          >
            Reddit
          </a>
          <a
            className="share-btn"
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on Facebook"
          >
            Facebook
          </a>
          <a
            className="share-btn"
            href={`https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedTitle}${encodedMedia ? `&media=${encodedMedia}` : ''}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pin on Pinterest"
          >
            Pinterest
          </a>
        </>
      ) : null}

      <a
        className="share-btn"
        href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}
        aria-label="Share by email"
      >
        <Mail size={15} aria-hidden="true" />
      </a>

      {storyCardHref ? (
        <a className="share-btn" href={storyCardHref} download="budgetloom-story.png" rel="nofollow">
          <Download size={14} aria-hidden="true" />
          <span>Story image</span>
        </a>
      ) : null}

      <Toast message={toastMsg} onDone={() => setToastMsg(null)} />
    </div>
  )
}
