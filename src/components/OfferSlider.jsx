import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, Ticket } from 'lucide-react'
import { monthlyOffers } from '../data/websiteData'
import { offerEnquiry } from '../services/bookingService'

function OfferCard({ offer, preview }) {
  const discount = offer.discount + '% Off + Food Coupon'
  return <article className="offer-card" aria-hidden={preview || undefined}>
    <div className="offer-card-top">
      <span className="offer-kicker">Monthly Package</span>
      <span className="offer-pill"><Ticket size={13} />{discount}</span>
    </div>
    <h3>Monthly {offer.count} Bookings</h3>
    <p>{offer.description}</p>
    <div className="offer-card-foot">
      <span className="offer-save">{discount}</span>
      <a className="button button-gold offer-book" href={offerEnquiry(offer)} target="_blank" rel="noopener noreferrer"
        tabIndex={preview ? -1 : undefined}>Book offer <ArrowUpRight /></a>
    </div>
  </article>
}

export function OfferSlider() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const [autoplay, setAutoplay] = useState(true)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const reducedMotion = useReducedMotion()
  const size = monthlyOffers.length

  useEffect(() => {
    if (!autoplay || hovered || focused || reducedMotion) return
    const timer = window.setTimeout(() => {
      setDirection(1)
      setCurrent((index) => (index + 1) % size)
    }, 5500)
    return () => window.clearTimeout(timer)
  }, [autoplay, hovered, focused, reducedMotion, current, size])

  function move(amount) {
    setDirection(amount)
    setCurrent((index) => (index + amount + size) % size)
  }

  return <section className="offer-band">
    <div className="container-wide" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)} onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
      }}>
      <div className="offer-head">
        <div><span className="eyebrow">Exclusive monthly deals &amp; food coupons</span><h2>Monthly Booking Packages</h2></div>
        <span className="offer-badge">Up to 20% Off + Same-Day Food Coupons Included</span>
      </div>
      <div className="offer-carousel overflow-hidden" role="region" aria-label="Monthly packages">
        <motion.div key={current} className="offer-track" initial={reducedMotion ? false : { x: direction * 22, opacity: 0.84 }}
          animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.35 }}
          onPanEnd={(_, { offset }) => {
            if (Math.abs(offset.x) > 38) move(offset.x > 0 ? -1 : 1)
          }}>
          {[0, 1, 2, 3].map((offset) => <OfferCard key={offset} offer={monthlyOffers[(current + offset) % size]} preview={offset === 3} />)}
        </motion.div>
      </div>
      <div className="offer-controls">
        <div className="offer-dots">
          {monthlyOffers.map((offer, index) => <button key={offer.count} type="button" className="offer-dot"
            data-active={current === index} aria-pressed={current === index} aria-label={'Show the Monthly ' + offer.count + ' Bookings offer'}
            onClick={() => { setDirection(index < current ? -1 : 1); setCurrent(index) }} />)}
        </div>
        <div className="offer-arrows">
          <button type="button" className="icon-circle offer-arrow" aria-label="Previous offer" onClick={() => move(-1)}><ArrowLeft /></button>
          <button type="button" className="icon-circle offer-arrow" aria-label="Next offer" onClick={() => move(1)}><ArrowRight /></button>
          {!reducedMotion && <button type="button" className="icon-circle offer-arrow"
            aria-label={autoplay ? 'Pause offer slider' : 'Play offer slider'} onClick={() => setAutoplay(!autoplay)}>
            {autoplay ? <Pause /> : <Play />}
          </button>}
        </div>
      </div>
    </div>
  </section>
}
