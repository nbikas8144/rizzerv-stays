import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { ReviewBand } from '../components/ReviewBand'
import { gallery } from '../data/galleryData'
import { brandLine, hotel } from '../data/websiteData'

export function OurStory() {
  return <>
    <PageHeader eyebrow="Our story" title="Hospitality, from the heart."
      description={brandLine + ' A welcoming place to rest in Bhubaneswar.'} />
    <section className="section">
      <div className="container-wide intro-grid">
        <img className="intro-photo" src={gallery[4].src} loading="lazy" decoding="async" alt={hotel.name + ' lounge with blue sofas'} />
        <div>
          <span className="eyebrow">Made for your comfort</span>
          <h2>It’s the little things<br />that make a stay.</h2>
          <p className="section-intro">Fresh cotton linens. A comfortable bed. A friendly welcome. We believe a memorable stay begins with thoughtful everyday details.</p>
          <p className="section-intro mt-4">Our Classic, Deluxe and Family rooms welcome business travellers, families and weekend guests in Bhubaneswar. Find us in Nuagaon, near SUM Hospital Road.</p>
          <Link to="/rooms" className="button button-gold button-small mt-7">Find your room <ArrowUpRight /></Link>
        </div>
      </div>
    </section>
    <ReviewBand />
  </>
}
