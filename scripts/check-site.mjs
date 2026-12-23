import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(fileURLToPath(new URL('..', import.meta.url)))
const failures = []
const warnings = []

const TEXT_EXTENSIONS = new Set(['.js', '.mjs', '.vue', '.html', '.css', '.json', '.md', '.txt', '.svg'])

function walk(dir) {
  const out = []
  for (const entry of readdirSync(dir)) {
    if (entry === 'node_modules' || entry === 'dist' || entry === '.git') continue
    const path = join(dir, entry)
    const stat = statSync(path)
    if (stat.isDirectory()) out.push(...walk(path))
    else out.push(path)
  }
  return out
}

function check(label, condition, detail) {
  if (!condition) failures.push(`${label}: ${detail}`)
}

const files = walk(join(root, 'src')).concat([
  join(root, 'index.html'),
  join(root, 'vite.config.js'),
  join(root, 'package.json')
])

const bannedMarketing = ['颠覆性', '革命性', '赋能', '一站式', '引领行业', '极致体验', 'world-class', 'game-changing', 'revolutionary', 'one-stop shop']
const forbiddenContent = ['BLOCKED_PENDING_MANUAL_REVIEW', 'mark scheme', 'exam paper', 'question paper']
const forbiddenPaths = ['/Users/', '/Volumes/', '_sol_2h_outputs', 'file:///']
const secretPatterns = [
  /\bsk-[A-Za-z0-9]{20,}\b/,
  /\bghp_[A-Za-z0-9]{20,}\b/,
  /\bgithub_pat_[A-Za-z0-9_]{20,}\b/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/
]

for (const file of files) {
  const ext = file.slice(file.lastIndexOf('.'))
  if (!TEXT_EXTENSIONS.has(ext)) continue
  const text = readFileSync(file, 'utf8')
  const rel = relative(root, file)

  for (const term of bannedMarketing) {
    if (text.includes(term)) failures.push(`marketing term "${term}" in ${rel}`)
  }
  for (const term of forbiddenContent) {
    if (text.includes(term)) failures.push(`forbidden content "${term}" in ${rel}`)
  }
  for (const term of forbiddenPaths) {
    if (text.includes(term)) failures.push(`absolute/internal path "${term}" in ${rel}`)
  }
  for (const pattern of secretPatterns) {
    if (pattern.test(text)) failures.push(`possible secret ${pattern} in ${rel}`)
  }
}

const workSource = readFileSync(join(root, 'src/data/work.js'), 'utf8')
const routerSource = readFileSync(join(root, 'src/router/router.js'), 'utf8')
const articleSource = readFileSync(join(root, 'src/data/articlesAndPapers.js'), 'utf8')
const archiveSource = readFileSync(join(root, 'src/data/projectArchive.js'), 'utf8')

const slugs = [...workSource.matchAll(/slug:\s*["']([^"']+)["']/g)].map((match) => match[1])
check('work slugs', slugs.length >= 5, `expected at least 5 case studies, found ${slugs.length}`)
for (const slug of slugs) {
  check('route registration', routerSource.includes('work/:slug'), `missing route coverage for ${slug}`)
}

const figureRefs = [...workSource.matchAll(/src:\s*["'](\/work\/figures\/[^"']+)["']/g)].map((match) => match[1])
for (const ref of new Set(figureRefs)) {
  check('figure asset', existsSync(join(root, 'public', ref)), `missing public${ref}`)
}

const internalLinks = [...workSource.matchAll(/url:\s*["'](\/[^"']*)["']/g)].map((match) => match[1])
for (const link of internalLinks) {
  if (link.startsWith('/work/')) {
    const slug = link.replace('/work/', '')
    check('internal work link', slugs.includes(slug), `link ${link} has no matching slug`)
  }
}
check('research card', articleSource.includes('/work/pi-rsi-harness'), 'missing local pi-rsi research card')

const archiveRepoUrls = [...archiveSource.matchAll(/url:\s*["'](https:\/\/github\.com\/PStarH\/[^"']+)["']/g)].map((match) => match[1])
check('archive repository cards', archiveRepoUrls.length >= 30, `expected at least 30 GitHub repository cards, found ${archiveRepoUrls.length}`)
check('archive page component', existsSync(join(root, 'src/components/project/landing/ProjectArchive.vue')), 'missing ProjectArchive.vue')
check('archive route', routerSource.includes('path: "project"'), 'missing project archive route')

const archiveInternalLinks = [...archiveSource.matchAll(/to:\s*["'](\/work\/[^"']+)["']/g)].map((match) => match[1])
for (const link of archiveInternalLinks) {
  const slug = link.replace('/work/', '')
  check('archive internal link', slugs.includes(slug), `link ${link} has no matching slug`)
}

const requiredRoutes = ['work', 'work/:slug', 'path: "project"']
for (const route of requiredRoutes) {
  check('router entry', routerSource.includes(route), `missing route ${route}`)
}

const report = {
  checkedFiles: files.length,
  slugs,
  figures: [...new Set(figureRefs)],
  internalLinks,
  failures,
  warnings
}

console.log(JSON.stringify(report, null, 2))
if (failures.length > 0) process.exit(1)
