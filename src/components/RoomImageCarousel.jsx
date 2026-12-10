import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import '../styles/room-image-carousel.css'

const slideInterval = 4000
const swipeThreshold = 35

export function RoomImageCarousel({ photos, label }) {
  const frame = useRef(null)
  const swipeStart = useRef(null)
  const [slide, setSlide] = useState({ index: 0, previous: null, forward: true })
  const [inView, setInView] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [swiping, setSwiping] = useState(false)
  const count = photos.length
  const hasMultiplePhotos = count > 1
  const isRotating = hasMultiplePhotos && inView && !reducedMotion && !paused && !hovered && !swiping

  useEffect(() => {
    if (!hasMultiplePhotos) return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotion = () => setReducedMotion(media.matches)
    updateMotion()
    media.addEventListener('change', updateMotion)
    return () => media.removeEventListener('change', updateMotion)
  }, [hasMultiplePhotos])

  useEffect(() => {
    if (!hasMultiplePhotos) return
    if (!('IntersectionObserver' in window)) {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.intersectionRatio >= 0.25), { threshold: 0.25 })
    observer.observe(frame.current)
    return () => observer.disconnect()
  }, [hasMultiplePhotos])

  useEffect(() => {
    if (!isRotating) return
    const timer = window.setTimeout(() => {
      setSlide(({ index }) => ({ index: (index + 1) % count, previous: index, forward: true }))
    }, slideInterval)
    return () => window.clearTimeout(timer)
  }, [isRotating, slide.index, count])

  function move(step) {
    setPaused(true)
    setSlide(({ index }) => ({ index: (index + step + count) % count, previous: index, forward: step > 0 }))
  }

  function goTo(index) {
    setPaused(true)
    setSlide((current) => current.index === index ? current : {
      index, previous: current.index, forward: index > current.index,
    })
  }

  function handleKey(event) {
    switch (event.key) {
      case 'ArrowLeft': move(-1); break
      case 'ArrowRight': move(1); break
      case 'Home': goTo(0); break
      case 'End': goTo(count - 1); break
      default: return
    }
    event.preventDefault()
  }

  function startSwipe(event) {
    if (!event.isPrimary || event.button !== 0) return
    swipeStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
    event.currentTarget.setPointerCapture(event.pointerId)
    setSwiping(true)
  }

  function endSwipe(event) {
    const start = swipeStart.current
    if (start?.id !== event.pointerId) return
    swipeStart.current = null
    setSwiping(false)
    if (event.type !== 'pointerup') return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) >= swipeThreshold && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1)
  }

  if (!count) return null

  return <div className="room-image-carousel" ref={frame} data-direction={slide.forward ? 'next' : 'previous'}
    role={hasMultiplePhotos ? 'group' : undefined} aria-roledescription={hasMultiplePhotos ? 'carousel' : undefined}
    aria-label={hasMultiplePhotos ? label + ' photos' : undefined}
    onKeyDown={hasMultiplePhotos ? handleKey : undefined}
    onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true) }}
    onPointerLeave={(event) => { if (event.pointerType === 'mouse') setHovered(false) }}
    onFocus={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget) && event.target.matches(':focus-visible')) setPaused(true)
    }}>
    {hasMultiplePhotos && !reducedMotion && <button type="button" className="room-image-control room-image-rotation"
      aria-label={(paused ? 'Play' : 'Pause') + ' slideshow for ' + label} onClick={() => setPaused(!paused)}>
      {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
    </button>}
    <div className="room-image-viewport" onPointerDown={hasMultiplePhotos ? startSwipe : undefined}
      onPointerUp={endSwipe} onPointerCancel={endSwipe} onLostPointerCapture={endSwipe}>
      {photos.map((photo, index) => {
        const current = slide.index === index
        const previous = slide.previous === index
        const stage = previous ? 'exit' : current && slide.previous !== null ? 'enter' : undefined
        return <div key={index} className="room-image-slide" hidden={!current && !previous}
          aria-hidden={!current || undefined} data-stage={stage}>
          <img src={import.meta.env.BASE_URL + photo.path} alt={photo.alt} loading="lazy" decoding="async"
            draggable={false} style={photo.zoom ? { scale: photo.zoom, transformOrigin: photo.focus } : undefined} />
        </div>
      })}
    </div>
    {hasMultiplePhotos && <>
      <span className="room-image-count" aria-hidden="true">{slide.index + 1}/{count}</span>
      <button type="button" className="room-image-control room-image-previous"
        aria-label={'Previous photo of ' + label} onClick={() => move(-1)}><ChevronLeft size={20} aria-hidden="true" /></button>
      <button type="button" className="room-image-control room-image-next"
        aria-label={'Next photo of ' + label} onClick={() => move(1)}><ChevronRight size={20} aria-hidden="true" /></button>
      <div className="room-image-dots" role="group" aria-label="Choose a photo">
        {photos.map((photo, index) => <button key={index} type="button" aria-current={slide.index === index ? 'true' : undefined}
          aria-label={'Photo ' + (index + 1) + ' of ' + count + ': ' + photo.alt} onClick={() => goTo(index)} />)}
      </div>
      <span className="sr-only" aria-live={isRotating ? 'off' : 'polite'}>
        Photo {slide.index + 1} of {count}. {photos[slide.index].alt}
      </span>
    </>}
  </div>
}
