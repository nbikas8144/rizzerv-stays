import { useSearchParams } from 'react-router-dom'
import { CouponBand } from '../components/CouponBand'
import { PageHeader } from '../components/PageHeader'
import { RoomGrid } from '../components/RoomGrid'
import { rooms } from '../data/roomsData'
import { stayPreferences } from '../utils/validation'

export function Rooms() {
  const [query] = useSearchParams()
  const hasStay = ['checkIn', 'checkOut', 'adults', 'children', 'rooms', 'guests'].some((name) => query.has(name))
  const stay = hasStay ? stayPreferences({ ...Object.fromEntries(query), guests: query.get('guests')?.replace(/^"(\d)"$/, '$1') }) : undefined
  const matches = stay ? rooms.filter((room) => (
    room.roomCount >= Number(stay.rooms) && room.maxAdults * Number(stay.rooms) >= Number(stay.adults)
  )) : rooms
  const results = matches.length ? matches : rooms

  return <>
    <PageHeader eyebrow="Rooms & Suites" title="Hourly and full-day hotel rooms"
      description="Compare 3-hour, 6-hour and full-day room rates in Nuagaon, Bhubaneswar. Choose a Classic Non-AC or Deluxe room for a short stay, or a Family Twin Bed Room with two double beds and AC for a family visit." />
    <section className="section rooms-band" aria-label="Room categories">
      <div className="container-wide">
        {matches.length === 0 && <p className="section-intro mb-6">Your group may need a combination of room types. Select a room below to ask our team for options.</p>}
        <RoomGrid key={query.toString()} rooms={results} stay={stay} showPhotos />
        <p className="section-intro room-availability-note">Please confirm room availability and final rates for your dates with our booking team.</p>
      </div>
    </section>
    <CouponBand />
  </>
}
