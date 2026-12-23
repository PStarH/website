import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(fileURLToPath(new URL('..', import.meta.url)))
const dist = join(root, 'dist')
const failures = []
const warnings = []

const TEXT_EXTENSIONS = new Set(['.html', '.js', '.mjs', '.css', '.json', '.svg', '.txt', '.xml', '.webmanifest'])

function walk(dir) {
  const out = []
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry)
    const stat = statSync(path)
    if (stat.isDirectory()) out.push(...walk(path))
    else out.push(path)
  }
  return out
}

if (!existsSync(dist)) {
  console.error('dist/ does not exist; run the production build first')
  process.exit(1)
}

const files = walk(dist)
const forbidden = [
  { label: 'local user path', pattern: /\/Users\// },
  { label: 'external volume path', pattern: /\/Volumes\// },
  { label: 'internal output dir', pattern: /_sol_2h_outputs/ },
  { label: 'file URL', pattern: /file:\/\/\// },
  { label: 'OpenAI-style key', pattern: /\bsk-[A-Za-z0-9]{20,}\b/ },
  { label: 'GitHub token', pattern: /\bghp_[A-Za-z0-9]{20,}\b/ },
  { label: 'GitHub fine-grained token', pattern: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/ },
  { label: 'AWS access key', pattern: /\bAKIA[0-9A-Z]{16}\b/ },
  { label: 'Slack token', pattern: /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/ },
  { label: 'private key block', pattern: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { label: 'blocked review marker', pattern: /BLOCKED_PENDING_MANUAL_REVIEW/ }
]

let scanned = 0
for (const file of files) {
  const ext = file.slice(file.lastIndexOf('.'))
  if (!TEXT_EXTENSIONS.has(ext)) continue
  scanned += 1
  const text = readFileSync(file, 'utf8')
  const rel = relative(root, file)
  for (const rule of forbidden) {
    if (rule.pattern.test(text)) failures.push(`${rule.label} found in ${rel}`)
  }
  if (/\.env\b/.test(text)) warnings.push(`".env" mention in ${rel}`)
}

const required = [
  'index.html',
  'work/figures'
]
for (const item of required) {
  if (!existsSync(join(dist, item))) failures.push(`missing dist/${item}`)
}

const figureFiles = existsSync(join(dist, 'work/figures'))
  ? readdirSync(join(dist, 'work/figures')).filter((name) => name.endsWith('.svg'))
  : []
if (figureFiles.length < 5) failures.push(`expected at least 5 figure SVGs, found ${figureFiles.length}`)

const jsFiles = files.filter((file) => file.endsWith('.js'))
const bundle = jsFiles.map((file) => readFileSync(file, 'utf8')).join('\n')
const slugs = ['praetor', 'unprompted', 'pi-rsi-harness', 'proofline', 'qbank-gate', 'harness-atlas']
for (const slug of slugs) {
  if (!bundle.includes(slug)) failures.push(`case study slug "${slug}" missing from built JS`)
}

const archiveStrings = ['MSTSearch', 'VisiLens', 'TalkToMe', 'synchopate/llama-modchip', 'Full archive']
for (const value of archiveStrings) {
  if (!bundle.includes(value)) failures.push(`archive content "${value}" missing from built JS`)
}

const indexHtml = readFileSync(join(dist, 'index.html'), 'utf8')
if (!indexHtml.includes('Agent Systems')) failures.push('dist/index.html missing updated title metadata')
if (!indexHtml.includes('og:description')) failures.push('dist/index.html missing og:description')

const blogSlugs = readdirSync(join(root, 'public', 'blog'), { withFileTypes: true })
  .filter((e) => e.isDirectory()).map((e) => e.name).sort()
for (const slug of blogSlugs) {
  if (!existsSync(join(dist, 'blog', slug, 'index.html'))) failures.push(`missing dist/blog/${slug}/index.html`)
  if (!bundle.includes(`/blog/${slug}/index.html`)) failures.push(`blog link "/blog/${slug}/index.html" missing from built JS`)
}

const totalBytes = files.reduce((sum, file) => sum + statSync(file).size, 0)
const largest = files
  .map((file) => ({ file: relative(dist, file), bytes: statSync(file).size }))
  .sort((a, b) => b.bytes - a.bytes)
  .slice(0, 5)

const report = {
  files: files.length,
  scannedTextFiles: scanned,
  totalBytes,
  figures: figureFiles,
  largest,
  warnings,
  failures
}

console.log(JSON.stringify(report, null, 2))
if (failures.length > 0) process.exit(1)
