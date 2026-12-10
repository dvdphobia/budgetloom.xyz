import type { Metadata } from 'next'
import { site } from '@/lib/config'

export function buildMetadata({
  title,
  description,
  path,
  image,
  type = 'website',
  publishedTime,
  modifiedTime,
  section,
  absoluteTitle = false,
}: {
  title: string
  description: string
  path: string
  image?: string
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  section?: string
  absoluteTitle?: boolean
}): Metadata {
  const normalizedPath = path === '/' ? '' : path.replace(/\/+$/, '')
  const url = `${site.url}${normalizedPath}`
  const ogUrl = image || `${normalizedPath}/opengraph-image`

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      type,
      locale: 'en_US',
      ...(type === 'article'
        ? {
            publishedTime,
            modifiedTime: modifiedTime || publishedTime,
            authors: [site.publisher],
            section,
          }
        : {}),
      images: [{ url: ogUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogUrl],
    },
  }
}
