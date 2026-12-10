import type { Metadata } from 'next'
import { site } from '@/lib/config'

const defaultImage = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'BudgetLoom free budget printables and money guides',
}

// Child metadata replaces the root openGraph object entirely, so every public
// page needs its own title, description, canonical, and social tags.
export function pageMetadata(input: {
  title: string
  description: string
  path: string
  absoluteTitle?: boolean
  openGraph?: { title?: string; description?: string; type?: 'website' | 'article' }
}): Metadata {
  const path = input.path.startsWith('/') ? input.path : `/${input.path}`
  const url = path === '/' ? site.url : `${site.url}${path}`
  const socialTitle = input.openGraph?.title ?? input.title
  const socialDescription = input.openGraph?.description ?? input.description

  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    alternates: { canonical: url },
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      url,
      siteName: site.name,
      locale: 'en_US',
      type: input.openGraph?.type ?? 'website',
      images: [defaultImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description: socialDescription,
      images: [defaultImage.url],
    },
  }
}
