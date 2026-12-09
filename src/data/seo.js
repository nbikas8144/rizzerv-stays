import { hotel } from './websiteData.js'

export const siteUrl = 'https://rizzervstays.com'
export const socialImage = siteUrl + '/images/hero/bedroom-wide.webp'

const pages = {
  '/': [
    'Hotel Near SUM Hospital Road, Bhubaneswar',
    'Stay at Rizzerv Stays, a hotel in Nuagaon near SUM Hospital Road, Bhubaneswar. Explore AC, non-AC and family rooms and enquire on WhatsApp.',
  ],
  '/rooms': [
    'AC, Non-AC & Family Rooms in Bhubaneswar',
    'Compare affordable hotel rooms in Bhubaneswar, including AC, non-AC and family options. View short-stay and full-day tariffs and enquire on WhatsApp.',
  ],
  '/about': [
    'Family & Business Stays in Bhubaneswar',
    'Meet the team at Rizzerv Stays in Nuagaon, Bhubaneswar. Our Classic, Deluxe and Family rooms welcome business travellers, families and weekend guests.',
  ],
  '/services': [
    'Hotel Amenities in Bhubaneswar | Free Wi-Fi & Room Service',
    'Explore free Wi-Fi, room service, daily housekeeping, attached bathrooms and AC room options at Rizzerv Stays in Bhubaneswar, Odisha.',
  ],
  '/gallery': [
    'Hotel Photos | Rooms & Reception in Bhubaneswar',
    'See photos of the rooms, lounge, reception and exterior at Rizzerv Stays in Nuagaon, Bhubaneswar.',
  ],
  '/contact': [
    'Hotel Booking Enquiries & Directions in Nuagaon, Bhubaneswar',
    'Find Rizzerv Stays in Nuagaon near SUM Hospital Road, Bhubaneswar. Get directions, call the hotel or enquire about room availability on WhatsApp.',
  ],
  '/privacy': [
    'Privacy Policy',
    'How Rizzerv Stays handles your room booking enquiry details, sound preferences and third-party WhatsApp and Maps services.',
  ],
  '/terms': [
    'Booking Terms & Conditions',
    'Read Rizzerv Stays booking enquiry terms, selected room tariffs, food coupon conditions and the hotel confirmation process.',
  ],
  '/cancellation': [
    'Cancellation & Booking Changes',
    'Contact the Rizzerv Stays team for cancellation, date changes and refund terms for your hotel reservation.',
  ],
}

export function getPageSeo(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const page = pages[path]
  if (!page) {
    return {
      title: 'Page unavailable | ' + hotel.name,
      description: 'Find rooms, hotel information and contact details at Rizzerv Stays in Bhubaneswar.',
      canonical: null,
    }
  }

  return {
    title: page[0] + ' | ' + hotel.name,
    description: page[1],
    canonical: siteUrl + (path === '/' ? '/' : path + '/'),
  }
}

export const hotelSchema = {
  '@context': 'https://schema.org',
  '@type': 'Hotel',
  '@id': siteUrl + '/#hotel',
  name: hotel.name,
  url: siteUrl + '/',
  image: [socialImage, siteUrl + '/images/gallery/reception.webp'],
  telephone: hotel.phoneHref.slice('tel:'.length),
  address: {
    '@type': 'PostalAddress',
    streetAddress: hotel.streetAddress,
    addressLocality: 'Bhubaneswar',
    addressRegion: 'Odisha',
    addressCountry: 'IN',
  },
}
