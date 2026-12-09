import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { hotel } from '../data/websiteData'
import { gallery } from '../data/galleryData'

export function Hero() {
  return <section className="hero" aria-labelledby="home-title">
    <img className="hero-photo" src={gallery[0].src} fetchPriority="high"
      alt="A real Rizzerv Stays bedroom with crisp white linens and a padded headboard" />
    <div className="container-wide hero-content">
      <span className="eyebrow">Your retreat in Bhubaneswar, Odisha</span>
      <h1 id="home-title">{hotel.name}</h1>
      <p className="hero-tagline">{hotel.tagline}.</p>
      <p className="hero-description">Experience comfort. Enjoy luxury.<br />
        Thoughtfully designed rooms, genuine hospitality,<br className="hidden sm:block" /> and a stay that feels like coming home.</p>
      <div className="hero-buttons">
        <Link to="/rooms" className="button button-gold hero-action">Explore Rooms <ArrowUpRight /></Link>
        <Link to="/rooms" className="button button-outline-light hero-action">Book Your Stay <ArrowUpRight /></Link>
      </div>
      <span className="hero-note"><MapPin size={14} />{hotel.location}</span>
    </div>
  </section>
}
