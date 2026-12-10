import { useState } from 'react'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { BookingCountField } from '../components/BookingCountField'
import { Modal } from '../components/Modal'
import { useBooking } from '../context/BookingContext'
import { extraGuestNotice, formatTariff } from '../data/roomsData'
import { roomEnquiry } from '../services/bookingService'
import { nextDate, stayPreferences, todayAtHotel, updateStayField, validateGuest } from '../utils/validation'

export function Booking({ room, rate, stay, onDismiss }) {
  const { preferences } = useBooking()
  const [form, setForm] = useState(() => ({
    ...stayPreferences(stay ?? preferences),
    name: '', phone: '', requests: '',
    duration: rate.id,
  }))
  const [error, setError] = useState('')
  const selectedRate = room.rates.find((item) => item.id === form.duration)
  const today = todayAtHotel()
  const checkIn = form.checkIn || today
  const checkOutMinimum = form.duration === 'full-day' ? nextDate(checkIn) : checkIn

  function change(event) {
    const { name, value } = event.target
    setForm((current) => updateStayField(current, name, value, (name === 'duration' ? value : current.duration) !== 'full-day'))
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
      <label className="form-field">Check-in date
        <input type="date" name="checkIn" min={today} value={form.checkIn} onChange={change} required />
      </label>
      <label className="form-field">Check-out date
        <input type="date" name="checkOut" min={checkOutMinimum} value={form.checkOut} onChange={change} required />
      </label>
      {['adults', 'children', 'rooms'].map((name) => <BookingCountField key={name} name={name} value={form[name]} onChange={change} />)}
      <label className="form-field">Stay duration
        <select name="duration" value={form.duration} onChange={change}>
          {room.rates.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </select>
      </label>
      <label className="form-field form-span">Special requests
        <textarea name="requests" value={form.requests} onChange={change} maxLength={500} />
      </label>
      <div className="booking-summary form-span" aria-live="polite">
        <strong>{formatTariff(selectedRate.amount)} per room · {selectedRate.label}</strong>
        <p>{extraGuestNotice(room)}</p>
        <p>Our team will confirm room availability, guest arrangements and the final total.</p>
      </div>
      {error && <p className="error-text form-span" role="alert">{error}</p>}
      <button type="submit" className="button button-gold form-span"><MessageCircle /> Send booking enquiry on WhatsApp <ArrowUpRight /></button>
    </form>
  </Modal>
}
