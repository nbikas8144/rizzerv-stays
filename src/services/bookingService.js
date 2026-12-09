import { hotel } from '../data/websiteData'
import { formatTariff } from '../data/roomsData'

export function whatsappLink(message) {
  return 'https://wa.me/' + hotel.whatsappNumber + '?text=' + encodeURIComponent(message)
}

export const generalEnquiry = whatsappLink('Hello Rizzerv Stays, I would like to enquire about a stay.')
export const feedbackLink = whatsappLink('Hello Rizzerv Stays, I would like to share feedback about my stay.')

export function offerEnquiry({ count, discount }) {
  return whatsappLink([
    'Hello Rizzerv Stays, I would like to enquire about the Monthly ' + count + ' Bookings offer.',
    '',
    'Offer: ' + discount + '% off across ' + count + ' bookings per month',
    'Food coupons: same-day use, subject to hotel terms',
    '',
    'Please confirm availability, applicable tariffs and booking terms. I understand this is not a confirmed booking.',
  ].join('\n'))
}

export function roomEnquiry(room, rate, details) {
  return whatsappLink([
    'Hello Rizzerv Stays, I would like to enquire about a stay.',
    '',
    'Room: ' + room.name,
    'Selected tariff: ' + formatTariff(rate.amount) + ' · ' + rate.label,
    'Check-in: ' + details.checkIn,
    'Check-out: ' + details.checkOut,
    'Adults: ' + details.adults,
    'Children: ' + details.children,
    '',
    'Guest: ' + details.name.trim(),
    'Mobile: ' + details.phone.trim(),
    'Email: ' + details.email.trim(),
    ...(details.requests.trim() ? ['Special requests: ' + details.requests.trim()] : []),
    '',
    'Please confirm availability, total charges and hotel terms. I understand this is not a confirmed booking.',
  ].join('\n'))
}
