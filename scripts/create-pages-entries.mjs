import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'
import { getPageSeo, hotelSchema, siteUrl, socialImage, websiteSchema } from '../src/data/seo.js'
import { footerLinks, hotel, navigation } from '../src/data/websiteData.js'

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
const schemaTag = (schema) => '<script type="application/ld+json">' + JSON.stringify(schema).replace(/</g, '\\u003c') + '</script>'

function pageHead(pathname) {
  const seo = getPageSeo(pathname)
  const title = escapeHtml(seo.title)
  const description = escapeHtml(seo.description)
  const canonical = escapeHtml(seo.canonical ?? '')
  return [
    '<!-- page-seo -->',
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${canonical ? 'index,follow' : 'noindex,follow'}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:site_name" content="${escapeHtml(hotel.name)}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${socialImage}" />`,
    ...(canonical ? [`<link rel="canonical" href="${canonical}" />`] : []),
    ...(pathname === '/' ? [schemaTag(websiteSchema), schemaTag(hotelSchema)] : []),
    ...(pathname === '/contact' ? [schemaTag(hotelSchema)] : []),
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
    return template
      .replace(seoSection, () => pageHead(pathname))
      .replace(bodySection, () => '<!-- page-body -->' + renderPage(pathname) + '<!-- /page-body -->')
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

const sitemapEntries = navigation.map(([, path]) => `  <url><loc>${escapeHtml(getPageSeo(path).canonical)}</loc></url>`)
const sitemap = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapEntries, '</urlset>', ''].join('\n')
await writeFile(new URL('sitemap.xml', dist), sitemap)
await writeFile(new URL('robots.txt', dist), 'User-agent: *\nAllow: /\nSitemap: ' + siteUrl + '/sitemap.xml\n')
console.log(`Prerendered ${routes.size} pages and wrote sitemap.xml and robots.txt.`)
