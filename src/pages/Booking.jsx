import { useState } from 'react'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { Modal } from '../components/Modal'
import { useBooking } from '../context/BookingContext'
import { formatTariff } from '../data/roomsData'
import { roomEnquiry } from '../services/bookingService'
import { nextDate, todayAtHotel, validateGuest } from '../utils/validation'

export function Booking({ room, rate, stay, onDismiss }) {
  const { preferences } = useBooking()
  const preferred = stay ?? preferences
  const [form, setForm] = useState({
    name: '', phone: '', email: '', requests: '',
    checkIn: preferred.checkIn,
    checkOut: preferred.checkOut,
    adults: String(Math.min(Number(preferred.guests) || 2, room.adults)),
    children: '0',
    duration: rate.label,
  })
  const [error, setError] = useState('')
  const selectedRate = room.rates.find((item) => item.label === form.duration)
  const today = todayAtHotel()

  function change(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setError('')
  }

  function submit(event) {
    event.preventDefault()
    const message = validateGuest(form, room)
    setError(message)
    if (message) return
    window.open(roomEnquiry(room, selectedRate, form), '_blank', 'noopener,noreferrer')
  }

  return <Modal title="Book your stay" description={room.name + ' · Your booking is confirmed only by hotel staff.'}
    onDismiss={onDismiss} className="booking-dialog">
    <form className="form-grid" onSubmit={submit} noValidate>
      <label className="form-field">Guest full name
        <input name="name" autoComplete="name" value={form.name} onChange={change} maxLength={100} autoFocus required />
      </label>
      <label className="form-field">Mobile number
        <input type="tel" name="phone" autoComplete="tel" value={form.phone} onChange={change} maxLength={25} required />
      </label>
      <label className="form-field form-span">Email address
        <input type="email" name="email" autoComplete="email" value={form.email} onChange={change} maxLength={254} required />
      </label>
      <label className="form-field">Check-in date
        <input type="date" name="checkIn" min={today} value={form.checkIn} onChange={change} required />
      </label>
      <label className="form-field">Check-out date
        <input type="date" name="checkOut" min={nextDate(form.checkIn || today)} value={form.checkOut} onChange={change} required />
      </label>
      <label className="form-field">Adults
        <select name="adults" value={form.adults} onChange={change}>
          {Array.from({ length: room.adults }, (_, index) => index + 1).map((value) => <option key={value}>{value}</option>)}
        </select>
      </label>
      <label className="form-field">Children
        <select name="children" value={form.children} onChange={change}>
          {Array.from({ length: room.children + 1 }, (_, index) => index).map((value) => <option key={value}>{value}</option>)}
        </select>
      </label>
      <label className="form-field form-span">Stay duration
        <select name="duration" value={form.duration} onChange={change}>
          {room.rates.map(({ label }) => <option key={label}>{label}</option>)}
        </select>
      </label>
      <label className="form-field form-span">Special requests
        <textarea name="requests" value={form.requests} onChange={change} maxLength={500} />
      </label>
      <div className="booking-summary form-span" aria-live="polite">
        <strong>{formatTariff(selectedRate.amount)} · {selectedRate.label}</strong>
        Selected room tariff. Ask our team to confirm availability, total charges and hotel terms.
      </div>
      {error && <p className="error-text form-span" role="alert">{error}</p>}
      <button type="submit" className="button button-gold form-span"><MessageCircle /> Send booking enquiry on WhatsApp <ArrowUpRight /></button>
    </form>
  </Modal>
}
