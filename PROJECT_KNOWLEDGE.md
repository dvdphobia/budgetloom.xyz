# BudgetLoom — Full Project Knowledge Base

> This file is a complete export of everything about the BudgetLoom project.
> Designed to be fed to Codex (or any AI coding assistant) for context.

## Project Overview

BudgetLoom is a free hub of **in-browser student money & school tools, interactive printable editors, and practical college guides**: no sign-up walls, no file uploads, and everything runs locally in the browser.
Monetized carefully through labeled sponsor slots (`lib/sponsors.ts`), blog-only AdSense (`NEXT_PUBLIC_ADSENSE_CLIENT`), optional Amazon affiliate recommendations inside guides, and optional MailerLite newsletter signups (`MAILERLITE_API_KEY`).
Traffic strategy: organic Google search + social sharing (dynamic Open Graph cards and `/share-card` vertical 1080×1920 story PNGs).

### Architecture & Redesign (2026)
- **Weave Design System (`app/styles/*`, `docs/design-system.md`):** Semantic tokens for light and dark themes (`data-theme` + `prefers-color-scheme`), WCAG AA verified ink/emerald/amber/berry palette, fluid typography (`Bricolage Grotesque` display + `Inter` UI via `next/font/google`), and reusable components under `app/components/ds/`.
- **Catalog (`lib/tools.ts`, `lib/popular.ts`):** 29 browser tools across 7 categories (`budget`, `debt`, `savings`, `school`, `everyday`, `study`, `printables`), including 19 dynamic `/tools/[slug]` calculators, 3 standalone calculators (`/budget-calculator`, `/tools/savings-goal-calculator`, `/tools/savings-challenge-generator`), and 7 interactive printable/spreadsheet editors (`/printables/[slug]` + `/free-budget-template`, `/monthly-budget-worksheet`, `/free-budget-spreadsheet`).
- **Guides (`lib/posts/*.ts`, `lib/posts/index.ts`, `docs/content-plan.md`):** 24 college-student guides paired with BudgetLoom tools (19 rewritten, 5 new student guides), with 9 retired/merged guide URLs preserved via 301 redirects in `lib/redirects.json`.
- **Technical SEO & Growth:** Central metadata builder (`lib/seo.ts`), dynamic Open Graph builder (`lib/og.tsx`), JSON-LD structured data (`Organization`, `WebSite` with `/tools?q=` `SearchAction`, `ItemList`, `CollectionPage`, `BreadcrumbList`, `WebApplication`/`SoftwareApplication`, `Article`, `FAQPage`), and `/share-card?kind=tool|post|printable&slug=` (`1080x1920` story PNG, `X-Robots-Tag: noindex`).

- **Domain:** budgetloom.xyz (no www)
- **GitHub:** https://github.com/dvdphobia/budgetloom.xyz.git
- **Hosting:** Vercel
- **DNS/CDN:** Cloudflare (SSL/TLS "Full (strict)", disable Email Address Obfuscation so `/cdn-cgi/l/email-protection` 404s never appear on `mailto:`)
- **Primary branch:** `master`; active redesign branch: `redesign/budgetloom-2026`

## Tech Stack

- **Framework:** Next.js 16.2.10 (Turbopack, App Router)
- **Language:** TypeScript
- **Public Styling:** Split semantic CSS modules (`app/styles/{tokens,base,components,tools,printable,article}.css`) imported via `app/globals.css`
- **Admin Styling:** Tailwind CSS v4 (`app/admin/admin.css`) isolated strictly inside `app/admin/layout.tsx` (`app/components/ui/*` shadcn components)
- **Icons:** lucide-react + inline SVG `LogoMark` & `CategoryIcon`
- **Database:** Vercel Postgres via `pg` Pool (`POSTGRES_URL`), with bundled `lib/posts/*.ts` fallback
- **Auth:** bcryptjs + jose (JWT)
- **Analytics:** Google Analytics (`G-CRZCXM56DQ`) loaded with `lazyOnload`
- **Monetization:** Labeled sponsor cards (`lib/sponsors.ts`), blog-only AdSense (`NEXT_PUBLIC_ADSENSE_CLIENT`), optional Amazon links, MailerLite API (`MAILERLITE_API_KEY`, `MAILERLITE_GROUP_ID`)

## Build & Verify Commands

```bash
npm run typecheck          # tsc --noEmit
npm run build              # runs scripts/generate-printables.mjs prebuild + next build
npm run check:site         # BASE=http://localhost:3100 node scripts/check-site.mjs --strict
npm run lighthouse         # BASE=http://localhost:3100 node scripts/run-lighthouse.mjs after
```

> **Note:** `prebuild` regenerates `public/printables/*.pdf`; discard unstaged binary churn via `git checkout -- public/printables` before committing code/doc changes.

## Project Structure

```
budget-printables/
├── app/
│   ├── layout.tsx              # Root layout: fonts, GA, SiteWideAds, metadata
│   ├── globals.css             # Tailwind v4 import + shadcn theme + custom site CSS + mobile breakpoints
│   ├── page.tsx                # Homepage
│   ├── blog/
│   │   ├── page.tsx            # Blog list (by category)
│   │   └── [slug]/page.tsx     # Blog post detail (with 3 AdSlot placements)
│   ├── printables/
│   │   ├── page.tsx            # Printables list
│   │   └── [slug]/page.tsx     # Printable detail
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── privacy/page.tsx
│   ├── terms/page.tsx
│   ├── sitemap.ts              # Dynamic sitemap (38 URLs: 11 static + 23 blog + 4 printables)
│   ├── robots.ts               # Disallow /api/ and /admin/
│   ├── admin/
│   │   ├── login/page.tsx      # Admin login (shadcn Card, Input, Button)
│   │   └── dashboard/
│   │       ├── layout.tsx      # Sidebar nav (shadcn, mobile-responsive)
│   │       ├── page.tsx        # Overview (stats cards, init/seed DB)
│   │       ├── posts/
│   │       │   ├── page.tsx    # Posts list (shadcn Table)
│   │       │   ├── new/page.tsx
│   │       │   └── edit/page.tsx
│   │       ├── printables/
│   │       │   ├── page.tsx    # Printables grid
│   │       │   ├── new/page.tsx
│   │       │   └── edit/page.tsx
│   │       ├── ads/page.tsx    # Ad manager (switch toggles + textareas)
│   │       └── settings/page.tsx
│   ├── api/
│   │   ├── admin/
│   │   │   ├── auth/route.ts       # POST login (auto-inits DB), DELETE logout
│   │   │   ├── init/route.ts       # POST initDB (public, no auth)
│   │   │   ├── posts/route.ts      # GET list, POST create
│   │   │   ├── posts/[id]/route.ts # GET, PUT, DELETE (params: Promise<{id:string}>)
│   │   │   ├── printables/route.ts
│   │   │   ├── printables/[id]/route.ts
│   │   │   ├── ads/route.ts         # GET, PUT
│   │   │   ├── settings/route.ts
│   │   │   └── seed/route.ts       # Seeds DB from static files
│   │   ├── public-ads/route.ts     # GET (no auth) returns popunder + socialbar codes
│   │   └── subscribe/route.ts     # Email signup (MailerLite not configured yet)
│   └── components/
│       ├── Header.tsx           # Site header with logo
│       ├── Footer.tsx           # Site footer
│       ├── AdBanner.tsx         # Client component: hardcoded Adsterra codes, injects scripts
│       ├── AdSlot.tsx           # Server wrapper for AdBanner (used on blog posts)
│       ├── SiteWideAds.tsx      # Re-exports AdBanner default (popunder + social bar)
│       ├── EmailForm.tsx        # Email signup form
│       ├── AmazonLink.tsx       # Affiliate link + product card
│       ├── Breadcrumbs.tsx
│       ├── ShareButtons.tsx
│       ├── AuthorBox.tsx
│       ├── Icons.tsx            # Custom inline SVG icons (no emoji)
│       └── ui/                  # shadcn components
│           ├── button.tsx
│           ├── card.tsx
│           ├── input.tsx
│           ├── textarea.tsx
│           ├── table.tsx
│           ├── badge.tsx
│           ├── label.tsx
│           ├── select.tsx
│           ├── switch.tsx
│           └── separator.tsx
├── lib/
│   ├── config.ts               # Site URL, Amazon ASINs, affiliate ID
│   ├── posts.ts                # 15 blog posts, including the budget home-office Pinterest funnel
│   ├── printables.ts           # 4 printables
│   ├── db.ts                   # pg Pool, query(), initDB(), getAdByPlacement()
│   ├── auth.ts                 # JWT signToken/verifyToken with jose
│   └── utils.ts                # cn() utility (clsx + tailwind-merge)
├── public/
│   ├── logo.png                # AI-generated logo (loom weave circle)
│   ├── favicon.png             # Same as logo
│   └── printables/              # 4 PDF files (2-3KB each)
├── scripts/
│   ├── generate_pins.py        # Pinterest pin generation
│   ├── generate_printables.py  # PDF printable generation
│   └── .venv/                   # Python venv with reportlab + Pillow
├── next.config.js              # trailingSlash: false (was true, caused redirect loop)
├── postcss.config.js           # @tailwindcss/postcss
├── proxy.ts                    # JWT auth middleware for /admin/dashboard
├── tsconfig.json               # @/* path alias → ./*
└── package.json
```

## Content

### Blog Posts (24 active guides in `lib/posts/*.ts`, indexed in `lib/posts/index.ts`)

1. `30-day-money-saving-challenge` (Saving)
2. `50-30-20-budget-rule-examples` (Budgeting)
3. `biweekly-budgeting-for-beginners` (Budgeting)
4. `budget-categories-and-percentages` (Budgeting)
5. `budget-meal-plan-for-one` (Food)
6. `budget-printables-how-to-use` (Budgeting)
7. `cash-envelope-categories` (Budgeting)
8. `cheap-date-ideas` (Campus life)
9. `free-fun-things-to-do` (Campus life)
10. `frugal-grocery-shopping-tips` (Food)
11. `how-to-budget-on-a-student-income` (Budgeting)
12. `how-to-budget-with-irregular-income` (Budgeting)
13. `how-to-build-a-budget-when-broke` (Budgeting)
14. `how-to-make-a-monthly-budget` (Budgeting)
15. `how-to-pay-off-debt-fast` (Debt)
16. `how-to-pay-off-student-loans-faster` (Debt)
17. `how-to-raise-your-gpa` (School)
18. `how-to-save-1000-emergency-fund` (Saving)
19. `how-to-split-rent-with-roommates` (Campus life)
20. `how-to-stop-impulse-buying` (Budgeting)
21. `monthly-budget-checklist` (Budgeting)
22. `no-spend-month-guide` (Saving)
23. `save-money-on-utilities` (Campus life)
24. `what-grade-do-i-need-on-my-final` (School)

Plus **9 permanent 301 redirects** in `lib/redirects.json` covering merged/retired legacy blog slugs. See `docs/content-plan.md` for full rationale, keyword targets, and 15 future guide concepts.

### Printables (4 in lib/printables.ts + 4 PDFs in public/printables/)

1. budget-starter-bundle (12 pages, Free)
2. 30-day-savings-challenge (6 pages, Free)
3. meal-planner-budget-kit (8 pages, Free)
4. debt-payoff-planner (5 pages, Free)

All printables are FREE (email lead magnets, no payment gateway).

## Amazon Affiliate

- **Store ID:** budgetloom20 (final tag: budgetloom20-20)
- **ASINs:**
  - B07VMDWPQR — Budget Planner Notebook
  - B0833G372F — Cash Envelopes
  - B08DKMQFNG — Meal Prep Containers
- **Tax classification:** Individual, non-U.S. person, all services performed outside U.S.
- **User location:** Cambodia

## Adsterra Ads (Hardcoded in AdBanner.tsx)

All ad codes are hardcoded directly in `app/components/AdBanner.tsx` — no database needed.

### Native Banner
```html
<script async="async" data-cfasync="false" src="https://pl30367165.effectivecpmnetwork.com/3e2687892d1d43c8539f6524b4567ffc/invoke.js"></script>
<div id="container-3e2687892d1d43c8539f6524b4567ffc"></div>
```
Placed on blog post pages at 3 positions:
- blog_post_top (above article, after share buttons)
- blog_post_middle (after article body, before product card)
- blog_post_bottom (after author box, before email CTA)

### Popunder (site-wide)
```html
<script src="https://pl30367166.effectivecpmnetwork.com/16/8f/3e/168f3e03e4f71a06d7a81835149eafed.js"></script>
```

### Social Bar (site-wide)
```html
<script src="https://pl30367167.effectivecpmnetwork.com/e7/21/7f/e7217f6a3487bff983f5a28ab3a4a38c.js"></script>
```

Popunder and Social Bar load on every page via `SiteWideAds` component in layout.tsx.

## CMS / Admin Panel

- **URL:** /admin/login
- **Default credentials:** admin / admin123 (should be changed)
- **Auth:** JWT via jose, password hashed with bcryptjs
- **Middleware:** proxy.ts (Next.js 16 uses `proxy` function, not `middleware`)
- **DB:** Vercel Postgres via `pg` Pool, env var `POSTGRES_URL` (pooled connection string)

### DB Schema (5 tables in lib/db.ts initDB())
1. posts (id, slug, title, description, date, category, read_time, content, published)
2. printables (id, slug, title, description, price, pages, includes, file_url)
3. ad_placements (id, placement, label, ad_code, enabled)
4. settings (key, value)
5. admin_users (id, username, password_hash)

### 9 Ad Placements
1. header_banner — Social Bar (site-wide)
2. blog_list_top
3. blog_post_top — Native Banner
4. blog_post_middle — Native Banner
5. blog_post_bottom — Native Banner
6. sidebar
7. printables_top
8. printables_bottom
9. footer_banner — Popunder (site-wide)

Note: Ads are currently hardcoded in AdBanner.tsx. The CMS ad manager can control them once DB is connected, but hardcoded ensures ads show without DB.

## CSS / Styling System

### Tailwind v4 Setup
- `@import "tailwindcss"` in globals.css (must come AFTER font @import)
- `@theme inline` block maps shadcn color variables (--color-background, --color-primary, etc.)
- postcss.config.js uses `@tailwindcss/postcss`
- shadcn components in `app/components/ui/`

### CSS Variable Naming (IMPORTANT)
Custom site CSS variables use `--brand-*` prefix to avoid collisions with shadcn:
- `--brand-border` (was `--border` — collided with shadcn HSL border)
- `--brand-radius` (was `--radius` — collided with shadcn 0.5rem radius)
- `--brand-radius-sm`, `--brand-radius-lg`, `--brand-radius-xl`

shadcn variables (HSL format, no prefix):
- `--background`, `--foreground`, `--card`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--input`, `--ring`, `--radius`

### Admin CSS Isolation
Admin pages use `admin-shell` class on root div. CSS `body:has(.admin-shell)` overrides the public site's global body styles.

### Mobile Breakpoints (in globals.css)
- 768px: grid stacks to 1 column, container padding 1rem, header 56px
- 600px: hero h1 2.2rem, section padding 2.5rem
- 480px: hero CTA stack vertical, article title 1.6rem, footer single column, product card stacks

## Design System

- **Primary green:** #059669 (emerald)
- **Accent amber:** #d97706
- **Dark:** #0c1a1e
- **Cream:** #fdfcf7
- **Fonts:** Inter (UI), Newsreader (article body)
- **No emoji** — 18 custom inline SVG icons in Icons.tsx
- **Logo:** AI-generated, loom weave circle pattern, emerald green on cream

## Next.js 16 Quirks

1. **Dynamic route params:** `params: Promise<{ id: string }>` with `await params` (not `params: { id: string }`)
2. **Middleware file:** `proxy.ts` exporting `proxy()` function (not `middleware.ts` with `middleware()`)
3. **trailingSlash: false** in next.config.js (was true, caused redirect loops on sitemap/robots)

## Cloudflare Configuration (IMPORTANT)

1. **SSL/TLS:** Must be "Full (strict)" — NOT "Flexible" (Flexible causes redirect loops and blocks crawlers)
2. **Bot Fight Mode:** Must be OFF (blocks Googlebot/Bingbot by default on free plans)
3. **WAF Custom Rules:** Check for any "AI Crawl Control" rules that block Googlebot/Bingbot — disable them
4. **Security Level:** Set to "Essentially Off" or "Low" if crawlers are being blocked

## Current Status

### Working (verified on `redesign/budgetloom-2026`)
- Unified **Weave** light/dark design system (`docs/design-system.md`) and audited baseline + after reports (`docs/audit.md`)
- 29 free in-browser tools (19 `/tools/[slug]` calculators, 3 standalone calculators, 7 interactive printable/spreadsheet editors with PDF/PNG/CSV export)
- 24 college-student guides (`lib/posts/*.ts`) + 9 301 redirects (`lib/redirects.json`) + CMS sync mode (`POST /api/admin/seed` with `{ mode: 'sync' }` triggered from `/admin/dashboard`)
- Server-rendered `Header.tsx` (`<details>` mobile drawer + inline SVG `LogoMark`), lazy `SearchDialog`, sticky `ShareBar` + 1080×1920 `/share-card` PNG generator, and dynamic OG images (`lib/og.tsx`) across all core pages, tools, categories, printables, and posts
- `lib/seo.ts` (`buildMetadata`), self-referencing canonicals, JSON-LD across all page types, ISR (`revalidate = 3600`) + `revalidatePath` on admin post saves/sync
- Google Analytics (`G-CRZCXM56DQ`) via `lazyOnload` and blog-only AdSense script injection
- Bing IndexNow key at `/db72385a0c4840b6aa559005feacc25a.txt` (`npm run indexnow`)

### Post-Deploy Ops Checklist
- Verify Vercel env vars: `POSTGRES_URL`, `JWT_SECRET`, `NEXT_PUBLIC_ADSENSE_CLIENT` (+ slot IDs), optional `MAILERLITE_API_KEY` + `MAILERLITE_GROUP_ID`
- Log in to `/admin/dashboard` (and change default admin credentials) -> click **"Sync rewritten guides to database"** so Postgres mirrors the 24 rewritten/new guides and archives retired slugs
- In AdSense Auto ads settings, exclude interactive tool and printable routes (`/tools*`, `/printables*`, `/budget-calculator`, `/free-budget-*`, `/monthly-budget-worksheet`)
- In Cloudflare Scrape Shield, disable Email Address Obfuscation to stop `/cdn-cgi/l/email-protection` 404s
- Resubmit `https://budgetloom.xyz/sitemap.xml` in Google Search Console and run `npm run indexnow` after deploy; monitor field INP via Vercel Speed Insights if desired

### Blocked / Known Issues
- Cloudflare 522 from some locations (SSL/TLS was Flexible, user changed to Full strict)
- Google "Sitemap could not be read" — was caused by Cloudflare WAF blocking Googlebot. Rule disabled. Sitemap now returns 200 for Googlebot. Google needs 24-48h to retry.
- Bing reads sitemap fine.

## User Preferences

- **Communication:** Direct, concise. Short prompts. Hates long waits. "Start now" means implement.
- **Design:** Eliminate filler, emoji icons, vanity stats. Wants billion-dollar-startup polish.
- **Cost:** Free > paid. Minimize infrastructure costs. Free Vercel, cheap .xyz domain.
- **Location:** Cambodia (ICT, UTC+7)
- **Printables:** All free (email lead magnets, no payment gateway)
- **CMS:** Wants full custom admin panel, not third-party hosted CMS. Uses shadcn/ui.
- **When asked to choose:** Wants agent's opinion with reasoning, not neutral options.

## Scripts

```bash
# Generate Pinterest pins
cd scripts && .venv/bin/python generate_pins.py

# Generate printables
cd scripts && .venv/bin/python generate_printables.py
```

Scripts venv: `scripts/.venv` with reportlab + Pillow

## Environment Variables Needed

```
POSTGRES_URL=postgres://...@pooler.xxx.db.vercel.com/...  # Pooled connection string
JWT_SECRET=your-secret-key
```

Set these in Vercel Project Settings > Environment Variables.

## Key Decisions Made

1. **Niche:** Budget & money-saving printables — highest buyer intent, Pinterest-friendly
2. **Tech:** Next.js 16 on Vercel free tier — $0 hosting
3. **Domain:** .xyz for cost savings
4. **All printables free:** Email list magnets
5. **Ad system:** Hardcoded Adsterra codes (not DB-driven) to ensure ads show without DB
6. **DB:** Switched from @vercel/postgres to `pg` library for pooled connection support
7. **trailingSlash: false:** Fixed sitemap/robots redirect loop
8. **SSL/TLS:** Full (strict) required for Vercel — Flexible breaks everything
9. **Canonical URLs:** Always use `https://budgetloom.xyz` without `www` and without trailing slashes (except the root URL)
