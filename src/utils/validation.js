const hotelCalendar = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
})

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

function isCount(value, minimum, maximum) {
  return String(value).trim() !== '' && Number.isInteger(Number(value)) && Number(value) >= minimum && Number(value) <= maximum
}

export function validateStay({ checkIn, checkOut, guests }, capacity = 4) {
  if (!isDate(checkIn) || checkIn < todayAtHotel()) return 'Choose a check-in date from today onward.'
  if (!isDate(checkOut) || checkOut <= checkIn) return 'Choose a check-out date after check-in.'
  if (!isCount(guests, 1, capacity)) return 'Choose a valid number of adults for your stay.'
  return ''
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateGuest(values, room) {
  if (values.name.trim().length < 2) return 'Enter your full name.'
  const phone = values.phone.trim()
  if (!/^\+?[\d\s().-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ''))) return 'Enter a valid mobile number, including the country code if applicable.'
  if (!emailPattern.test(values.email.trim())) return 'Enter a valid email address.'
  const dateError = validateStay({ ...values, guests: values.adults }, room.adults)
  if (dateError) return dateError
  if (!isCount(values.children, 0, room.children)) return 'Choose a valid number of children for this room.'
  if (!room.rates.some((rate) => rate.label === values.duration)) return 'Choose a stay duration.'
  return ''
}

export function validateContact({ name, email, message }) {
  if (name.trim().length < 2) return 'Enter your full name.'
  if (!emailPattern.test(email.trim())) return 'Enter a valid email address.'
  if (!message.trim()) return 'Enter a message for the hotel.'
  return ''
}
