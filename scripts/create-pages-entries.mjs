import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'
import { getPageSeo, getPageStructuredData, getSeoMetaTags } from '../src/data/seo.js'
import { footerLinks, navigation } from '../src/data/websiteData.js'

const dist = new URL('../dist/', import.meta.url)
const index = new URL('index.html', dist)
const template = await readFile(index, 'utf8')
const routes = new Set([...navigation, ...footerLinks].map(([, path]) => path))
const seoSection = /<!-- page-seo -->[\s\S]*?<!-- \/page-seo -->/
const bodySection = /<!-- page-body -->[\s\S]*?<!-- \/page-body -->/

if (!seoSection.test(template) || !bodySection.test(template)) {
  throw new Error('The built index is missing its page rendering markers.')
}

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }
const escapeHtml = (value) => value.replace(/[&<>"]/g, (character) => entities[character])
const preloads = /^(?:<link rel="preload"[^>]*\/>)+/

function pageHead(pathname, resourceHints) {
  const seo = getPageSeo(pathname)
  const schema = getPageStructuredData(pathname)
  return [
    '<!-- page-seo -->',
    resourceHints,
    `<title>${escapeHtml(seo.title)}</title>`,
    ...getSeoMetaTags(seo).filter(([, , content]) => content !== null)
      .map(([attribute, name, content]) => `<meta ${attribute}="${name}" content="${escapeHtml(content)}" />`),
    ...(seo.canonical ? [`<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`] : []),
    ...(schema ? [`<script type="application/ld+json" data-page-schema>${schema}</script>`] : []),
    '<!-- /page-seo -->',
  ].join('\n    ')
}

const vite = await createServer({
  configFile: false,
  mode: 'production',
  appType: 'custom',
  esbuild: { jsx: 'automatic' },
  optimizeDeps: { noDiscovery: true },
  // Use React Router's ESM build consistently on local and GitHub runners.
  ssr: {
    noExternal: ['react-router-dom', 'react-router'],
    resolve: { conditions: ['module', 'import', 'production'] },
  },
  server: { middlewareMode: true, hmr: false, watch: null },
})

try {
  const { renderPage } = await vite.ssrLoadModule('/scripts/render-page.jsx')
  function createPage(pathname) {
    const markup = renderPage(pathname)
    const resourceHints = markup.match(preloads)?.[0] ?? ''
    return template
      .replace(seoSection, () => pageHead(pathname, resourceHints))
      .replace(bodySection, () => '<!-- page-body -->' + markup.slice(resourceHints.length) + '<!-- /page-body -->')
  }

  // Directory indexes let GitHub Pages serve the complete page on direct visits.
  for (const pathname of routes) {
    const directory = pathname === '/' ? dist : new URL(pathname.slice(1) + '/', dist)
    await mkdir(directory, { recursive: true })
    await writeFile(new URL('index.html', directory), createPage(pathname))
  }
  await writeFile(new URL('404.html', dist), createPage('/404.html'))
} finally {
  await vite.close()
}

const sitemapUrls = new Set(navigation.map(([, path]) => getPageSeo(path).canonical).filter(Boolean))
const sitemapEntries = [...sitemapUrls].map((url) => `  <url><loc>${escapeHtml(url)}</loc></url>`)
const sitemap = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapEntries, '</urlset>', ''].join('\n')
await writeFile(new URL('sitemap.xml', dist), sitemap)
console.log(`Prerendered ${routes.size} pages and wrote sitemap.xml.`)
