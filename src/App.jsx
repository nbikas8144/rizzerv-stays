import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { getPageSeo } from './data/seo'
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
    const { title, description, canonical } = getPageSeo(pathname)
    document.title = title
    document.querySelector('meta[name="description"]').content = description
    document.querySelector('meta[name="robots"]').content = canonical ? 'index,follow' : 'noindex,follow'
    document.querySelector('meta[property="og:title"]').content = title
    document.querySelector('meta[property="og:description"]').content = description
    document.querySelector('meta[property="og:url"]').content = canonical ?? ''

    const existingLink = document.querySelector('link[rel="canonical"]')
    if (canonical) {
      const link = existingLink ?? document.createElement('link')
      link.rel = 'canonical'
      link.href = canonical
      if (!existingLink) document.head.append(link)
    } else {
      existingLink?.remove()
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
