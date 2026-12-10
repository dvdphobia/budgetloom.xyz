import fs from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
const strict = args.includes('--strict')
const outIdx = args.indexOf('--out')
const outFile = outIdx !== -1 ? args[outIdx + 1] : null

const BASE = (process.env.BASE || 'http://localhost:3100').replace(/\/$/, '')
const PROD_ORIGIN = 'https://budgetloom.xyz'

async function fetchWithTimeout(url, opts = {}) {
  return fetch(url, { ...opts, signal: AbortSignal.timeout(15000) })
}

async function mapConcurrent(items, limit, fn) {
  const results = []
  let idx = 0
  async function worker() {
    while (idx < items.length) {
      const cur = idx++
      results[cur] = await fn(items[cur], cur)
    }
  }
  const workers = Array.from({ length: Math.min(limit, items.length) }, worker)
  await Promise.all(workers)
  return results
}

function rewriteToBase(urlStr) {
  if (!urlStr) return urlStr
  if (urlStr.startsWith(PROD_ORIGIN)) {
    return BASE + urlStr.slice(PROD_ORIGIN.length)
  }
  if (urlStr.startsWith('/')) {
    return BASE + urlStr
  }
  return urlStr
}

function normalizePath(urlStr) {
  try {
    const u = new URL(urlStr, BASE)
    let p = u.pathname
    if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1)
    if (p === '/share-card' && u.search) return p + u.search
    return p || '/'
  } catch {
    return urlStr
  }
}

function decodeEntities(str) {
  if (!str) return ''
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .trim()
}

function parseAttrs(tag) {
  const attrs = {}
  const re = /([a-zA-Z0-9_:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g
  let m
  while ((m = re.exec(tag)) !== null) {
    const key = m[1].toLowerCase()
    const val = m[2] ?? m[3] ?? m[4] ?? ''
    attrs[key] = decodeEntities(val)
  }
  return attrs
}

function extractMeta(html) {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)
  const title = titleMatch ? decodeEntities(titleMatch[1].replace(/\s+/g, ' ')) : ''

  let description = ''
  let ogTitle = ''
  let ogImage = ''
  let twitterCard = ''
  let robotsMeta = ''

  const metaTags = html.match(/<meta\b[^>]*>/gi) || []
  for (const tag of metaTags) {
    const attrs = parseAttrs(tag)
    const name = (attrs.name || '').toLowerCase()
    const prop = (attrs.property || '').toLowerCase()
    if (name === 'description') description = attrs.content || ''
    if (name === 'twitter:card') twitterCard = attrs.content || ''
    if (name === 'robots') robotsMeta = attrs.content || ''
    if (prop === 'og:title') ogTitle = attrs.content || ''
    if (prop === 'og:image') ogImage = attrs.content || ''
  }

  let canonical = ''
  const linkTags = html.match(/<link\b[^>]*>/gi) || []
  for (const tag of linkTags) {
    const attrs = parseAttrs(tag)
    const rel = (attrs.rel || '').toLowerCase().split(/\s+/)
    if (rel.includes('canonical')) {
      canonical = attrs.href || ''
    }
  }

  return { title, description, canonical, ogTitle, ogImage, twitterCard, robotsMeta }
}

function extractHeadings(html) {
  const clean = html
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ')
  const matches = [...clean.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)]
  const headings = matches.map(m => ({
    level: Number(m[1]),
    text: decodeEntities(m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')),
  }))
  const h1Count = headings.filter(h => h.level === 1).length
  const skips = []
  for (let i = 1; i < headings.length; i++) {
    const prev = headings[i - 1].level
    const curr = headings[i].level
    if (curr > prev + 1) {
      skips.push(`h${prev} -> h${curr} ("${headings[i].text.slice(0, 40)}")`)
    }
  }
  return { h1Count, headings, skips }
}

function extractImagesWithoutAlt(html) {
  const imgs = html.match(/<img\b[^>]*>/gi) || []
  const missing = []
  for (const tag of imgs) {
    const hasAlt = /\balt\s*=/i.test(tag)
    if (!hasAlt) {
      const attrs = parseAttrs(tag)
      missing.push(attrs.src || tag.slice(0, 60))
    }
  }
  return missing
}

function countMainWords(html) {
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)
  const bodyMatch = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)
  const region = mainMatch ? mainMatch[1] : bodyMatch ? bodyMatch[1] : html
  const text = decodeEntities(
    region
      .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
      .replace(/<noscript\b[\s\S]*?<\/noscript>/gi, ' ')
      .replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
  )
  if (!text) return 0
  return text.split(/\s+/).filter(Boolean).length
}

function validateJsonLd(html) {
  const blocks = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
  const types = []
  const errors = []

  const checkNode = (node) => {
    if (!node || typeof node !== 'object') return
    if (Array.isArray(node)) {
      node.forEach(checkNode)
      return
    }
    if (node['@graph'] && Array.isArray(node['@graph'])) {
      node['@graph'].forEach(checkNode)
    }
    const rawType = node['@type']
    const nodeTypes = Array.isArray(rawType) ? rawType : rawType ? [rawType] : []
    for (const t of nodeTypes) {
      types.push(t)
      if (t === 'Article' || t === 'BlogPosting') {
        for (const f of ['headline', 'datePublished', 'dateModified', 'author', 'image']) {
          if (!node[f]) errors.push(`${t} missing ${f}`)
        }
      } else if (t === 'BreadcrumbList') {
        const items = node.itemListElement
        if (!Array.isArray(items) || items.length === 0) {
          errors.push('BreadcrumbList missing itemListElement')
        } else {
          items.forEach((item, idx) => {
            if (item.position !== idx + 1) {
              errors.push(`BreadcrumbList item ${idx} position=${item.position}, expected ${idx + 1}`)
            }
            if (idx < items.length - 1 && !item.item) {
              errors.push(`BreadcrumbList item ${idx + 1} missing item URL`)
            }
          })
        }
      } else if (t === 'FAQPage') {
        if (!Array.isArray(node.mainEntity) || node.mainEntity.length === 0) {
          errors.push('FAQPage missing non-empty mainEntity')
        }
      } else if (t === 'WebApplication') {
        for (const f of ['name', 'offers', 'applicationCategory']) {
          if (!node[f]) errors.push(`WebApplication missing ${f}`)
        }
      }
    }
  }

  for (const m of blocks) {
    try {
      const parsed = JSON.parse(m[1])
      checkNode(parsed)
    } catch (err) {
      errors.push(`Invalid JSON-LD: ${err.message}`)
    }
  }

  return { count: blocks.length, types, errors }
}

function extractInternalLinks(html, pageUrl) {
  const links = new Set()
  const anchors = html.match(/<a\b[^>]*>/gi) || []
  for (const tag of anchors) {
    const attrs = parseAttrs(tag)
    const href = attrs.href
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) {
      continue
    }
    try {
      const resolved = new URL(href, pageUrl)
      if (resolved.origin !== new URL(BASE).origin && resolved.origin !== PROD_ORIGIN) {
        continue
      }
      const p = resolved.pathname
      if (p.startsWith('/api/') || p === '/api' || p.startsWith('/admin/') || p === '/admin' || p.startsWith('/_next/')) {
        continue
      }
      links.add(BASE + p + (p === '/share-card' ? resolved.search : ''))
    } catch {
      // ignore invalid URLs
    }
  }
  return [...links]
}

function isAssetPath(p) {
  return /\.(pdf|png|jpe?g|gif|svg|webp|ico|csv|txt|xml|json|woff2?|css|js)$/i.test(p)
}

function isToolOrBlogPath(p) {
  return (
    p.startsWith('/blog/') ||
    p.startsWith('/tools/') ||
    p.startsWith('/printables/') ||
    p === '/budget-calculator' ||
    p === '/free-budget-template' ||
    p === '/free-budget-spreadsheet' ||
    p === '/monthly-budget-worksheet'
  )
}

async function run() {
  const redirectsPath = path.join(process.cwd(), 'lib', 'redirects.json')
  let configuredRedirects = []
  if (fs.existsSync(redirectsPath)) {
    configuredRedirects = JSON.parse(fs.readFileSync(redirectsPath, 'utf8'))
  }
  const redirectSourcePaths = new Set(configuredRedirects.map(r => normalizePath(r.source)))

  // 1. Fetch sitemap.xml
  const sitemapRes = await fetchWithTimeout(`${BASE}/sitemap.xml`, { redirect: 'manual' })
  if (sitemapRes.status !== 200) {
    console.error(`Failed to fetch ${BASE}/sitemap.xml: ${sitemapRes.status}`)
    process.exit(1)
  }
  const sitemapXml = await sitemapRes.text()
  const sitemapUrls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim())
  const sitemapPaths = new Set(sitemapUrls.map(u => normalizePath(u)))

  const sitemapRedirectConflicts = [...sitemapPaths].filter(p => redirectSourcePaths.has(p))

  // 2. Crawl queue with bounded concurrency
  const pending = new Set(['/', ...sitemapPaths].map(p => BASE + (p === '/' ? '' : p)))
  const queued = new Set([...pending].map(normalizePath))
  const visited = new Map() // path -> result
  const brokenLinks = [] // { from, to, status }
  const ogImagesToCheck = new Map() // ogUrl -> Set(pages)
  const linkGraph = new Map() // targetPath -> Set(sourcePaths)

  while (pending.size > 0) {
    const batch = [...pending]
    pending.clear()
    await mapConcurrent(batch, 6, async (url) => {
      const p = normalizePath(url)
      if (visited.has(p)) return

      let res
      try {
        res = await fetchWithTimeout(url, { redirect: 'manual' })
      } catch (err) {
        visited.set(p, { path: p, status: 0, error: err.message, inSitemap: sitemapPaths.has(p) })
        return
      }

      const status = res.status
      const location = res.headers.get('location') || ''
      const contentType = res.headers.get('content-type') || ''

      if (status >= 300 && status < 400) {
        visited.set(p, { path: p, status, location, inSitemap: sitemapPaths.has(p), isRedirect: true })
        return
      }

      if (status >= 400) {
        visited.set(p, { path: p, status, inSitemap: sitemapPaths.has(p) })
        return
      }

      if (!contentType.includes('text/html') || isAssetPath(p)) {
        visited.set(p, { path: p, status, contentType, inSitemap: sitemapPaths.has(p), isAsset: true })
        return
      }

      const html = await res.text()
      const meta = extractMeta(html)
      const { h1Count, skips } = extractHeadings(html)
      const missingAlt = extractImagesWithoutAlt(html)
      const wordCount = countMainWords(html)
      const jsonLd = validateJsonLd(html)
      const links = extractInternalLinks(html, url)

      for (const target of links) {
        const tp = normalizePath(target)
        if (!linkGraph.has(tp)) linkGraph.set(tp, new Set())
        linkGraph.get(tp).add(p)
        if (!queued.has(tp)) {
          queued.add(tp)
          pending.add(BASE + (tp === '/' ? '' : tp))
        }
      }

      if (meta.ogImage) {
        const ogTarget = rewriteToBase(meta.ogImage)
        if (!ogImagesToCheck.has(ogTarget)) ogImagesToCheck.set(ogTarget, new Set())
        ogImagesToCheck.get(ogTarget).add(p)
      }

      visited.set(p, {
        path: p,
        status,
        inSitemap: sitemapPaths.has(p),
        ...meta,
        h1Count,
        headingSkips: skips,
        missingAlt,
        wordCount,
        jsonLd,
      })
    })
  }

  // Record broken links
  for (const [targetPath, sources] of linkGraph.entries()) {
    const info = visited.get(targetPath)
    if (info && info.status >= 400) {
      for (const from of sources) {
        brokenLinks.push({ from, to: targetPath, status: info.status })
      }
    } else if (info && info.status === 0) {
      for (const from of sources) {
        brokenLinks.push({ from, to: targetPath, status: 'ERR' })
      }
    }
  }

  // 3. Check redirect sources
  const redirectResults = await mapConcurrent(configuredRedirects, 6, async (r) => {
    const srcPath = normalizePath(r.source)
    const res = await fetchWithTimeout(`${BASE}${srcPath}`, { redirect: 'manual' })
    const loc = res.headers.get('location') || ''
    const locPath = normalizePath(loc)
    const expectedPath = normalizePath(r.destination)
    const ok = res.status === 301 && locPath === expectedPath
    return {
      source: r.source,
      destination: r.destination,
      status: res.status,
      location: loc,
      ok,
    }
  })

  // 4. Check OG images
  const badOgImages = []
  await mapConcurrent([...ogImagesToCheck.entries()], 6, async ([ogUrl, pages]) => {
    try {
      const res = await fetchWithTimeout(ogUrl, { redirect: 'manual' })
      const ct = res.headers.get('content-type') || ''
      if (res.status !== 200 || !ct.startsWith('image/')) {
        badOgImages.push({ ogUrl, status: res.status, contentType: ct, pages: [...pages] })
      }
    } catch (err) {
      badOgImages.push({ ogUrl, status: 'ERR', contentType: err.message, pages: [...pages] })
    }
  })

  // 5. Analyze HTML pages
  const pages = [...visited.values()].filter(r => r.status === 200 && !r.isAsset)
  const titleMap = new Map()
  const descMap = new Map()
  const missingCanonical = []
  const wrongCanonical = []
  const missingOg = []
  const h1Problems = []
  const headingSkipPages = []
  const missingAltPages = []
  const thinPages = []
  const jsonLdErrors = []
  const sitemapIssues = []

  for (const entry of visited.values()) {
    if (entry.inSitemap && (entry.status !== 200 || entry.isRedirect)) {
      sitemapIssues.push(`${entry.path}: status ${entry.status}${entry.location ? ` -> ${entry.location}` : ''}`)
    }
  }

  for (const page of pages) {
    if (page.title) {
      if (!titleMap.has(page.title)) titleMap.set(page.title, [])
      titleMap.get(page.title).push(page.path)
    } else {
      titleMap.set('(empty)', [...(titleMap.get('(empty)') || []), page.path])
    }

    if (page.description) {
      if (!descMap.has(page.description)) descMap.set(page.description, [])
      descMap.get(page.description).push(page.path)
    } else {
      descMap.set('(empty)', [...(descMap.get('(empty)') || []), page.path])
    }

    if (!page.canonical) {
      missingCanonical.push(page.path)
    } else {
      const canonPath = normalizePath(page.canonical)
      if (canonPath !== page.path) {
        wrongCanonical.push(`${page.path} -> ${page.canonical}`)
      }
    }

    const ogMissingFields = []
    if (!page.ogTitle) ogMissingFields.push('og:title')
    if (!page.ogImage) ogMissingFields.push('og:image')
    if (!page.twitterCard) ogMissingFields.push('twitter:card')
    if (ogMissingFields.length) {
      missingOg.push(`${page.path}: missing ${ogMissingFields.join(', ')}`)
    }

    if (page.h1Count !== 1) {
      h1Problems.push(`${page.path}: ${page.h1Count} h1 tags`)
    }

    if (page.headingSkips.length) {
      headingSkipPages.push(`${page.path}: ${page.headingSkips.join('; ')}`)
    }

    if (page.missingAlt.length) {
      missingAltPages.push(`${page.path}: ${page.missingAlt.length} img(s) missing alt`)
    }

    if (isToolOrBlogPath(page.path) && page.wordCount < 300) {
      thinPages.push(`${page.path}: ${page.wordCount} words`)
    }

    if (page.jsonLd.errors.length) {
      jsonLdErrors.push(`${page.path}: ${page.jsonLd.errors.join('; ')}`)
    }
  }

  const duplicateTitles = [...titleMap.entries()].filter(([, list]) => list.length > 1)
  const duplicateDescs = [...descMap.entries()].filter(([, list]) => list.length > 1)
  const failedRedirects = redirectResults.filter(r => !r.ok)

  // 6. Format Markdown report
  const lines = []
  lines.push(`# Site Crawl Report (${BASE})`)
  lines.push('')
  lines.push(`- **Sitemap URLs:** ${sitemapUrls.length}`)
  lines.push(`- **Crawled URLs:** ${visited.size} (${pages.length} HTML 200 pages)`)
  lines.push(`- **Configured redirects checked:** ${redirectResults.length}`)
  lines.push('')

  const section = (heading, items) => {
    lines.push(`## ${heading} (${items.length})`)
    if (items.length === 0) {
      lines.push('- None')
    } else {
      for (const item of items) lines.push(`- ${item}`)
    }
    lines.push('')
  }

  section('Broken internal links (>=400)', brokenLinks.map(b => `\`${b.from}\` -> \`${b.to}\` (${b.status})`))
  section('Sitemap non-200 or redirect URLs', sitemapIssues)
  section('Sitemap entries that are redirect sources', sitemapRedirectConflicts)
  section('Failed 301 redirects', failedRedirects.map(r => `\`${r.source}\` -> status ${r.status}, location \`${r.location}\`, expected \`${r.destination}\``))
  section('Duplicate or empty titles', duplicateTitles.map(([t, list]) => `"${t}" -> ${list.join(', ')}`))
  section('Duplicate or empty descriptions', duplicateDescs.map(([d, list]) => `"${d.slice(0, 80)}" -> ${list.join(', ')}`))
  section('Missing canonical', missingCanonical)
  section('Canonical pointing at another page', wrongCanonical)
  section('Missing Open Graph / Twitter tags', missingOg)
  section('Bad og:image responses', badOgImages.map(o => `\`${o.ogUrl}\` (${o.status}, ${o.contentType}) on ${o.pages.join(', ')}`))
  section('H1 count != 1', h1Problems)
  section('Heading-level skips', headingSkipPages)
  section('Images missing alt attribute', missingAltPages)
  section('Thin tool/blog pages (<300 words)', thinPages)
  section('JSON-LD validation errors', jsonLdErrors)

  lines.push('## Page Inventory')
  lines.push('')
  lines.push('| Path | Status | Words | H1 | JSON-LD Types | Title |')
  lines.push('| --- | --- | --- | --- | --- | --- |')
  for (const p of [...pages].sort((a, b) => a.path.localeCompare(b.path))) {
    const safeTitle = (p.title || '').replace(/\|/g, '\\|')
    const types = p.jsonLd.types.join(', ') || '-'
    lines.push(`| \`${p.path}\` | ${p.status} | ${p.wordCount} | ${p.h1Count} | ${types} | ${safeTitle} |`)
  }
  lines.push('')

  const report = lines.join('\n')
  if (outFile) {
    fs.mkdirSync(path.dirname(path.resolve(outFile)), { recursive: true })
    fs.writeFileSync(outFile, report, 'utf8')
  }
  console.log(report)

  const errorCount =
    brokenLinks.length +
    sitemapIssues.length +
    sitemapRedirectConflicts.length +
    failedRedirects.length +
    duplicateTitles.length +
    duplicateDescs.length +
    missingCanonical.length +
    wrongCanonical.length +
    missingOg.length +
    badOgImages.length +
    h1Problems.length +
    headingSkipPages.length +
    missingAltPages.length +
    jsonLdErrors.length

  if (strict && errorCount > 0) {
    console.error(`\nStrict check failed with ${errorCount} issue group(s).`)
    process.exit(1)
  }
}

run().catch(err => {
  console.error(err)
  process.exit(1)
})
