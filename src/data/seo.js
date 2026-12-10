import { brandLine, hotel } from './websiteData.js'

export const siteUrl = 'https://rizzervstays.com'
export const socialImage = siteUrl + '/images/hero/property-preview.webp'

const pages = {
  '/': [
    'Hotel Near SUM Hospital Road, Bhubaneswar',
    brandLine + ' Explore full-day, 3-hour and 6-hour hotel stays near SUM Hospital Road in Nuagaon, Bhubaneswar.',
  ],
  '/rooms': [
    'AC, Non-AC & Family Rooms in Bhubaneswar',
    'Compare Classic Non-AC, Deluxe Non-AC, Deluxe AC and Family Twin Bed Room AC at ' + hotel.name + ' in Bhubaneswar. View full-day and hourly tariffs.',
  ],
  '/about': [
    'Family & Business Stays in Bhubaneswar',
    'Meet the team at ' + hotel.name + ' in Nuagaon, Bhubaneswar. Our Classic, Deluxe and Family rooms welcome business travellers and families.',
  ],
  '/services': [
    'Hotel Amenities & Parking in Bhubaneswar',
    'Find two-wheeler and car parking, an in-house kitchen, paid cab service, tour packages and free Wi-Fi at ' + hotel.name + ' in Bhubaneswar.',
  ],
  '/gallery': [
    'Hotel Photos | Rooms & Reception in Bhubaneswar',
    'See photos of the rooms, lounge and reception at ' + hotel.name + ' in Nuagaon, Bhubaneswar.',
  ],
  '/contact': [
    'Hotel Booking Enquiries & Directions in Nuagaon, Bhubaneswar',
    'Find ' + hotel.name + ' near SUM Hospital Road in Nuagaon, Bhubaneswar. Get directions, call the hotel or enquire about rooms on WhatsApp.',
  ],
  '/privacy': [
    'Privacy Policy',
    'How ' + hotel.name + ' handles your room booking enquiry details, sound preferences and third-party WhatsApp and Maps services.',
  ],
  '/terms': [
    'Booking Terms & Conditions',
    'Read booking enquiry terms, room tariffs, food coupon conditions and the confirmation process at ' + hotel.name + '.',
  ],
  '/cancellation': [
    'Cancellation & Booking Changes',
    'Contact ' + hotel.name + ' for cancellations, date changes and refund terms for your hotel reservation.',
  ],
}

export function getPageSeo(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const page = pages[path]
  if (!page) {
    return {
      title: 'Page unavailable | ' + hotel.name,
      description: 'Find rooms, hotel information and contact details at ' + hotel.name + ' in Bhubaneswar.',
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
  slogan: hotel.tagline,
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

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: hotel.name,
  url: siteUrl + '/',
}
