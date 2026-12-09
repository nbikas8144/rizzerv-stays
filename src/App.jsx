import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { homeDescription, homeTitle } from './data/websiteData'
import { MainLayout } from './layouts/MainLayout'
import { Amenities } from './pages/Amenities'
import { Contact } from './pages/Contact'
import { Gallery } from './pages/Gallery'
import { Home } from './pages/Home'
import { OurStory } from './pages/OurStory'
import { Policy } from './pages/Policy'
import { Rooms } from './pages/Rooms'

const metadata = {
  '/rooms': ['Affordable AC, Non-AC & Family Rooms in Bhubaneswar', 'Explore Classic, Deluxe and Family hotel rooms in Bhubaneswar. Compare hourly and full-day tariffs, free Wi-Fi and same-day food coupons. Enquire directly on WhatsApp.'],
  '/about': ['Our Story — Comfortable Stays in Bhubaneswar', 'Meet Rizzerv Stays, a welcoming hotel in Bhubaneswar, Odisha. Thoughtful rooms and friendly hospitality for family stays and business travellers.'],
  '/services': ['Hotel Amenities — Free Wi-Fi, AC Rooms & Room Service', 'Enjoy free Wi-Fi, room service, attached bathrooms, housekeeping and AC room options at Rizzerv Stays in Bhubaneswar, Odisha.'],
  '/gallery': ['Hotel Photo Gallery — Rooms & Interiors', 'Explore genuine Rizzerv Stays photos of hotel rooms, reception, lounge and exterior in Bhubaneswar. Take a closer look before your stay.'],
  '/contact': ['Contact & Directions — Hotel Near SUM Hospital Road', 'Contact Rizzerv Stays in Nuagaon, Bhubaneswar near SUM Hospital Road. Call or WhatsApp +91 9861909054 for hotel room booking enquiries and directions.'],
  '/privacy': ['Privacy Policy', 'How Rizzerv Stays handles your room booking enquiry details, sound preferences and third-party WhatsApp and Maps services.'],
  '/terms': ['Booking Terms & Conditions', 'Read Rizzerv Stays booking enquiry terms, selected room tariffs, food coupon conditions and the hotel confirmation process.'],
  '/cancellation': ['Cancellation & Booking Changes', 'Contact the Rizzerv Stays team for cancellation, date changes and the refund terms that apply to your hotel reservation.'],
}

function PageMetadata() {
  const { pathname } = useLocation()
  useEffect(() => {
    const path = pathname.replace(/\/$/, '') || '/'
    const [title, description] = metadata[path] ?? ['Page unavailable', homeDescription]
    document.title = path === '/' ? homeTitle : title + ' | Rizzerv Stays'
    document.querySelector('meta[name="description"]').content = description
    document.querySelector('meta[property="og:title"]').content = document.title
    document.querySelector('meta[property="og:description"]').content = description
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
