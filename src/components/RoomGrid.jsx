import { useState } from 'react'
import { RoomCard } from './RoomCard'
import { Booking } from '../pages/Booking'

export function RoomGrid({ rooms, stay }) {
  const [booking, setBooking] = useState(null)
  return <>
    <div className="room-grid">
      {rooms.map((room, index) => <RoomCard key={room.id} room={room} index={index}
        onBook={(selectedRoom, rate) => setBooking({ room: selectedRoom, rate })} />)}
    </div>
    {booking && <Booking {...booking} stay={stay} onDismiss={() => setBooking(null)} />}
  </>
}
