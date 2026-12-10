import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { getPageSeo, getPageStructuredData, getSeoMetaTags } from './data/seo'
import { MainLayout } from './layouts/MainLayout'
import { Amenities } from './pages/Amenities'
import { Contact } from './pages/Contact'
import { Gallery } from './pages/Gallery'
import { Home } from './pages/Home'
import { OurStory } from './pages/OurStory'
import { Policy } from './pages/Policy'
import { Rooms } from './pages/Rooms'

function PageMetadata() {
  const { pathname } = useLocation()
  useEffect(() => {
    const seo = getPageSeo(pathname)
    document.title = seo.title
    for (const [attribute, name, content] of getSeoMetaTags(seo)) {
      const existing = document.head.querySelector(`meta[${attribute}="${name}"]`)
      if (content === null) {
        existing?.remove()
        continue
      }
      const meta = existing ?? document.createElement('meta')
      meta.setAttribute(attribute, name)
      meta.content = content
      if (!existing) document.head.append(meta)
    }

    const existingLink = document.querySelector('link[rel="canonical"]')
    if (seo.canonical) {
      const link = existingLink ?? document.createElement('link')
      link.rel = 'canonical'
      link.href = seo.canonical
      if (!existingLink) document.head.append(link)
    } else {
      existingLink?.remove()
    }

    const schema = getPageStructuredData(pathname)
    const existingSchema = document.head.querySelector('script[data-page-schema]')
    if (schema) {
      const script = existingSchema ?? document.createElement('script')
      script.type = 'application/ld+json'
      script.setAttribute('data-page-schema', '')
      script.textContent = schema
      if (!existingSchema) document.head.append(script)
    } else {
      existingSchema?.remove()
    }
  }, [pathname])
  return null
}

function MissingPage() {
  return <section className="page-header">
    <div className="container-wide">
      <h1 className="page-title">Page unavailable</h1>
      <Link className="button button-gold mt-4" to="/">Return home</Link>
    </div>
  </section>
}

export default function App() {
  return <>
    <PageMetadata />
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/about" element={<OurStory />} />
        <Route path="/services" element={<Amenities />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Policy type="privacy" />} />
        <Route path="/terms" element={<Policy type="terms" />} />
        <Route path="/cancellation" element={<Policy type="cancellation" />} />
        <Route path="*" element={<MissingPage />} />
      </Route>
    </Routes>
  </>
}
