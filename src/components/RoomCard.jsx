import { useState } from 'react'
import { ArrowUpRight, Utensils } from 'lucide-react'
import { extraGuestNotice, formatTariff } from '../data/roomsData'
import { hotel } from '../data/websiteData'
import { PhotoCarousel } from './PhotoCarousel'
import { RoomDetails } from './RoomDetails'

export function RoomCard({ room, onBook, showPhotos }) {
  const [selected, setSelected] = useState(0)
  const rate = room.rates[selected]
  const photos = room.photos.map(({ path, description }) => ({
    path, alt: description + ' in the ' + room.name + ' at ' + hotel.name,
  }))

  return <article className="room-card">
    {showPhotos && photos.length > 0 && <PhotoCarousel photos={photos} label={room.name} className="room-photos" />}
    <div className="room-heading">
      <span className="eyebrow">{room.category}</span>
      <h3>{room.name}</h3>
    </div>
    <div className="room-body">
      <RoomDetails room={room} />
      <div className="duration-tabs" role="group" aria-label={room.name + ' stay duration'}>
        {room.rates.map((item, i) => <button key={item.id} type="button" className="duration-tab"
          aria-pressed={i === selected} onClick={() => setSelected(i)}>
          {item.label}<strong>{formatTariff(item.amount)}</strong>
        </button>)}
      </div>
      <div className="room-bottom">
        <div aria-live="polite">
          <span className="price">{formatTariff(rate.amount)}</span>
          <div className="price-caption">{rate.label} · per room</div>
        </div>
        <button type="button" className="button button-gold button-small" onClick={() => onBook(room, rate)}>Book now <ArrowUpRight /></button>
      </div>
      <p className="room-extra-guest">{extraGuestNotice(room)}</p>
      <div className="coupon-note"><Utensils size={13} />{formatTariff(room.coupon)} same-day food coupon</div>
    </div>
  </article>
}
