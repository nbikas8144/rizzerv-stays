import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { createSearchParams, useNavigate } from 'react-router-dom'
import { useBooking } from '../context/BookingContext'
import { nextDate, todayAtHotel, updateStayField, validateStay } from '../utils/validation'
import { BookingCountField } from './BookingCountField'

export function BookingBar() {
  const { preferences, setPreferences } = useBooking()
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const today = todayAtHotel()
  const { checkIn, checkOut } = preferences

  function change(event) {
    const { name, value } = event.target
    setPreferences((current) => updateStayField(current, name, value))
    setError('')
  }

  function findRoom(event) {
    event.preventDefault()
    const message = validateStay(preferences)
    setError(message)
    if (message) return
    navigate({ pathname: '/rooms', search: createSearchParams(preferences).toString() })
  }

  return <form className="booking-strip" onSubmit={findRoom} noValidate aria-label="Find your room"
    aria-describedby={error ? 'strip-error' : undefined}>
    <div className="container-wide booking-strip-inner">
      <label className="strip-field">
        <span className="field-label">Check-in</span>
        <input type="date" name="checkIn" aria-label="Preferred check-in" min={today} value={checkIn} onChange={change} required />
      </label>
      <label className="strip-field">
        <span className="field-label">Check-out</span>
        <input type="date" name="checkOut" aria-label="Preferred check-out" min={nextDate(checkIn || today)} value={checkOut} onChange={change} required />
      </label>
      {['adults', 'children', 'rooms'].map((name) => <BookingCountField key={name} name={name}
        value={preferences[name]} onChange={change} inStrip />)}
      <button type="submit" className="button button-gold search-button">Find Your Room <ArrowUpRight /></button>
      {error && <p className="error-text form-span" id="strip-error" role="alert">{error}</p>}
    </div>
  </form>
}
