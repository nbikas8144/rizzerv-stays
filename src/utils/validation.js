const hotelCalendar = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
})

export const bookingCounts = {
  adults: { min: 1, max: 6, initial: '2' },
  children: { min: 0, max: 6, initial: '0' },
  rooms: { min: 1, max: 13, initial: '1' },
}

export function todayAtHotel() {
  const parts = Object.fromEntries(hotelCalendar.formatToParts().map(({ type, value }) => [type, value]))
  return [parts.year, parts.month, parts.day].join('-')
}

export function nextDate(date) {
  const day = new Date(date + 'T00:00:00Z')
  if (Number.isNaN(day.getTime())) return ''
  day.setUTCDate(day.getUTCDate() + 1)
  return day.toISOString().slice(0, 10)
}

function isDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const day = new Date(value + 'T00:00:00Z')
  return !Number.isNaN(day.getTime()) && day.toISOString().slice(0, 10) === value
}

function isCount(value, { min, max }) {
  return /^\d+$/.test(String(value)) && Number(value) >= min && Number(value) <= max
}

export function stayPreferences(saved = {}) {
  const today = todayAtHotel()
  const checkIn = isDate(saved.checkIn) && saved.checkIn >= today ? saved.checkIn : today
  return {
    checkIn,
    checkOut: isDate(saved.checkOut) && saved.checkOut > checkIn ? saved.checkOut : nextDate(checkIn),
    adults: isCount(saved.adults ?? saved.guests, bookingCounts.adults) ? String(Number(saved.adults ?? saved.guests)) : bookingCounts.adults.initial,
    children: isCount(saved.children, bookingCounts.children) ? String(Number(saved.children)) : bookingCounts.children.initial,
    rooms: isCount(saved.rooms, bookingCounts.rooms) ? String(Number(saved.rooms)) : bookingCounts.rooms.initial,
  }
}

export function updateStayField(stay, name, value, sameDay = false) {
  const next = { ...stay, [name]: value }
  if (!isDate(next.checkIn)) return next
  const minimumCheckOut = sameDay ? next.checkIn : nextDate(next.checkIn)
  if ((name === 'checkIn' || name === 'duration') && next.checkOut < minimumCheckOut) {
    next.checkOut = minimumCheckOut
  }
  return next
}

export function validateStay({ checkIn, checkOut, adults, children, rooms }, sameDay = false) {
  if (!isDate(checkIn) || checkIn < todayAtHotel()) return 'Choose a check-in date from today onward.'
  if (!isDate(checkOut) || checkOut < (sameDay ? checkIn : nextDate(checkIn))) {
    return sameDay ? 'Choose a check-out date on or after check-in.' : 'Choose a check-out date after check-in.'
  }
  if (!isCount(adults, bookingCounts.adults)) return 'Choose between 1 and 6 adults.'
  if (!isCount(children, bookingCounts.children)) return 'Choose between 0 and 6 children.'
  if (!isCount(rooms, bookingCounts.rooms)) return 'Choose between 1 and 13 rooms.'
  return ''
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateGuest(values, room) {
  if (values.name.trim().length < 2) return 'Enter your full name.'
  const phone = values.phone.trim()
  if (!/^\+?[\d\s().-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ''))) return 'Enter a valid mobile number, including the country code if applicable.'
  if (!room.rates.some((rate) => rate.id === values.duration)) return 'Choose a stay duration.'
  return validateStay(values, values.duration !== 'full-day')
}

export function validateContact({ name, email, message }) {
  if (name.trim().length < 2) return 'Enter your full name.'
  if (!emailPattern.test(email.trim())) return 'Enter a valid email address.'
  if (!message.trim()) return 'Enter a message for the hotel.'
  return ''
}
