import { hotel } from '../data/websiteData'
import { extraGuestCharge, formatTariff } from '../data/roomsData'

export function whatsappLink(message) {
  return 'https://wa.me/' + hotel.whatsappNumber.replace(/\D/g, '') + '?text=' + encodeURIComponent(message)
}

export const generalEnquiry = whatsappLink('Hello ' + hotel.name + ', I would like to enquire about a stay.')
export const feedbackLink = whatsappLink('Hello ' + hotel.name + ', I would like to share feedback about my stay.')

export function offerEnquiry({ count, discount, foodCoupon }) {
  return whatsappLink([
    'Hello ' + hotel.name + ', I would like to enquire about the Monthly ' + count + ' Bookings offer.',
    '',
    'Offer: ' + discount + '% off across ' + count + ' bookings per month + ' + formatTariff(foodCoupon) + ' food coupon',
    '',
    'Please confirm availability, applicable tariffs and booking terms. I understand this is not a confirmed booking.',
  ].join('\n'))
}

export function getRoomQuote(room, rate, details) {
  const roomCount = Number(details.rooms)
  const adults = Number(details.adults)
  if (roomCount > room.roomCount || adults > room.maxAdults * roomCount) return null

  const extraAdults = Math.max(0, adults - room.adults * roomCount)
  const roomsWithExtraAdults = Math.ceil(extraAdults / (room.maxAdults - room.adults))
  const roomSubtotal = rate.amount * roomCount
  const extraAdultCharge = roomsWithExtraAdults * extraGuestCharge
  return { roomSubtotal, extraAdultCharge, total: roomSubtotal + extraAdultCharge }
}

export function roomEnquiry(room, rate, details) {
  const quote = getRoomQuote(room, rate, details)
  return whatsappLink([
    'Hello ' + hotel.name + ', I would like to enquire about a stay.',
    '',
    'Room: ' + room.name,
    'Selected tariff per room: ' + formatTariff(rate.amount) + ' · ' + rate.label,
    'Check-in: ' + details.checkIn,
    'Check-out: ' + details.checkOut,
    'Adults: ' + details.adults,
    'Children: ' + details.children,
    'Number of rooms: ' + details.rooms,
    '',
    'Guest: ' + details.name.trim(),
    'Mobile: ' + details.phone.trim(),
    ...(details.requests.trim() ? ['Special requests: ' + details.requests.trim()] : []),
    '',
    ...(quote ? [
      'Room subtotal: ' + formatTariff(quote.roomSubtotal),
      'Extra-adult charge: ' + formatTariff(quote.extraAdultCharge),
      'Estimated total for the selected stay duration: ' + formatTariff(quote.total),
    ] : ['Group rate and extra-adult charges: please confirm with the hotel.']),
    '',
    'Please confirm availability, total charges and hotel terms. I understand this is not a confirmed booking.',
  ].join('\n'))
}
