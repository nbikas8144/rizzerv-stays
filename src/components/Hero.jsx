import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, MapPin, Pause, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { hotel } from '../data/websiteData'

const poster = import.meta.env.BASE_URL + 'images/hero/property-preview.webp'
const clip = import.meta.env.BASE_URL + 'videos/rizzerv-stay-rooms.mp4'

export function Hero() {
  const [showVideo, setShowVideo] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [canPlay, setCanPlay] = useState(false)
  const video = useRef(null)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    function syncMotion() {
      if (preference.matches) {
        setPlaying(false)
        setCanPlay(false)
      }
      setShowVideo(!preference.matches)
    }
    syncMotion()
    preference.addEventListener('change', syncMotion)
    return () => preference.removeEventListener('change', syncMotion)
  }, [])

  function toggleVideo() {
    const media = video.current
    if (media.paused) media.play().catch(() => setPlaying(false))
    else media.pause()
  }

  return <section className="hero" aria-labelledby="home-title">
    <img className="hero-photo" src={poster} fetchPriority="high" width="1280" height="720"
      alt={'Guest room with a double bed, television and air conditioning at ' + hotel.name + ' in Nuagaon, Bhubaneswar'} />
    {showVideo && <video className="hero-photo" ref={video} src={clip} poster={poster} autoPlay loop muted playsInline
      aria-hidden="true" preload="metadata" onCanPlay={() => setCanPlay(true)}
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onError={() => { setShowVideo(false); setCanPlay(false) }} />}
    <div className="container-wide hero-content">
      <span className="eyebrow">Your retreat in Bhubaneswar, Odisha</span>
      <h1 id="home-title">{hotel.name}</h1>
      <p className="hero-tagline">{hotel.tagline}</p>
      <p className="hero-description">Experience comfort. Enjoy luxury.<br />
        Thoughtfully designed rooms, genuine hospitality,<br className="hidden sm:block" /> and a stay that feels like coming home.</p>
      <div className="hero-buttons">
        <Link to="/rooms" className="button button-gold hero-action">Explore Rooms <ArrowUpRight /></Link>
        <Link to="/rooms" className="button button-outline-light hero-action">Book Your Stay <ArrowUpRight /></Link>
      </div>
      <div className="hero-note">
        <MapPin size={14} aria-hidden="true" />{hotel.location}
        {showVideo && canPlay && <button type="button" className="hero-video-toggle"
          aria-label={(playing ? 'Pause' : 'Play') + ' room video'} onClick={toggleVideo}>
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
        </button>}
      </div>
    </div>
  </section>
}
