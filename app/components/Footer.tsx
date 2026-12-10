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
            <Link href="/tools">All tools</Link>
            <Link href="/tools/category/budget">Budget</Link>
            <Link href="/tools/category/debt">Debt</Link>
            <Link href="/tools/category/savings">Savings</Link>
            <Link href="/tools/category/school">School</Link>
            <Link href="/tools/category/everyday">Everyday</Link>
            <Link href="/tools/category/study">Study</Link>
            <Link href="/tools/category/printables">Printables</Link>
          </div>

          <div className="site-footer-col">
            <p className="site-footer-heading">Popular</p>
            <Link href="/tools/gpa-calculator">GPA calculator</Link>
            <Link href="/tools/student-loan-payoff">Student loan payoff</Link>
            <Link href="/tools/split-the-bill">Bill splitter</Link>
            <Link href="/budget-calculator">Monthly budget</Link>
            <Link href="/free-budget-template">Budget template</Link>
            <Link href="/blog">Student guides</Link>
            <Link href="/printables">Printable editors</Link>
          </div>

          <div className="site-footer-col">
            <p className="site-footer-heading">BudgetLoom</p>
            <Link href="/about">About</Link>
            <Link href="/editorial-policy">Editorial policy</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/contact">Contact</Link>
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
