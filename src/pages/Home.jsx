import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AmenitySection } from '../components/AmenitySection'
import { BookingBar } from '../components/BookingBar'
import { CouponBand } from '../components/CouponBand'
import { GalleryGrid } from '../components/GalleryGrid'
import { Hero } from '../components/Hero'
import { OfferSlider } from '../components/OfferSlider'
import { ReviewBand } from '../components/ReviewBand'
import { RoomGrid } from '../components/RoomGrid'
import { gallery } from '../data/galleryData'
import { rooms } from '../data/roomsData'

export function Home() {
  return <>
    <Hero />
    <BookingBar />
    <section className="section">
      <div className="container-wide intro-grid">
        <div>
          <span className="eyebrow">Welcome to Rizzerv Stays</span>
          <h2>A little luxury.<br />A lot of comfort.</h2>
          <div className="small-line" />
          <p className="section-intro">Whether you’re visiting family, travelling for work or taking a well-deserved break, there’s a room for you here.</p>
          <p className="section-intro mt-3">Our hotel in Nuagaon, Bhubaneswar, is near SUM Hospital Road. Choose from AC, non-AC and family rooms, with fresh linens and a team that makes you feel welcome.</p>
          <Link to="/about" className="button button-text mt-5">Discover our story <ArrowUpRight /></Link>
        </div>
        <div>
          <img className="intro-photo" src={gallery[2].src} loading="lazy" decoding="async"
            alt="Rizzerv Stays room with white bedding and warm wood ceiling accents" />
          <div className="intro-caption"><span>Simple details. Lasting comfort.</span><span>RIZZERV STAYS</span></div>
        </div>
      </div>
    </section>
    <section className="section rooms-band">
      <div className="container-wide">
        <div className="section-heading">
          <div><span className="eyebrow">Find your perfect retreat</span><h2>Rooms for every kind of stay.</h2></div>
          <Link to="/rooms" className="button button-text button-text-inset">View all rooms <ArrowUpRight /></Link>
        </div>
        <RoomGrid rooms={rooms.slice(0, 3)} />
      </div>
    </section>
    <AmenitySection />
    <CouponBand />
    <OfferSlider />
    <GalleryGrid preview />
    <ReviewBand />
  </>
}
