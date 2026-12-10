import Link from 'next/link'
import LogoMark from '@/app/components/ds/LogoMark'
import NewsletterSignup from '@/app/components/NewsletterSignup'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <NewsletterSignup compact tag="footer" />
        <div className="site-footer-grid">
          <div>
            <Link href="/" className="site-footer-brand">
              <LogoMark size={24} />
              <span>BudgetLoom</span>
            </Link>
            <p className="site-footer-desc">
              Free money and school tools for college students. No sign-up, no uploads, and calculations stay in your browser.
            </p>
          </div>

          <div className="site-footer-col">
            <p className="site-footer-heading">Categories</p>
            <Link href="/tools" prefetch={false}>All tools</Link>
            <Link href="/tools/category/budget" prefetch={false}>Budget</Link>
            <Link href="/tools/category/debt" prefetch={false}>Debt</Link>
            <Link href="/tools/category/savings" prefetch={false}>Savings</Link>
            <Link href="/tools/category/school" prefetch={false}>School</Link>
            <Link href="/tools/category/everyday" prefetch={false}>Everyday</Link>
            <Link href="/tools/category/study" prefetch={false}>Study</Link>
            <Link href="/tools/category/printables" prefetch={false}>Printables</Link>
          </div>

          <div className="site-footer-col">
            <p className="site-footer-heading">Popular</p>
            <Link href="/tools/gpa-calculator" prefetch={false}>GPA calculator</Link>
            <Link href="/tools/student-loan-payoff" prefetch={false}>Student loan payoff</Link>
            <Link href="/tools/split-the-bill" prefetch={false}>Bill splitter</Link>
            <Link href="/budget-calculator" prefetch={false}>Monthly budget</Link>
            <Link href="/free-budget-template" prefetch={false}>Budget template</Link>
            <Link href="/blog" prefetch={false}>Student guides</Link>
            <Link href="/printables" prefetch={false}>Printable editors</Link>
          </div>

          <div className="site-footer-col">
            <p className="site-footer-heading">BudgetLoom</p>
            <Link href="/about" prefetch={false}>About</Link>
            <Link href="/editorial-policy" prefetch={false}>Editorial policy</Link>
            <Link href="/privacy" prefetch={false}>Privacy</Link>
            <Link href="/terms" prefetch={false}>Terms</Link>
            <Link href="/contact" prefetch={false}>Contact</Link>
          </div>
        </div>

        <div className="site-footer-bottom">
          <div>&copy; {new Date().getFullYear()} BudgetLoom</div>
          <div>
            Educational tools only. Reader-supported via labeled sponsors and optional affiliate links.
          </div>
        </div>
      </div>
    </footer>
  )
}
