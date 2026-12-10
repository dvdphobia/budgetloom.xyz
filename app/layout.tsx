import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'
import { Bricolage_Grotesque, Inter } from 'next/font/google'
import { cn } from '@/lib/utils'
import { site } from '@/lib/config'
import { tools } from '@/lib/tools'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
})

const SITE_URL = site.url
const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `BudgetLoom: ${tools.length} Free Student Tools, No Sign-Up`,
    template: '%s — BudgetLoom',
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.publisher, url: `${SITE_URL}/about` }],
  creator: site.publisher,
  publisher: site.name,
  category: 'personal finance',
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }], shortcut: '/favicon.svg' },
  openGraph: {
    // Title and description are filled from each page's own metadata.
    // "./" resolves against the current path so shares are not all the homepage.
    url: './',
    siteName: 'BudgetLoom',
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'BudgetLoom free student tools, no sign-up' }],
  },
  twitter: { card: 'summary_large_image', images: ['/opengraph-image'] },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
}

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'BudgetLoom',
  url: SITE_URL,
  description: site.description,
  email: site.email,
  logo: `${SITE_URL}/logo.png`,
  sameAs: ['https://pinterest.com/budgetloom'],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.name,
  url: SITE_URL,
  description: site.description,
  publisher: { '@type': 'Organization', name: site.name, url: SITE_URL },
  potentialAction: {
    '@type': 'SearchAction',
    target: `${SITE_URL}/?q={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn(inter.variable, bricolage.variable)} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('bl-theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;}}catch(e){}})();`,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-CRZCXM56DQ" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-CRZCXM56DQ');
        `}</Script>
        {ADSENSE_CLIENT && /^ca-pub-\d+$/.test(ADSENSE_CLIENT) && (
          <Script
            async
            crossOrigin="anonymous"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
            strategy="afterInteractive"
          />
        )}
        {children}
      </body>
    </html>
  )
}
