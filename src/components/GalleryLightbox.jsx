import { Modal } from './Modal'
import { hotel } from '../data/websiteData'

export function GalleryLightbox({ images, index, setIndex, onDismiss }) {
  const image = images[index]

  function handleKey(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const direction = event.key === 'ArrowLeft' ? -1 : 1
    setIndex((current) => (current + direction + images.length) % images.length)
  }

  return <Modal title={image.caption} description={image.category + ' · ' + hotel.name}
    onDismiss={onDismiss} onKeyDown={handleKey} className="gallery-lightbox">
    <img src={image.src} alt={image.alt} />
    <p aria-live="polite" className="sr-only">{image.caption}, image {index + 1} of {images.length}. Use the arrow keys to browse.</p>
  </Modal>
}
