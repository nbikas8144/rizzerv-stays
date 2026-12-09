import { Outlet } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { ScrollToTop } from '../components/ScrollToTop'
import { WhatsAppButton } from '../components/WhatsAppButton'

export function MainLayout() {
  return <>
    <a href="#main-content" className="skip-link">Skip to content</a>
    <ScrollToTop />
    <Navbar />
    <main id="main-content"><Outlet /></main>
    <Footer />
    <WhatsAppButton />
  </>
}
