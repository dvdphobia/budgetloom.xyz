import type { Metadata } from 'next'
import Link from 'next/link'
import Header from './components/Header'
import Footer from './components/Footer'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="container section">
        <article style={{ maxWidth: '640px', margin: '0 auto' }}>
          <h1 className="article-title">Page not found</h1>
          <div className="article-body">
            <p>That page is not on BudgetLoom. Try the guides, the printables, or the budget calculator.</p>
            <p><Link href="/">Back to the homepage</Link></p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
