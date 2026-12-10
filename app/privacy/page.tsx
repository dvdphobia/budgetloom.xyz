import Header from '../components/Header'
import Footer from '../components/Footer'
import Breadcrumbs from '../components/Breadcrumbs'

export const metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for BudgetLoom.',
  alternates: { canonical: 'https://budgetloom.xyz/privacy' },
}

export default function Privacy() {
  return (
    <>
      <Header />
      <main id="main" className="container section">
        <article style={{ maxWidth: '640px', margin: '0 auto' }}>
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Privacy' }]} />
          <h1 className="article-title">Privacy Policy</h1>
          <div className="article-body">
            <p><strong>Last updated:</strong> December 10, 2026</p>
            <p>BudgetLoom respects your privacy. We process your email address when you voluntarily join the free printable library. We do not sell your email. We use it to send the requested printables and occasional money-saving tips.</p>
            <h2>Tools that run in the browser</h2><p>Budget, loan, grade, citation, timer, and other calculators run on your device. The numbers and text you enter are not sent to BudgetLoom. The currency converter uses rates that are bundled with the page. It does not contact an exchange-rate service.</p><h2>Saved on this device</h2><p>If you choose Save on this device, the monthly budget calculator stores categories and amounts in your browser. The subscription tracker stores its list the same way. Reset or clearing site data removes that local copy. Those amounts are not intentionally sent to our servers.</p><h2>Analytics</h2><p>Analytics may measure page views, resource download starts and calculator exports without including private budget amounts or email addresses in those events.</p><h2>Cookies</h2>
            <p>This site may use analytics and advertising cookies from third-party providers. You can disable cookies in your browser settings.</p>
            <h2>Affiliate links</h2>
            <p>This site contains Amazon affiliate links. If you click and purchase, we may earn a commission at no extra cost to you.</p>
            <h2>Contact</h2>
            <p>For questions about this policy, email <a href="mailto:hello@budgetloom.xyz">hello@budgetloom.xyz</a>.</p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
