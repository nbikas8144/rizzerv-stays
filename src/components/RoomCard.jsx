import { useState } from 'react'
import { ArrowUpRight, Utensils } from 'lucide-react'
import { formatTariff } from '../data/roomsData'
import { RoomDetails } from './RoomDetails'

export function RoomCard({ room, index, onBook, photo }) {
  const [selected, setSelected] = useState(0)
  const rate = room.rates[selected]

  return <article className="room-card">
    {photo && <img className="room-photo" src={import.meta.env.BASE_URL + photo}
      alt={room.name + ' at Rizzerv Stays'} loading="lazy" decoding="async" />}
    <div className="room-heading">
      <div className="flex items-center justify-between">
        <span className="eyebrow">{room.category}</span>
        <span className="room-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <h3>{room.name}</h3>
    </div>
    <div className="room-body">
      <RoomDetails room={room} />
      <div className="duration-tabs" role="group" aria-label={room.name + ' stay duration'}>
        {room.rates.map((item, i) => <button key={item.label} type="button" className="duration-tab"
          aria-pressed={i === selected} onClick={() => setSelected(i)}>{item.label}</button>)}
      </div>
      <div className="room-bottom">
        <div aria-live="polite">
          <span className="price">{formatTariff(rate.amount)}</span>
          <div className="price-caption">{rate.caption}</div>
        </div>
        <button type="button" className="button button-gold button-small" onClick={() => onBook(room, rate)}>Book now <ArrowUpRight /></button>
      </div>
      <div className="coupon-note"><Utensils size={13} />{formatTariff(room.coupon)} same-day food coupon</div>
    </div>
  </article>
}
