import { copyFile, mkdir } from 'node:fs/promises'
import { footerLinks, navigation } from '../src/data/websiteData.js'

const dist = new URL('../dist/', import.meta.url)
const index = new URL('index.html', dist)
const routes = new Set([...navigation, ...footerLinks].map(([, path]) => path))
routes.delete('/')

// GitHub Pages serves directory indexes for direct visits to client-side routes.
await Promise.all([...routes].map(async (path) => {
  const directory = new URL(path.slice(1) + '/', dist)
  await mkdir(directory, { recursive: true })
  await copyFile(index, new URL('index.html', directory))
}))
await copyFile(index, new URL('404.html', dist))
