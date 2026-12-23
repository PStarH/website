import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(fileURLToPath(new URL('..', import.meta.url)))
const blogRoot = join(root, 'public', 'blog')
const appSource = readFileSync(join(root, 'src', 'site', 'app.js'), 'utf8')
const failures = []
const warnings = []
const REQUIRED = ['post.md', 'index.html', 'FACT_CHECK.md', 'sources.md']
const OPTIONAL = new Set(['post.en.md'])
const forbidden = [
  { label: 'local user path', pattern: /\/Users\// },
  { label: 'external volume path', pattern: /\/Volumes\// },
  { label: 'file URL', pattern: /file:\/\/\// },
  { label: 'OpenAI-style key', pattern: /\bsk-[A-Za-z0-9]{20,}\b/ },
  { label: 'GitHub token', pattern: /\bghp_[A-Za-z0-9]{20,}\b/ },
  { label: 'private key block', pattern: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { label: 'blocked review marker', pattern: /BLOCKED_PENDING_MANUAL_REVIEW/ }
]
const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;')

function check(label, ok, detail) {
  if (!ok) failures.push(`${label}: ${detail}`)
}

const slugs = readdirSync(blogRoot, { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
  .sort()

for (const slug of slugs) {
  const dir = join(blogRoot, slug)
  const files = readdirSync(dir).filter((f) => f !== '.DS_Store')
  for (const f of REQUIRED) {
    check(`${slug}/${f}`, existsSync(join(dir, f)), `missing required file ${f}`)
  }
  for (const f of files) {
    if (!REQUIRED.includes(f) && !OPTIONAL.has(f)) warnings.push(`extra file ${slug}/${f}`)
  }
  const post = readFileSync(join(dir, 'post.md'), 'utf8')
  const enPath = join(dir, 'post.en.md')
  const en = existsSync(enPath) ? readFileSync(enPath, 'utf8') : ''
  const index = readFileSync(join(dir, 'index.html'), 'utf8')
  const fact = readFileSync(join(dir, 'FACT_CHECK.md'), 'utf8')
  const sources = readFileSync(join(dir, 'sources.md'), 'utf8')
  const h1 = post.split('\n').find((l) => l.startsWith('# '))
  const enH1 = en ? en.split('\n').find((l) => l.startsWith('# ')) : null
  check(`${slug}/post.md h1`, !!h1 && h1.length > 5, 'post.md must start with "# <title>"')
  if (en) {
    check(`${slug}/post.en.md h1`, !!enH1 && enH1.length > 5, 'post.en.md must start with "# <title>"')
    check(`${slug}/index.html bilingual`, index.includes('<article lang="zh-CN"') && index.includes('<article lang="en"') && index.includes('lang-switch'), 'bilingual post must render both articles and a language switch')
    if (enH1) check(`${slug}/index.html en h1`, index.includes(`<h1>${escapeHtml(enH1.slice(2).trim())}</h1>`), 'English h1 does not match post.en.md')
  }
  check(`${slug}/FACT_CHECK.md header`, fact.trimStart().startsWith('# FACT_CHECK'), 'must start with "# FACT_CHECK"')
  check(`${slug}/sources.md header`, sources.trimStart().startsWith('# Sources'), 'must start with "# Sources"')
  if (h1) {
    const title = h1.slice(2).trim()
    check(`${slug}/index.html title`, index.includes(`<title>${escapeHtml(title)}`) && index.includes('</title>'), 'title does not start with post.md H1')
    check(`${slug}/index.html h1`, index.includes(`<h1>${escapeHtml(title)}</h1>`), 'h1 does not match post.md H1')
  }
  check(`${slug}/index.html meta`, index.includes('<meta name="description"'), 'missing meta description')
  check(`${slug}/index.html main`, index.includes('<main>') && index.includes('</main>'), 'missing <main>')
  for (const file of [post, en, index, fact, sources]) {
    for (const rule of forbidden) {
      if (rule.pattern.test(file)) failures.push(`${slug}: ${rule.label}`)
    }
  }
  check(`${slug}/registered`, appSource.includes(`url: "/blog/${slug}/index.html"`), 'missing SCRAPBOOK_ITEMS entry')
}

const registered = [...appSource.matchAll(/url:\s*"\/blog\/([^/]+)\/index\.html"/g)].map((m) => m[1])
for (const slug of registered) {
  check(`registration ${slug}`, slugs.includes(slug), `registered slug has no directory: ${slug}`)
}

const report = { slugs, count: slugs.length, registered: registered.length, failures, warnings }
console.log(JSON.stringify(report, null, 2))
if (failures.length > 0) process.exit(1)
