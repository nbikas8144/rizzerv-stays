import { useState } from 'react'
import { ArrowUpRight, Expand } from 'lucide-react'
import { Link } from 'react-router-dom'
import { gallery } from '../data/galleryData'
import { GalleryLightbox } from './GalleryLightbox'

const categories = ['All', ...new Set(gallery.map(({ category }) => category))]

export function GalleryGrid({ preview = false }) {
  const [filter, setFilter] = useState('All')
  const [current, setCurrent] = useState(null)
  const scope = preview ? gallery.slice(0, 5) : gallery
  const visibleImages = filter === 'All' ? scope : scope.filter((image) => image.category === filter)

  return <section className="section">
    <div className="container-wide">
      <div className="section-heading">
        <div><span className="eyebrow">A glimpse of your stay</span><h2>Real spaces. Warm welcomes.</h2></div>
        {preview
          ? <Link to="/gallery" className="button button-text button-text-inset">Explore the gallery <ArrowUpRight /></Link>
          : <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photographs">
            {categories.map((category) => <button type="button" key={category} aria-pressed={filter === category}
              className={'button gallery-filter ' + (filter === category ? 'button-gold' : 'button-outline')}
              onClick={() => setFilter(category)}>{category}</button>)}
          </div>}
      </div>
      <div className="gallery-grid" key={filter} data-filter={preview ? undefined : filter}>
        {visibleImages.map((image, index) => <button type="button" key={image.src} className="gallery-item"
          aria-label={'View ' + image.caption} onClick={() => setCurrent(index)}>
          <img loading="lazy" decoding="async" src={image.src} alt={image.alt} />
          <span className="gallery-cover">{image.caption}<Expand /></span>
        </button>)}
      </div>
    </div>
    {current !== null && <GalleryLightbox images={visibleImages} index={current} setIndex={setCurrent} onDismiss={() => setCurrent(null)} />}
  </section>
}
