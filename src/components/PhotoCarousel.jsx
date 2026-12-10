import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function PhotoCarousel({ photos, label, className = '' }) {
  const track = useRef(null)
  const [current, setCurrent] = useState(0)
  const last = photos.length - 1

  function goTo(index) {
    const viewport = track.current
    viewport.scrollTo({ left: viewport.clientWidth * index })
  }

  return <div className={'photo-carousel ' + className} role="group" aria-label={label}>
    <div className="photo-carousel-frame">
      <div className="photo-carousel-track" ref={track} onScroll={(event) => {
        const viewport = event.currentTarget
        setCurrent(Math.min(last, Math.round(viewport.scrollLeft / viewport.clientWidth)))
      }}>
        {photos.map(({ path, alt, caption }) => <img key={path}
          src={import.meta.env.BASE_URL + path} alt={alt || caption}
          className="carousel-photo" loading="lazy" decoding="async" />)}
      </div>
      {last > 0 && <div className="photo-carousel-arrows">
        <button type="button" aria-label={'Previous photo of ' + label} disabled={current === 0} onClick={() => goTo(current - 1)}>
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <button type="button" aria-label={'Next photo of ' + label} disabled={current === last} onClick={() => goTo(current + 1)}>
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>}
    </div>
    {photos[current]?.caption && <div className="photo-carousel-caption" aria-live="polite">
      <span>{photos[current].caption}</span>
      {last > 0 && <span>{current + 1} / {photos.length}</span>}
    </div>}
    {last > 0 && !photos[current]?.caption && <span className="sr-only" aria-live="polite">Photo {current + 1} of {photos.length}</span>}
  </div>
}
