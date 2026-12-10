import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AmenitySection } from '../components/AmenitySection'
import { BookingBar } from '../components/BookingBar'
import { CouponBand } from '../components/CouponBand'
import { GalleryGrid } from '../components/GalleryGrid'
import { Hero } from '../components/Hero'
import { MonthlyOffers } from '../components/MonthlyOffers'
import { PhotoCarousel } from '../components/PhotoCarousel'
import { ReviewBand } from '../components/ReviewBand'
import { RoomGrid } from '../components/RoomGrid'
import { propertyPhotos } from '../data/galleryData'
import { rooms } from '../data/roomsData'
import { hotel } from '../data/websiteData'

export function Home() {
  return <>
    <Hero />
    <BookingBar />
    <section className="section">
      <div className="container-wide intro-grid">
        <div>
          <span className="eyebrow">Welcome to <span className="normal-case">{hotel.name}</span></span>
          <h2>A little luxury.<br />A lot of comfort.</h2>
          <div className="small-line" />
          <p className="section-intro">Whether you’re visiting family, travelling for work or taking a well-deserved break, there’s a room for you here.</p>
          <p className="section-intro mt-3">Our hotel in Nuagaon, Bhubaneswar, is near SUM Hospital Road. Choose from AC, non-AC and family rooms, with fresh linens and a team that makes you feel welcome.</p>
          <Link to="/about" className="button button-text mt-5">Discover our story <ArrowUpRight /></Link>
        </div>
        <PhotoCarousel photos={propertyPhotos} label={hotel.name + ' property photos'} className="intro-photos" />
      </div>
    </section>
    <section className="section rooms-band">
      <div className="container-wide">
        <div className="section-heading">
          <div><span className="eyebrow">Find your perfect retreat</span><h2>Rooms for every kind of stay.</h2></div>
          <Link to="/rooms" className="button button-text button-text-inset">View all rooms <ArrowUpRight /></Link>
        </div>
        <RoomGrid rooms={rooms} showPhotos />
      </div>
    </section>
    <AmenitySection />
    <CouponBand />
    <MonthlyOffers />
    <GalleryGrid preview />
    <ReviewBand />
  </>
}
