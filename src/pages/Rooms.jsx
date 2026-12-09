import { useSearchParams } from 'react-router-dom'
import { CouponBand } from '../components/CouponBand'
import { PageHeader } from '../components/PageHeader'
import { RoomGrid } from '../components/RoomGrid'
import { rooms } from '../data/roomsData'

export function Rooms() {
  const [query] = useSearchParams()
  const rawGuests = query.get('guests')?.replace(/^"(\d)"$/, '$1')
  const guests = /^[1-4]$/.test(rawGuests ?? '') ? rawGuests : null
  const results = guests ? rooms.filter((room) => room.adults >= Number(guests)) : rooms
  const stay = guests ? { guests, checkIn: query.get('checkIn') ?? '', checkOut: query.get('checkOut') ?? '' } : undefined

  return <>
    <PageHeader eyebrow="Stay your way" title="Your room. Your retreat."
      description="Compare affordable AC, non-AC and family hotel rooms in Bhubaneswar. View hourly, full-day and nightly rates where offered, then enquire on WhatsApp to confirm availability." />
    <section className="section rooms-band" aria-label="Room categories">
      <div className="container-wide">
        <RoomGrid key={query.toString()} rooms={results} stay={stay} showPhotos />
        <p className="section-intro room-availability-note">Classic Small AC is available at ₹2,000 per night. All room bookings are subject to hotel confirmation.</p>
      </div>
    </section>
    <CouponBand />
  </>
}
