import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'

const args = process.argv.slice(2).filter(a => !a.startsWith('--'))
const label = args[0] || 'run'
const BASE = (process.env.BASE || 'http://localhost:3100').replace(/\/$/, '')

const routes = [
  '/',
  '/tools',
  '/tools/gpa-calculator',
  '/tools/student-loan-payoff',
  '/budget-calculator',
  '/printables/budget-starter-bundle',
  '/free-budget-template',
  '/blog',
  '/blog/how-to-make-a-monthly-budget',
  '/blog/30-day-money-saving-challenge',
]

const outDir = path.join(process.cwd(), '.lighthouse', label)
fs.mkdirSync(outDir, { recursive: true })

const chromeDefault = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const env = { ...process.env }
if (!env.CHROME_PATH && fs.existsSync(chromeDefault)) {
  env.CHROME_PATH = chromeDefault
}

function slugName(route) {
  return route === '/' ? 'home' : route.replace(/^\//, '').replace(/\//g, '__')
}

function score(val) {
  return typeof val === 'number' ? Math.round(val * 100) : '-'
}

function runOne(route, mode) {
  const file = path.join(outDir, `${slugName(route)}.${mode}.json`)
  const url = `${BASE}${route}`
  const presetFlag = mode === 'desktop' ? ' --preset=desktop' : ''
  const cmd = `npx --yes lighthouse@12 "${url}" --quiet --output=json --output-path="${file}" --chrome-flags="--headless=new --no-sandbox" --only-categories=performance,accessibility,best-practices,seo${presetFlag}`

  const res = spawnSync(cmd, { shell: true, env, stdio: 'pipe', encoding: 'utf8' })
  if (!fs.existsSync(file)) {
    throw new Error(`Lighthouse failed for ${url} (${mode}): ${res.stderr || res.stdout || res.error?.message}`)
  }

  const raw = JSON.parse(fs.readFileSync(file, 'utf8'))
  const cats = raw.categories || {}
  const audits = raw.audits || {}

  const lcpMs = audits['largest-contentful-paint']?.numericValue
  const clsVal = audits['cumulative-layout-shift']?.numericValue
  const tbtMs = audits['total-blocking-time']?.numericValue
  const totalBytes = audits['total-byte-weight']?.numericValue
  const unusedJsBytes = audits['unused-javascript']?.details?.overallSavingsBytes

  return {
    route,
    mode,
    perf: score(cats.performance?.score),
    a11y: score(cats.accessibility?.score),
    bp: score(cats['best-practices']?.score),
    seo: score(cats.seo?.score),
    lcp: typeof lcpMs === 'number' ? (lcpMs / 1000).toFixed(2) + 's' : '-',
    cls: typeof clsVal === 'number' ? clsVal.toFixed(3) : '-',
    tbt: typeof tbtMs === 'number' ? Math.round(tbtMs) + 'ms' : '-',
    inp: 'field only (lab proxy: TBT)',
    weight: typeof totalBytes === 'number' ? Math.round(totalBytes / 1024) + ' KB' : '-',
    unusedJsKb: typeof unusedJsBytes === 'number' ? Math.round(unusedJsBytes / 1024) : 0,
  }
}

const results = { mobile: [], desktop: [] }

for (const mode of ['mobile', 'desktop']) {
  for (const route of routes) {
    process.stderr.write(`Running Lighthouse (${mode}): ${route} ... `)
    try {
      const row = runOne(route, mode)
      results[mode].push(row)
      process.stderr.write(`Perf ${row.perf}, A11y ${row.a11y}, BP ${row.bp}, SEO ${row.seo}\n`)
    } catch (err) {
      process.stderr.write(`ERR: ${err.message}\n`)
      results[mode].push({
        route,
        mode,
        perf: 'ERR',
        a11y: 'ERR',
        bp: 'ERR',
        seo: 'ERR',
        lcp: '-',
        cls: '-',
        tbt: '-',
        inp: 'field only (lab proxy: TBT)',
        weight: '-',
        unusedJsKb: 0,
      })
    }
  }
}

const md = []
md.push(`# Lighthouse Report (${label})`)
md.push('')
md.push('> Note: Lab Lighthouse cannot measure INP directly; TBT (Total Blocking Time) is the lab proxy for responsiveness, and INP is marked as field-only.')
md.push('')

for (const mode of ['mobile', 'desktop']) {
  md.push(`## ${mode === 'mobile' ? 'Mobile' : 'Desktop'}`)
  md.push('')
  md.push('| Route | Perf | A11y | BP | SEO | LCP | CLS | TBT | INP | Weight | Unused JS |')
  md.push('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |')
  for (const r of results[mode]) {
    md.push(`| \`${r.route}\` | ${r.perf} | ${r.a11y} | ${r.bp} | ${r.seo} | ${r.lcp} | ${r.cls} | ${r.tbt} | ${r.inp} | ${r.weight} | ${r.unusedJsKb} KB |`)
  }
  md.push('')
}

const report = md.join('\n')
fs.writeFileSync(path.join(outDir, 'summary.md'), report, 'utf8')
console.log(report)
