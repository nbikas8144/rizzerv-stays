import { BedDouble, Check, DoorOpen, Maximize, Users } from 'lucide-react'

export function RoomDetails({ room }) {
  return <>
    <p className="room-description">{room.description}</p>
    <div className="room-facts">
      <span><Users size={13} />{room.adults} adults · {room.children} {room.children === 1 ? 'child' : 'children'}</span>
      <span><Maximize size={13} />{room.area} sq ft</span>
      <span><DoorOpen size={13} />{room.roomCount} {room.roomCount === 1 ? 'room' : 'rooms'} available</span>
      <span><BedDouble size={13} />{room.bed}</span>
    </div>
    <div className="room-features">
      {room.features.map((feature) => <span key={feature}><Check size={12} />{feature}</span>)}
    </div>
  </>
}
