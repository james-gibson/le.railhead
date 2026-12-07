#!/usr/bin/env node
/**
 * Rendered heading + attribution guard.
 *
 * PlopUI's Lettering paints each character into its own span and keeps a
 * visually hidden copy for the accessibility tree. That is the right DOM
 * contract: the visible letters are aria-hidden, the text is in Lettering_vh.
 * A naive text extractor that ignores aria-hidden sees the letters as well and
 * can join words; a screen reader does not.
 *
 * This guard checks the contract, not the extractor's bugs: every lettered
 * heading must keep a non-empty Lettering_vh, keep the decorative stream
 * aria-hidden, and retain the upstream provenance the record cites.
 *
 *   node scripts/check-rendered-headings.mjs dist
 *   node scripts/check-rendered-headings.mjs --self-test
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join, relative } from 'node:path'

const text = (html) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()

function auditHtml(html, file) {
  const findings = []
  const hit = (detail) => findings.push({ file, detail })

  for (const match of html.matchAll(/<h([1-3])\b[^>]*>([\s\S]*?)<\/h\1>/gi)) {
    const inner = match[2]
    if (!inner.includes('Lettering_root')) continue

    const hidden = /<span[^>]*class="[^"]*Lettering_vh[^"]*"[^>]*>([\s\S]*?)<\/span>/i.exec(inner)
    if (!hidden) {
      hit('lettered heading has no Lettering_vh text')
      continue
    }
    const canonical = text(hidden[1])
    if (!canonical) hit('lettered heading has empty Lettering_vh text')
    if (!/<[^>]*aria-hidden="true"[^>]*>/.test(inner)) {
      hit(`lettered heading "${canonical}" has no aria-hidden decorative stream`)
    }
    if (/Agapispublished|Theforkbudgetisafile|Pages0|Sections0/i.test(canonical)) {
      hit(`lettered heading is not word-separated: "${canonical}"`)
    }
  }

  return findings
}

const args = process.argv.slice(2)
if (args.includes('--self-test')) {
  const fixture = `
    <h2><span class="Lettering_root"><span aria-hidden="true"><span>Agapispublished</span></span></span></h2>
  `
  const findings = auditHtml(fixture, 'fixture.html')
  if (!findings.length) {
    console.error('rendered-headings: self-test did not fail a broken heading')
    process.exit(1)
  }
  console.log(`rendered-headings: self-test caught ${findings.length} finding(s)`)
  process.exit(0)
}

const root = args.find((arg) => !arg.startsWith('--')) ?? 'dist'
if (!existsSync(root)) {
  console.error(`rendered-headings: ${root} does not exist — build first`)
  process.exit(2)
}

const files = []
;(function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) walk(full)
    else if (extname(full) === '.html') files.push(full)
  }
})(root)

const findings = []
let allText = ''
for (const file of files) {
  const html = readFileSync(file, 'utf8')
  allText += ` ${text(html)}`
  findings.push(...auditHtml(html, relative(root, file)))
}

if (!allText.includes('rachittshah/railhead')) {
  findings.push({ file: 'all pages', detail: 'upstream attribution is absent' })
}
if (!allText.includes('6158e15')) {
  findings.push({ file: 'all pages', detail: 'pinned upstream commit is absent' })
}
if (!allText.includes('belong upstream')) {
  findings.push({ file: 'all pages', detail: 'the record does not state what belongs upstream' })
}

for (const finding of findings) console.log(`  HEAD ${finding.file}: ${finding.detail}`)
console.log(
  `\nrendered-headings: ${files.length} page(s), ${findings.length} finding(s)`,
)
process.exit(findings.length ? 1 : 0)
