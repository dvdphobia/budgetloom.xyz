'use client'

import { useEffect, useState } from 'react'
import { Check, Copy, Download, Mail, Share2 } from 'lucide-react'
import { Toast } from './Toast'

export function ShareBar({
  title,
  url,
  ogImage,
  storyCardHref,
  compact = false,
}: {
  title: string
  url: string
  ogImage?: string
  storyCardHref?: string
  compact?: boolean
}) {
  const [canNativeShare, setCanNativeShare] = useState(false)
  const [copied, setCopied] = useState(false)
  const [toastMsg, setToastMsg] = useState<string | null>(null)

  useEffect(() => {
    setCanNativeShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function')
  }, [])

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
    try {
      await navigator.share({ title, url })
    } catch {
      // User dismissed share sheet
    }
  }

  const encodedTitle = encodeURIComponent(title)
  const encodedUrl = encodeURIComponent(url)
  const encodedMedia = ogImage ? encodeURIComponent(ogImage) : ''

  return (
    <div className="share-bar" role="group" aria-label="Share this page">
      {!compact ? <span className="share-bar-label">Share</span> : null}

      <button type="button" className="share-btn" onClick={copyLink}>
        {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
        <span>{copied ? 'Copied' : 'Copy link'}</span>
      </button>

      {canNativeShare ? (
        <button type="button" className="share-btn" onClick={nativeShare}>
          <Share2 size={15} aria-hidden="true" />
          <span>Share</span>
        </button>
      ) : null}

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
        <a className="share-btn" href={storyCardHref} download="budgetloom-story.png">
          <Download size={14} aria-hidden="true" />
          <span>Story image</span>
        </a>
      ) : null}

      <Toast message={toastMsg} onDone={() => setToastMsg(null)} />
    </div>
  )
}
